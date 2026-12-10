// Composite an animated transparent HTML overlay on top of a base video (+ optional music).
// Usage: node compose.js <overlay.html> <base.mp4> <out.mp4> [music.mp3]
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

(async () => {
  const [html, base, out, music] = process.argv.slice(2);
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 } });
  await page.goto('file://' + path.resolve(html));
  const box = await page.evaluate(() => { const s = document.querySelector('.stage'); return { w: s.offsetWidth, h: s.offsetHeight }; });
  await page.setViewportSize({ width: box.w, height: box.h });
  await page.evaluate(() => window.__setup());
  const dur = await page.evaluate(() => +document.body.dataset.duration);
  const fps = 30, n = Math.round(dur * fps);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const args = ['-y', '-loglevel', 'error', '-i', base, '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'png', '-i', '-'];
  if (music) args.push('-i', music);
  let fc = '[0:v][1:v]overlay=0:0:format=auto,format=yuv420p[v]';
  if (music) fc += `;[2:a]atrim=0:${dur},afade=t=in:d=0.6,afade=t=out:st=${(dur - 1.8).toFixed(2)}:d=1.8,volume=0.85[a]`;
  args.push('-filter_complex', fc, '-map', '[v]');
  if (music) args.push('-map', '[a]', '-c:a', 'aac', '-b:a', '192k');
  args.push('-t', String(dur), '-c:v', 'libx264', '-preset', 'slow', '-crf', '18', '-movflags', '+faststart', out);
  const ff = spawn('ffmpeg', args, { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.__seek(t), i / fps);
    const buf = await page.screenshot({ type: 'png', omitBackground: true });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => (c ? rej(new Error('ffmpeg ' + c)) : res())));
  await browser.close();
  console.log('wrote', out);
})().catch(e => { console.error(e); process.exit(1); });
