/* User-visible presentation contracts; test dependencies never ship as a runtime. */
import {chromium} from 'playwright';
import assert from 'node:assert/strict';
import {readdirSync} from 'node:fs';
import {fileURLToPath, pathToFileURL} from 'node:url';
import {resolve, join} from 'node:path';

const root=resolve(fileURLToPath(new URL('..',import.meta.url)));
const files=readdirSync(root).filter(f=>f==='index.html'||/^\d{2}_[a-z_]+\.html$/.test(f));
const url=file=>pathToFileURL(join(root,file)).href;
const browser=await chromium.launch({headless:true});
let checked=0;
try {
  for (const theme of ['light','dark']) {
    const context=await browser.newContext({colorScheme:theme,viewport:{width:360,height:900},reducedMotion:'reduce'});
    for (const file of files) {
      const page=await context.newPage();
      const errors=[];
      page.on('pageerror',e=>errors.push(e.message));
      page.on('requestfailed',r=>errors.push('Failed resource: '+r.url()));
      page.on('request',r=>{if(/^https?:/.test(r.url()))errors.push('External runtime request: '+r.url());});
      await page.goto(url(file));
      await page.evaluate(()=>document.fonts.ready);
      assert.equal(await page.locator('html').getAttribute('data-theme'),theme);
      assert.equal(await page.locator('.ho-nav [aria-current="page"]').count(),1);
      assert.ok((await page.locator('.ho-nav [aria-current="page"]').getAttribute('href')).startsWith(file));
      const styles=await page.evaluate(()=>({
        fonts:[...document.fonts].filter(f=>f.status==='loaded').map(f=>f.family),
        controls:[...document.querySelectorAll('.ho-action,.ho-button,.ho-card-foot a,.ho-nav a,select,input[type="range"]')].filter(e=>e.getClientRects().length).map(e=>({
          text:e.textContent.trim(),height:e.getBoundingClientRect().height,radius:getComputedStyle(e).borderTopLeftRadius
        }))
      }));
      assert.ok(styles.fonts.some(f=>f.includes('Liberation Sans Web')),'Local Sans loaded');
      assert.ok(styles.fonts.some(f=>f.includes('Liberation Serif Web')),'Local Serif loaded');
      assert.ok(styles.fonts.some(f=>f.includes('Liberation Mono Web')),'Local Mono loaded');
      for (const c of styles.controls) {
        assert.ok(c.height>=43.9,`${file}: touch height ${c.height} (${c.text})`);
        assert.equal(c.radius,'0px',`${file}: square UI control (${c.text})`);
      }
      if (file==='index.html') {
        const contrasts=await page.locator('.ho-hero-copy p').evaluateAll(elements=>{
          const rgb=value=>value.match(/[\d.]+/g).map(Number);
          const luminance=values=>values.slice(0,3).map(v=>v/255).map(v=>v<=.04045?v/12.92:((v+.055)/1.055)**2.4).reduce((sum,v,i)=>sum+v*[.2126,.7152,.0722][i],0);
          return elements.map(element=>{
            let ancestor=element,background;
            while (ancestor) {
              background=rgb(getComputedStyle(ancestor).backgroundColor);
              if (background[3]!==0) break;
              ancestor=ancestor.parentElement;
            }
            const text=luminance(rgb(getComputedStyle(element).color)),surface=luminance(background);
            return {text:element.textContent,ratio:(Math.max(text,surface)+.05)/(Math.min(text,surface)+.05)};
          });
        });
        for (const c of contrasts) assert.ok(c.ratio>=4.5,`${theme} hero contrast ${c.ratio.toFixed(2)}: ${c.text}`);
      }
      assert.deepEqual(errors,[],file);
      await page.close();checked++;
    }
    await context.close();
  }

  const page=await browser.newPage({colorScheme:'light',reducedMotion:'reduce'});
  await page.goto(url('index.html'));
  await page.keyboard.press('Tab');
  assert.equal(await page.locator(':focus').getAttribute('href'),'#main','Skip link comes first');
  await page.keyboard.press('Enter');
  assert.equal(await page.locator(':focus').getAttribute('id'),'main','Skip link reaches main');
  const toggle=page.getByRole('button',{name:'Dunkle Darstellung'});
  await toggle.focus();
  await page.keyboard.press('Enter');
  assert.equal(await toggle.getAttribute('aria-pressed'),'true','Keyboard switches to dark');
  await page.emulateMedia({colorScheme:'light'});
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark','Explicit choice wins over device');
  await page.locator('.ho-card-foot a').first().click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'dark','Choice survives navigation');
  await page.getByRole('button',{name:'Dunkle Darstellung'}).click();
  await page.locator('.ho-brand').click();
  assert.equal(await page.locator('html').getAttribute('data-theme'),'light','Light choice survives navigation');
  assert.equal(await page.locator('.ho-route a').count(),6);
  await page.close();

  const fallback=await browser.newContext({javaScriptEnabled:false,viewport:{width:320,height:900}});
  const staticPage=await fallback.newPage();
  await staticPage.goto(url('index.html'));
  assert.equal(await staticPage.locator('.ho-card-foot a:not(.ho-card-source)').count(),6,'All static cards available');
  assert.equal(await staticPage.locator('.ho-route a').count(),6,'All static route stops available');
  assert.equal(await staticPage.locator('.ho-theme-toggle').isVisible(),false,'No dead control without JavaScript');
  await staticPage.locator('.ho-card-foot a').first().click();
  assert.ok(staticPage.url().endsWith('01_zeitleiste.html'),'Static module links work');
  await fallback.close();
  console.log(`PASS: ${checked} page/theme checks; local fonts and controls; keyboard, theme navigation and no-JS overview.`);
} finally {
  await browser.close();
}
