import { spawnSync } from 'node:child_process';
import { dirname, resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { writeFileSync } from 'node:fs';

const bannerDir = resolve(dirname(fileURLToPath(import.meta.url)), 'banners');
const outDir = resolve(bannerDir, '../../public/banners');
const publicDir = resolve(bannerDir, '../../public');
const sizes = {
  'hero-desktop': [1920, 720],
  'hero-mobile': [780, 980],
  'blog-desktop': [1920, 440],
  'blog-mobile': [780, 780],
  og: [1200, 630],
};
const files = {
  'hero-desktop': 'promo-hero-desktop.jpg',
  'hero-mobile': 'promo-hero-mobile.jpg',
  'blog-desktop': 'promo-blog-desktop.jpg',
  'blog-mobile': 'promo-blog-mobile.jpg',
};

for (const [name, [w, h]] of Object.entries(sizes)) {
  const png = `/tmp/${name}.png`;
  const run = spawnSync('/usr/bin/google-chrome', [
    '--headless=new',
    '--disable-gpu',
    '--hide-scrollbars',
    '--force-device-scale-factor=1',
    `--window-size=${w},${h}`,
    '--virtual-time-budget=4000',
    `--screenshot=${png}`,
    `file://${resolve(bannerDir, `${name}.html`)}`,
  ], { stdio: 'inherit' });
  if (run.status !== 0) process.exit(run.status ?? 1);
}

const script = `
from PIL import Image
from pathlib import Path
out = Path(${JSON.stringify(outDir)})
public = Path(${JSON.stringify(publicDir)})
sizes = ${JSON.stringify(sizes)}
files = ${JSON.stringify(files)}
for name, filename in files.items():
    im = Image.open(f"/tmp/{name}.png").convert("RGB")
    w, h = sizes[name]
    im = im.crop((0, 0, min(w, im.width), min(h, im.height)))
    dest = out / filename
    im.save(dest, "JPEG", quality=90, optimize=True)
    print(dest.name, im.size)
og = Image.open("/tmp/og.png").convert("RGB")
og = og.crop((0, 0, min(1200, og.width), min(630, og.height)))
og.save(public / "og-default.jpg", "JPEG", quality=90, optimize=True)
print("og-default.jpg", og.size)
`;
writeFileSync('/tmp/banners-to-jpg.py', script);
const conv = spawnSync('python3', ['/tmp/banners-to-jpg.py'], { stdio: 'inherit' });
process.exit(conv.status ?? 1);
