# Google Colab: Vulkan library that matches the driver, Chrome, Three.js
set -e
V=$(nvidia-smi --query-gpu=driver_version --format=csv,noheader | head -1 | cut -d. -f1)
apt-get update -qq >/dev/null 2>&1 || true
apt-get install -y -qq vulkan-tools libnvidia-gl-$V >apt.log 2>&1 || { tail -5 apt.log; exit 1; }
pip install -q playwright pillow
python -m playwright install --with-deps chrome >pw.log 2>&1 || { tail -5 pw.log; exit 1; }
curl -sf https://registry.npmjs.org/three/-/three-0.188.0.tgz | tar xz && mv package three
