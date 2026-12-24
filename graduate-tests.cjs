const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core')
const assert=require('node:assert/strict')
const server=require('node:child_process').spawn(process.execPath,['serve.mjs','dist'])
;(async()=>{
 const browser=await chromium.launch()
 try{
 const p=await browser.newPage()
 p.on('console',m=>{if(m.type()==='error')console.error(m.text())})
 p.on('pageerror',e=>console.error(e.message))
 p.setDefaultTimeout(3500)
 for(const width of [375,1440]){
 await p.setViewportSize({width,height:800})
 for(const id of ['math-02','eng-05','pred-10','ctrl-06']){
 await p.goto('http://127.0.0.1:4173/world-models-from-scratch/#chapter/'+id)
 await p.waitForSelector('#sec-'+id+'-grad-summary')
 assert.equal(await p.locator('.graduate .example').count(),5)
 assert.equal(await p.locator('.graduate a[download]').count(),2)
 assert.equal(await p.locator('.graduate .katex-error').count(),0)
 assert(await p.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id)
 await p.locator('.graduate .exercise summary').first().click()
 console.log(width,id,await p.locator('.graduate').innerText().then(t=>t.split(/\s+/).length))
 }}
 }finally{await browser.close();server.kill()}
})()
