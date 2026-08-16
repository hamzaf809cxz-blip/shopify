const { chromium } = require('playwright');
const path = require('path');

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage();
    const fileUrl = 'file://' + path.resolve('poster.html');
    await page.goto(fileUrl, { waitUntil: 'networkidle' });

    const element = await page.$('#poster-element');
    await element.screenshot({ path: 'sandhu_traders_poster.png' });

    await browser.close();
})();
