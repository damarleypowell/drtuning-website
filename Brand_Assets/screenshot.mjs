import puppeteer from 'puppeteer';
import { existsSync, mkdirSync } from 'fs';
import { join } from 'path';
import { fileURLToPath } from 'url';

const __dirname = fileURLToPath(new URL('.', import.meta.url));
const url   = process.argv[2] || 'http://localhost:3000';
const label = process.argv[3] ? `-${process.argv[3]}` : '';
const dir   = join(__dirname, 'temporary screenshots');

if (!existsSync(dir)) mkdirSync(dir);

let n = 1;
while (existsSync(join(dir, `screenshot-${n}${label}.png`))) n++;

const browser = await puppeteer.launch({
  executablePath: 'C:\\Users\\damar\\.cache\\puppeteer\\chrome\\win64-127.0.6533.88\\chrome-win64\\chrome.exe',
  args: ['--no-sandbox', '--disable-setuid-sandbox']
});

const page = await browser.newPage();
await page.setViewport({ width: 1440, height: 900, deviceScaleFactor: 2 });
await page.goto(url, { waitUntil: 'networkidle2', timeout: 30000 });
await new Promise(r => setTimeout(r, 800));

const path = join(dir, `screenshot-${n}${label}.png`);
await page.screenshot({ path, fullPage: true });
await browser.close();
console.log(`Saved: temporary screenshots/screenshot-${n}${label}.png`);
