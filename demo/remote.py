"""Runs on the GPU machine. python remote.py test|render <id>
Expects scenes/<id>/, three/ and fonts/ next to it; writes out/."""
import base64, io, json, mimetypes, os, re, subprocess, sys, time
from PIL import Image
from playwright.sync_api import sync_playwright

mode, vid = sys.argv[1:]
FRAMES, PART, TEST = 480, 120, [0, 120, 240, 360, 479]
TYPES = {'.js': 'text/javascript; charset=utf-8', '.mjs': 'text/javascript; charset=utf-8', '.html': 'text/html; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.wasm': 'application/wasm'}
LINUX = ['--use-angle=vulkan', '--enable-features=Vulkan', '--disable-vulkan-surface', '--no-sandbox', '--disable-dev-shm-usage']
os.makedirs('out', exist_ok=True)
errors = []


def note(text):
    text = text.replace('http://localhost/', '')
    if text not in errors:
        errors.append(text)


def serve(route):
    url = route.request.url
    if url.startswith(('data:', 'blob:')):
        return route.continue_()
    name = url.split('?')[0].replace('http://localhost/', '') or 'index.html'
    file = os.path.normpath(name[4:] if name.startswith(('lib/three/', 'lib/fonts/')) else os.path.join('scenes', vid, name))
    if name == 'favicon.ico':
        return route.fulfill(status=204)
    if not url.startswith('http://localhost/') or file.startswith('..') or not os.path.isfile(file):
        note('File not available: ' + name)
        return route.fulfill(status=404, body='')
    ext = os.path.splitext(file)[1]
    route.fulfill(status=200, path=file, content_type=TYPES.get(ext) or mimetypes.guess_type(file)[0] or 'application/octet-stream')


def frame(page, n):
    data = page.evaluate('''async n => {
      await window.renderFrame(n);
      const c = document.getElementById('video');
      if (!(c instanceof HTMLCanvasElement)) throw new Error('There is no canvas with id="video"');
      if (c.width !== 1920 || c.height !== 1080) throw new Error(`The canvas is ${c.width}x${c.height}, not 1920x1080`);
      const b = await new Promise(r => c.toBlob(r, 'image/png'));
      return await new Promise(r => { const f = new FileReader(); f.onload = () => r(f.result.split(',')[1]); f.readAsDataURL(b); });
    }''', n)
    return base64.b64decode(data)


with sync_playwright() as p:
    browser = p.chromium.launch(channel='chrome', headless=True, args=['--enable-gpu', '--ignore-gpu-blocklist', '--disable-gpu-watchdog', '--mute-audio', *(LINUX if sys.platform == 'linux' else [])])
    page = browser.new_page(viewport={'width': 1920, 'height': 1080})
    page.set_default_timeout(1200000)
    page.on('pageerror', lambda e: note(e.stack or str(e)))
    page.on('console', lambda m: note(m.text) if m.type == 'error' and 'Failed to load resource' not in m.text and 'context lost' not in m.text.lower() else None)
    lost = []
    page.on('console', lambda m: lost.append(1) if 'CONTEXT_LOST' in m.text or 'Context Lost' in m.text else None)
    page.route('**/*', serve)
    page.goto('about:blank')
    gpu = page.evaluate("(() => { const g = document.createElement('canvas').getContext('webgl2'); return g.getParameter(g.getExtension('WEBGL_debug_renderer_info').UNMASKED_RENDERER_WEBGL) })()")
    if 'NVIDIA' not in gpu and not os.environ.get('DEMO_ANY_GPU'):
        sys.exit('Chrome is not using the NVIDIA GPU: ' + gpu)
    times, empty, reloads = [], [], 0

    def load():
        """Open the page. On Colab the GPU context can drop while a page loads, which leaves textures blank: then open it again."""
        global reloads
        for _ in range(5):
            lost.clear()
            errors.clear()
            page.goto('http://localhost/')
            for _ in range(1200):
                if errors or page.evaluate('typeof window.renderFrame') == 'function':
                    break
                page.wait_for_timeout(500)
            else:
                note('window.renderFrame was never set')
            page.wait_for_timeout(2000)  # late context loss, and errors that follow from the first one
            if not lost:
                return
            reloads += 1
        sys.exit('the GPU context keeps getting lost')

    def keep(work):
        """Repeat work whose frames were drawn on a lost context."""
        for _ in range(3):
            result = work()
            if not lost:
                return result
            load()
        sys.exit('the GPU context keeps getting lost')

    def test():
        times.clear()
        empty.clear()
        for n in TEST:
            start = time.time()
            png = frame(page, n)
            times.append(round(time.time() - start, 2))
            open(f'out/{vid}-{n:03d}.png', 'wb').write(png)
            empty.append(all(a == b for a, b in Image.open(io.BytesIO(png)).convert('RGB').getextrema()))

    def encode(first, part):
        enc = subprocess.Popen(['ffmpeg', '-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', '24', '-c:v', 'png', '-i', '-', '-c:v', 'libx264', '-preset', 'slow', '-crf', '14', '-vf', 'scale=out_color_matrix=bt709:out_range=tv', '-pix_fmt', 'yuv420p', '-colorspace', 'bt709', '-color_primaries', 'bt709', '-color_trc', 'bt709', part + '.tmp.mp4'], stdin=subprocess.PIPE)
        for n in range(first, first + PART):
            enc.stdin.write(frame(page, n))
        enc.stdin.close()
        if enc.wait():
            sys.exit('ffmpeg failed')

    try:
        load()
        if mode == 'test' and not errors:
            keep(test)
            if all(empty):
                note('All test frames (0, 120, 240, 360, 479) are a single flat colour')
        elif mode == 'render' and not errors:
            for first in range(0, FRAMES, PART):
                part = f'out/{vid}-p{first:03d}.mp4'
                if os.path.exists(part):
                    continue
                start = time.time()
                keep(lambda: encode(first, part))
                open(f'out/{vid}-p{first:03d}.json', 'w').write(json.dumps({'gpu': gpu, 'seconds': round(time.time() - start, 1)}))
                os.replace(part + '.tmp.mp4', part)
                print(vid, 'frames', first, 'to', first + PART - 1, round(time.time() - start), 's', flush=True)
    except Exception as e:
        note(re.sub(r'^Page\.\w+: ', '', str(e)).split('\nCall log')[0])
    result = {'ok': not errors, 'gpu': gpu, 'page_reloads': reloads, 'error': '\n\n'.join(errors)[:4000], 'seconds_per_test_frame': times}
    if mode == 'test':
        open(f'out/{vid}.test.json', 'w').write(json.dumps(result, indent=1))
    print(vid, mode, 'ok' if result['ok'] else 'FAILED: ' + result['error'][:300], flush=True)
    browser.close()
    sys.exit(0 if result['ok'] else 3)
