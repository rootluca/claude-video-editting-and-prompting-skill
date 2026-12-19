// usage: node render.js stills t1 t2 ...   |  node render.js video out.mp4
const { chromium } = require('playwright');
const { spawn } = require('child_process');
const path = require('path');
(async () => {
  const mode = process.argv[2];
  const browser = await chromium.launch();
  const page = await browser.newPage({ viewport: { width: 1080, height: 1920 }, deviceScaleFactor: 1 });
  await page.goto('file://' + path.join(__dirname, 'index.html'));
  await page.evaluate(() => document.fonts.ready);
  await page.waitForTimeout(500);
  if (mode === 'stills') {
    for (const t of process.argv.slice(3)) {
      await page.evaluate(t => window.render(parseFloat(t)), t);
      await page.waitForTimeout(50);
      await page.screenshot({ path: path.join(__dirname, 'stills', `s_${t}.jpg`), type: 'jpeg', quality: 85 });
    }
  } else {
    const out = process.argv[3];
    const total = await page.evaluate(() => window.TOTAL);
    const n = Math.round((process.env.END ? parseFloat(process.env.END) : total) * 30);
    const f0 = Math.round((parseFloat(process.env.START || '0')) * 30);
    const ff = spawn('ffmpeg', ['-v', 'error', '-y', '-f', 'image2pipe', '-framerate', '30', '-c:v', 'mjpeg', '-i', '-',
      '-c:v', 'libx264', '-crf', '17', '-preset', 'medium', '-pix_fmt', 'yuv420p', out], { stdio: ['pipe', 'inherit', 'inherit'] });
    for (let i = f0; i < n; i++) {
      await page.evaluate(t => window.render(t), i / 30);
      const buf = await page.screenshot({ type: 'jpeg', quality: 93 });
      if (!ff.stdin.write(buf)) await new Promise(r => ff.stdin.once('drain', r));
      if (i % 150 === 0) console.log('frame', i, '/', n);
    }
    ff.stdin.end();
    await new Promise(r => ff.on('close', r));
  }
  await browser.close();
})();
