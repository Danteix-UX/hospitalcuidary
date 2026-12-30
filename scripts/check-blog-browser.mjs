import assert from 'node:assert/strict';
const { chromium } = await import(process.env.PLAYWRIGHT_MODULE);
const browser = await chromium.launch({executablePath:'C:/Program Files/Google/Chrome/Application/chrome.exe',headless:true});
const page = await browser.newPage();
const errors=[]; page.on('pageerror', e=>errors.push(e.message));
const base=process.env.TEST_URL || 'http://127.0.0.1:5188';
for (const width of [320,390,768,1024,1440]) {
  await page.setViewportSize({width,height:1000});
  for(const route of ['/blog','/blog/parvovirose-canina']) {
    await page.goto(base+route,{waitUntil:'networkidle'});
    assert.equal(await page.locator('h1').count(),1);
    const overflow=await page.evaluate(()=>document.documentElement.scrollWidth>innerWidth+1);
    assert.ok(!overflow,`${route} overflow ${width}`);
    const broken=await page.locator('main img').evaluateAll(imgs=>imgs.filter(i=>i.complete&&!i.naturalWidth).map(i=>i.src));
    assert.deepEqual(broken,[]);
    if([390,1440].includes(width)) await page.screenshot({path:`${process.env.TEMP}/cuidary-blog-${route.includes('parvo')?'article':'home'}-${width}.png`});
    console.log(route,width,'OK');
  }
}
await page.goto(base+'/blog',{waitUntil:'networkidle'});
await page.getByRole('button',{name:'Gatos',exact:true}).click();
assert.ok((await page.locator('.blog-card').count())<25);
await page.getByRole('searchbox').fill('renal');
assert.equal(await page.locator('.blog-card').count(),1);
await page.getByRole('searchbox').fill('zzzzzz');
assert.equal(await page.locator('.blog-empty').count(),1);
await page.getByRole('button',{name:'Ver todos os artigos',exact:true}).click();
assert.equal(await page.locator('.blog-card').count(),25);
assert.deepEqual(errors,[]);
await browser.close();
console.log('Filtros, busca, imagens, responsividade e JS: OK');
