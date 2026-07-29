const puppeteer = require('puppeteer');
const path = require('path');
const fs = require('fs');

(async () => {
  const pdfPath = path.resolve(__dirname, '../src/assets/certificates/Obeject Dection web application.pdf');
  const outPath = path.resolve(__dirname, '../src/assets/certificates/images/ObjectDetection.png');
  const fileUrl = 'file:///' + pdfPath.replace(/\\/g, '/');

  const browser = await puppeteer.launch({
    headless: false, // Use non-headless so Chrome PDF viewer works
    defaultViewport: null,
    args: [
      '--window-size=1000,750',
      '--no-sandbox',
    ]
  });

  const page = await browser.newPage();
  await page.setViewport({ width: 1000, height: 750 });
  await page.goto(fileUrl, { waitUntil: 'networkidle0', timeout: 30000 });

  // Wait for Chrome PDF viewer to render
  await new Promise(r => setTimeout(r, 3000));

  // Screenshot only the PDF content region (crop away toolbar)
  // Chrome PDF viewer toolbar is typically ~40px tall on top
  const screenshot = await page.screenshot({
    type: 'png',
    clip: { x: 0, y: 40, width: 1000, height: 710 }
  });

  fs.writeFileSync(outPath, screenshot);
  await browser.close();
  console.log('Done! Saved to:', outPath);
})();
