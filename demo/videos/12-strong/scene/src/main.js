import { FRAMES, SHOTS } from './timeline.js';
import { FilmRenderer } from './render.js';
import { buildShots } from './shots.js';

async function start() {
  const face = new FontFace('Lato', 'url(./lib/fonts/Lato-Bold.ttf)', { weight: '700' });
  document.fonts.add(await face.load());

  const film = new FilmRenderer(document.getElementById('video'));
  const shots = buildShots(film.r);

  // One light pass through every shot compiles all shaders up front.
  for (let i = 0; i < shots.length; i++) await film.render(shots[i], SHOTS[i].from, 1);

  // Calls are queued, so overlapping requests cannot mix their samples.
  let queue = Promise.resolve();
  window.renderFrame = (frame) => {
    const job = queue.then(async () => {
      const f = Math.min(FRAMES - 1, Math.max(0, Math.round(frame)));
      const i = SHOTS.findIndex((s) => f >= s.from && f < s.to);
      await film.render(shots[i], f, SHOTS[i].samples);
    });
    queue = job.catch(() => {});
    return job;
  };
}

start();
