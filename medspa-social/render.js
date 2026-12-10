// Usage:
//   node render.js video <page.html> <out.mp4> [fps]       render a timeline page to MP4
//   node render.js stills <page.html> <outPrefix> t1,t2..  screenshot chosen moments (for review)
//   node render.js slides <page.html> <outDir>             export each .slide element to PNG
//   node render.js png <page.html> <out.png>               full-page screenshot
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
const fs = require('fs');

async function open(file) {
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  const [f, q] = file.split('?');
  await page.goto('file://' + path.resolve(f) + (q ? '?' + q : ''));
  const box = await page.evaluate(() => { const s = document.querySelector('.stage'); return { w: s.offsetWidth, h: s.offsetHeight }; });
  await page.setViewportSize({ width: box.w, height: box.h });
  await page.evaluate(() => window.__ready);
  await page.evaluate(() => window.__setup && window.__setup());
  return { browser, page, box };
}

async function video(file, out, fps = 30) {
  const { browser, page } = await open(file);
  const dur = await page.evaluate(() => +document.body.dataset.duration);
  const n = Math.round(dur * fps);
  fs.mkdirSync(path.dirname(out), { recursive: true });
  const ff = spawn('ffmpeg', ['-y', '-loglevel', 'error', '-f', 'image2pipe', '-framerate', String(fps), '-c:v', 'mjpeg', '-i', '-',
    '-c:v', 'libx264', '-preset', 'slow', '-crf', '17', '-pix_fmt', 'yuv420p', '-movflags', '+faststart', out], { stdio: ['pipe', 'inherit', 'inherit'] });
  for (let i = 0; i < n; i++) {
    await page.evaluate(t => window.__seek(t), i / fps);
    const buf = await page.screenshot({ type: 'jpeg', quality: 95 });
    if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
  }
  ff.stdin.end();
  await new Promise((res, rej) => ff.on('close', c => (c ? rej(new Error('ffmpeg ' + c)) : res())));
  await browser.close();
  console.log('wrote', out, `${n} frames`);
}

async function stills(file, prefix, times) {
  const { browser, page } = await open(file);
  fs.mkdirSync(path.dirname(prefix), { recursive: true });
  for (const t of times) {
    await page.evaluate(t => window.__seek(t), t);
    await page.screenshot({ path: `${prefix}-${String(t).replace('.', '_')}.jpg`, type: 'jpeg', quality: 85 });
  }
  await browser.close();
}

async function slides(file, outDir) {
  const { browser, page } = await open(file);
  fs.mkdirSync(outDir, { recursive: true });
  const els = await page.$$('.slide');
  for (let i = 0; i < els.length; i++) {
    await els[i].screenshot({ path: path.join(outDir, `slide-${String(i + 1).padStart(2, '0')}.png`) });
  }
  await browser.close();
  console.log('wrote', els.length, 'slides to', outDir);
}

(async () => {
  const [cmd, file, out, extra] = process.argv.slice(2);
  if (cmd === 'video') await video(file, out, +(extra || 30));
  else if (cmd === 'stills') await stills(file, out, extra.split(',').map(Number));
  else if (cmd === 'slides') await slides(file, out);
  else if (cmd === 'png') { const { browser, page } = await open(file); await page.screenshot({ path: out }); await browser.close(); }
})().catch(e => { console.error(e); process.exit(1); });
