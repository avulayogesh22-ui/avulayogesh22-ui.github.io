// Smoke-test the generated public files in a clean browser before publishing.
import { chromium } from 'playwright-core';
import { createServer } from 'node:http';
import { readFileSync, appendFileSync, readdirSync } from 'node:fs';
import { extname, resolve } from 'node:path';
import { execFileSync, spawnSync } from 'node:child_process';
import assert from 'node:assert/strict';
const root=resolve('dist');
const cases={
  "robot": [
    "30 1 1|Moving Forward",
    "15 1 1|Robot Stopped",
    "81 0 1|Robot Stopped",
    "40 1 0|Turning Left",
    "40 0 1|Turning Right",
    "-1 1 1|Invalid Sensor Input"
  ],
  "home": [
    "350 5 1 0|Light: ON",
    "800 20 0 3|Light: ON",
    "1024 20 0 0|Invalid Input"
  ],
  "solar": [
    "1 500 100|Towards East",
    "1 100 500|Towards West",
    "1 140 100|Maintaining",
    "1 1024 20|Invalid Sensor"
  ],
  "esp": [
    "1 1 1 1 ON 10|Status: ON",
    "0 1 1 1 ON 10|Disconnected",
    "1 0 1 1 ON 10|Unauthorized",
    "1 1 1 1 ON 5001|Expired"
  ],
  "aquarium": [
    "1 10 20 1 15|NORMAL",
    "1 10 20 1 9|LOW",
    "1 10 20 1 21|HIGH",
    "1 10 20 0 15|Fault"
  ],
  "parking": [
    "2 2 1 5 1 3|Available Slots: 1",
    "2 0 1 5 3|Parking Full",
    "2 1 1 5 0|Gate Closure Withheld"
  ],
  "light": [
    "1 39 0 0|Light: ON",
    "1 51 0 0|Light: OFF",
    "1 70 1 1|Light: ON",
    "1 101 0 0|Invalid Input"
  ]
};
for(const file of readdirSync(root+'/firmware').filter(f=>f.endsWith('.c'))){
  execFileSync('gcc',['-std=c11','-DTEST','-Wall','-Wextra','-Werror',root+'/firmware/'+file,'-o','./check-c']);
  if(file==='humanoid.c') execFileSync('./check-c');
  else for(const test of cases[file.slice(0,-2)]){
    const [input,expected]=test.split('|');
    const result=spawnSync('./check-c',{input:input+'\n',encoding:'utf8',timeout:3000});
    assert.ok([0,1].includes(result.status) && result.stdout.includes(expected), file+' '+test);
  }
}
for(const id of [...Object.keys(cases),'humanoid']){
 const html=readFileSync(root+'/projects/'+id+'/index.html','utf8');
 assert.equal(html.split('<h2>Programming logic</h2>').length,2,id);
 assert.ok(!/LeapCodex|logic-image|-logic\.png|<h2>Control logic<\/h2>/i.test(html),id);
 assert.ok(html.includes('/firmware/'+id+'.c'),id);
 const source=html.match(/<code>([\s\S]*?)<\/code>/)[1].replaceAll('&lt;','<').replaceAll('&gt;','>').replaceAll('&quot;','"').replaceAll('&#x27;',"'").replaceAll('&amp;','&');
 assert.equal(source.trim(),readFileSync(root+'/firmware/'+id+'.c','utf8').trim(),id);
}
const server=createServer((req,res)=>{
  const path=new URL(req.url,'http://localhost').pathname;
  const file=resolve(root,'.'+path+(path.endsWith('/')?'index.html':''));
  if(!file.startsWith(root+'/'))return res.writeHead(404).end();
  try{
    const bytes=readFileSync(file);
    const type={'.html':'text/html; charset=utf-8','.js':'text/javascript','.css':'text/css','.svg':'image/svg+xml','.webp':'image/webp','.png':'image/png','.jpg':'image/jpeg'}[extname(file)];
    res.writeHead(200,{'Content-Type':type||'application/octet-stream'}).end(bytes);
  }catch{res.writeHead(404).end()}
});
await new Promise(done=>server.listen(0,'127.0.0.1',done));
const origin='http://127.0.0.1:'+server.address().port;
const report=['### Portfolio browser checks','Chrome on Linux. Cold cache, local uncompressed files, simulated 10 Mbps / 80 ms latency. Times in ms.',''];
let browser;
try{
 browser=await chromium.launch({channel:'chrome',headless:true});
 for(const width of [320,390,430,768,1366]){
  const mobile=width<760;
  const page=await browser.newPage({viewport:{width,height:844},deviceScaleFactor:mobile?2:1,isMobile:mobile,hasTouch:mobile});
  page.setDefaultTimeout(7000);
  const errors=[];
  page.on('pageerror',e=>errors.push(e.message));
  page.on('response',r=>{if(r.status()>=400)errors.push(r.url())});
  const session=await page.context().newCDPSession(page);
  await session.send('Network.enable');
  await session.send('Network.emulateNetworkConditions',{offline:false,latency:80,downloadThroughput:1250000,uploadThroughput:500000});
  await page.addInitScript(()=>{
    window.lcp=0;
    new PerformanceObserver(list=>window.lcp=list.getEntries().at(-1).startTime).observe({type:'largest-contentful-paint',buffered:true});
  });
  await page.goto(origin+'/');
  await page.waitForLoadState('networkidle');
  await page.waitForTimeout(450);
  const metrics=await page.evaluate(()=>[performance.getEntriesByName('first-contentful-paint')[0]?.startTime,window.lcp,performance.getEntriesByType('navigation')[0].loadEventEnd,performance.getEntriesByType('resource').reduce((s,r)=>s+r.transferSize,0)/1024].map(Math.round));
  const layout=async()=>page.evaluate(()=>{
   const vw=document.documentElement.clientWidth;
   return [document.documentElement.scrollWidth-vw,...[...document.querySelectorAll('h1,h2,h3,button,a,input,textarea,.project-card')].filter(e=>{
     const b=e.getBoundingClientRect();return b.width>0&&!e.matches('.skip')&&(b.left< -2||b.right>vw+2);
   }).map(e=>e.className||e.tagName).slice(0,6)];
  });
  const home=await layout();
  const hero=await page.evaluate(()=>{
    const box=s=>document.querySelector('.hero '+s).getBoundingClientRect();
    const row=s=>new Set([...document.querySelectorAll('.hero '+s+' > *')].map(e=>Math.round(e.getBoundingClientRect().top))).size===1;
    return {order:box('.portrait-frame').bottom<=box('.hero-actions').top && box('.hero-actions').bottom<=box('.hero-links').top && box('.hero-links').bottom<=box('.hero-footer').top+1,
      rows:row('.hero-actions') && row('.hero-links'),
      headline:Math.round(box('.hero-role').height/parseFloat(getComputedStyle(document.querySelector('.hero-role')).lineHeight))};
  });
  report.push('- '+width+'px homepage '+JSON.stringify(hero));
  assert.ok(hero.order && hero.rows, JSON.stringify(hero));
  const test=async(sel)=>page.locator(sel).click();
  if(mobile){
    await test('.menu');assert.equal(await page.locator('.nav.open a').count(),6);
    await test('.nav a[href="#projects"]');
    await test('.deck-nav button:last-child');
    assert.equal(await page.locator('.project-wrap.current h3').innerText(),'Smart Home Automation');
  }
  await test('.cert-tabs button:nth-child(2)');
  assert.equal(await page.locator('.cert-file').count(),10);
  await test('.plans summary');
  assert.equal(await page.locator('input[type=tel]').evaluate(e=>e.required),false);
  const expanded=await layout();
  await page.goto(origin+'/projects/robot/');
  assert.equal(await page.locator('#programming-logic pre code').count(),1);
  await test('.firmware summary');
  const robot=await layout();
  await page.getByText('Test timeout',{exact:true}).click();
  assert.equal(await page.locator('.telemetry strong').innerText(),'STOP');
  await page.goto(origin+'/resume/');
  const resume=await layout();
  const result=width+'px FCP/LCP/load/resource KiB '+metrics.join('/')+' overflow home/expanded/robot/resume '+JSON.stringify([home,expanded,robot,resume])+' errors '+JSON.stringify(errors);
  console.log(result);report.push('- '+result);
  await page.close();
 }
}finally{
 if(process.env.GITHUB_STEP_SUMMARY)appendFileSync(process.env.GITHUB_STEP_SUMMARY,report.join('\n')+'\n');
 await browser?.close();server.close();
}
