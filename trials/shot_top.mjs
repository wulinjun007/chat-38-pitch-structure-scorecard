import { chromium } from 'playwright-core';
const b = await chromium.launch({ executablePath: process.env.CHROME }); const p = await b.newPage({ viewport:{width:1280,height:900} });
await p.goto(process.env.BASE, { waitUntil: 'load' }); await p.evaluate(() => localStorage.clear()); await p.reload({ waitUntil: 'load' });
for (const s of (process.env.CLICKS || '').split(',').filter(Boolean)) { await p.check('input[data-id="' + s + '"]').catch(() => {}); }
await p.screenshot({ path: 'shot-top.png', clip: { x: 0, y: 0, width: 1280, height: 1500 }, fullPage: true });
await p.screenshot({ path: 'shot-mid.png', clip: { x: 0, y: 1500, width: 1280, height: 1500 }, fullPage: true });
await p.setViewportSize({ width: 390, height: 844 }); await p.screenshot({ path: 'shot-mobile.png' });
await b.close();