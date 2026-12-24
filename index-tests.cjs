const {chromium}=require(process.env.PLAYWRIGHT_MODULE||'playwright-core')
const assert=require('node:assert/strict')
;(async()=>{
const local=!process.argv[2]
const server=local?require('child_process').spawn(process.execPath,['serve.mjs','dist']):null
const browser=await chromium.launch()
try{
const page=await browser.newPage()
page.setDefaultTimeout(6000)
const errors=[]
page.on('pageerror',e=>errors.push(e.message))
page.on('response',r=>{if(r.status()>=400)errors.push(r.url())})
await page.goto(process.argv[2]||'http://127.0.0.1:4173/world-models-from-scratch/')
await page.waitForSelector('.entry')
const links=await page.locator('.index .entry').evaluateAll(nodes=>nodes.map(n=>n.href))
assert.equal(new Set(links).size,64)
for(const width of [375,768,1440]){
 await page.setViewportSize({width,height:850})
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth))
}
await page.setViewportSize({width:375,height:800})
for(const href of links){
 await page.goto(href)
 const id=href.split('/').pop()
 if(['math-02','eng-05','pred-10','ctrl-06'].includes(id)) await page.waitForSelector('#sec-'+id+'-grad-summary'); else await page.waitForSelector('#sec-'+id+'-reading')
 assert(await page.locator('article .formula .katex').count(),id)
 assert.equal(await page.locator('.katex-error').count(),0,id)
 assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth),id)
}
console.log('64 unique chapters, 64 readings, 64 KaTeX equations, mobile layout OK',errors.slice(0,4))
assert.equal(errors.length,0)
}finally{await browser.close();server?.kill()}
})()

