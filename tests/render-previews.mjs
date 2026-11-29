/* Review artifacts only; not part of the published lab. */
import {chromium} from 'playwright';
import {mkdirSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {resolve,join} from 'node:path';
const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const output=join(root,'test-output');
mkdirSync(output,{recursive:true});
const browser=await chromium.launch({headless:true});
try {
  for (const [name,file,width,theme] of [
    ['overview-desktop','index.html',1440,'light'],
    ['overview-mobile','index.html',390,'light'],
    ['overview-dark','index.html',1440,'dark'],
    ['walking-desktop','03_aufrechter_gang.html',1440,'light'],
    ['walking-mobile','03_aufrechter_gang.html',390,'dark']
  ]) {
    const page=await browser.newPage({viewport:{width,height:1000},colorScheme:theme,reducedMotion:'reduce'});
    await page.goto(pathToFileURL(join(root,file)).href);
    await page.evaluate(()=>document.fonts.ready);
    if (file.startsWith('03')) await page.locator('[data-walk="lucy"]').click();
    await page.screenshot({path:join(output,name+'.png'),fullPage:true});
    await page.close();
  }
} finally { await browser.close(); }
