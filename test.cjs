const {chromium}=require('playwright'),assert=require('node:assert/strict'),{pathToFileURL}=require('node:url'),path=require('node:path');
(async()=>{
const browser=await chromium.launch({channel:'msedge',headless:true});
try{
const page=await browser.newPage({viewport:{width:1440,height:980}});
page.setDefaultTimeout(3500);
const errors=[];
page.on('pageerror',e=>{console.error(e);errors.push(e.message)});
if(!process.env.ONLINE)await page.route('https://**',r=>r.abort());
await page.goto(pathToFileURL(path.resolve(process.argv[2]||'index.html')).href,{waitUntil:'domcontentloaded'});
const by=a=>page.locator('[data-act="'+a+'"]').first(),act=a=>by(a).click(),cell=p=>page.locator('[data-p="'+p+'"]'),check=async(n,k)=>assert.equal(await page.locator(n).count(),k);
if(process.env.ONLINE)await page.waitForTimeout(3300);
console.log(await page.evaluate(()=>[document.body.scrollWidth,document.querySelectorAll('.card').length,document.querySelectorAll('.filled img').length]));
if(process.env.ONLINE)await page.screenshot({path:'preview.png'});
await check('.cell',28);await check('.card',94);await check('.filled',8);
await act('new');await check('.filled',0);
await page.locator('#query').fill('狐狸');
await check('.card',1);await by('hero').dragTo(cell(21));await check('.filled',1);
await cell(21).dragTo(cell(22));assert.ok((await cell(22).getAttribute('title')).includes('阿狸'));
await cell(22).click();await page.locator('[data-s="3"]').click();await act('gear');await act('browse');
await page.fill('#query','羊刀');await act('item');await check('.gear .art',1);
await act('gear');await act('detach');await act('close');await check('.gear .art',0);await act('undo');await check('.gear .art',1);
await act('ensemble');await page.locator('#findGroup').fill('狐狸');await page.locator('[data-act=group][data-j="20"]').click();
await act('save');await page.fill('#name','测验 🎶');await page.fill('#note','反制 <test> & >');await act('saveOk');
await page.reload({waitUntil:'domcontentloaded'});await check('.filled',1);
await act('export');let code=await page.inputValue('#output');assert.ok(code.startsWith('YP19.'));await act('close');
await act('new');await act('import');await page.fill('#raw',code);await act('accept');
await check('.filled',1);await check('.gear .art',1);
await act('export');assert.equal(await page.inputValue('#output'),code);await act('close');
await act('import');await page.fill('#raw','〖阵容码〗#原码#MjIwMDAyMDM1ODMyNDMzNzAxNzk2NjIyODA5ODk1');await act('accept');await check('.entry',1);
const downloaded=page.waitForEvent('download');await act('backup');const json=await (await downloaded).path();
await act('delete');await act('confirm');await check('.entry',0);
const choose=page.waitForEvent('filechooser');await act('restore');await (await choose).setFiles(json);await page.waitForSelector('.entry');await act('codes');await check('.entry',1);
await page.click('dialog [data-act=library]');await act('load');await act('confirm');await check('.filled',1);
await act('flip');await check('[data-p="26"].filled',1);
await act('clear');await act('confirm');await check('.filled',0);await act('undo');
await page.setViewportSize({width:390,height:844});await cell(26).click();await cell(0).click();await check('[data-p="0"].filled',1);
await act('heroes');await cell(6).click();await act('hero');await check('.filled',2);
await page.evaluate(()=>window.scrollTo(0,0));
for(const width of [360,390,680,900,1024,1280,1600]){
 await page.setViewportSize({width,height:860});
 assert.ok(await page.evaluate(()=>document.body.scrollWidth<=innerWidth),width+' overflow')
}
await act('new');await act('confirm');
await page.fill('#query','琴女');await act('hero');
await page.locator('.filled').click();await page.selectOption('#band','K/DA');
assert.ok((await page.textContent('#tools')).includes('人口 0'));
await act('cancel');await page.fill('#query','狐狸');await act('hero');await act('hero');
await page.locator('.filled[title*="阿狸"]').first().click();await page.click('[data-s="2"]');
assert.equal(await page.textContent('.trait[data-name="K/DA"] .num'),'3');
await act('import');await page.fill('#raw','YP19.broken');await act('accept');await act('close');await check('.filled',3);
await page.reload({waitUntil:'domcontentloaded'});await check('.filled',3);
assert.equal(await page.textContent('.trait[data-name="K/DA"] .num'),'3');
assert.deepEqual(errors,[]);console.log('OK')
}finally{await browser.close()}
})().catch(e=>{console.error(e);process.exitCode=1})
