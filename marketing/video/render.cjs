const { chromium } = require('playwright');
const fs = require('fs');
(async () => {
  const fps = 30;
  fs.mkdirSync(__dirname + '/frames', { recursive: true });
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 1080, height: 1920 } });
  await p.goto('file://' + __dirname + '/promo.html');
  await p.evaluate(() => document.fonts.ready);
  const total = await p.evaluate(() => TOTAL);
  const n = Math.round(total / 1000 * fps);
  for (let i = 0; i < n; i++) {
    await p.evaluate(t => seek(t), i * 1000 / fps);
    await p.screenshot({ path: `${__dirname}/frames/f${String(i).padStart(4, '0')}.jpg`, type: 'jpeg', quality: 92 });
  }
  await b.close();
  console.log('frames', n);
})();
