// Measures the production bundle each app actually ships (real, not bundlephobia barrels).
import fs from 'fs';
import path from 'path';
import zlib from 'zlib';

const appsDir = 'apps';
const apps = fs.readdirSync(appsDir).filter((a) => fs.existsSync(path.join(appsDir, a, 'dist')));
fs.mkdirSync('measure', { recursive: true });

for (const lib of apps) {
  const assets = path.join(appsDir, lib, 'dist', 'assets');
  let jsBytes = 0, jsGzip = 0, cssBytes = 0, cssGzip = 0;
  try {
    for (const f of fs.readdirSync(assets)) {
      const buf = fs.readFileSync(path.join(assets, f));
      const gz = zlib.gzipSync(buf).length;
      if (f.endsWith('.js')) { jsBytes += buf.length; jsGzip += gz; }
      else if (f.endsWith('.css')) { cssBytes += buf.length; cssGzip += gz; }
    }
  } catch {}
  const out = { lib, jsBytes, jsGzip, cssBytes, cssGzip };
  fs.writeFileSync(path.join('measure', `${lib}.json`), JSON.stringify(out, null, 2));
  console.log(`measure ${lib}: JS ${(jsGzip / 1024).toFixed(1)}KB gz + CSS ${(cssGzip / 1024).toFixed(1)}KB gz`);
}
