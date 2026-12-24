import {mkdir,rm,copyFile,readdir,stat} from 'node:fs/promises';
const out=new URL('./dist/',import.meta.url);await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const f of ['index.html','app.js','style.css','course.json','core.mjs','state.mjs'])await copyFile(new URL('./'+f,import.meta.url),new URL(f,out));
async function copyDir(src,dst){await mkdir(dst,{recursive:true});for(const f of await readdir(src)){const a=new URL(f+'/',src),b=new URL(f+'/',dst);let s=await stat(new URL(f,src));if(s.isDirectory())await copyDir(a,b);else if(/\.(ipynb|py)$/.test(f))await copyFile(new URL(f,src),new URL(f,dst))}}
await copyDir(new URL('./notebooks/',import.meta.url),new URL('notebooks/',out));console.log('Built dist with public site, course data, grading module and notebooks.');
import {cp} from 'node:fs/promises';await cp(new URL('./vendor/',import.meta.url),new URL('vendor/',out),{recursive:true});
await copyFile(new URL('./graduate.mjs',import.meta.url),new URL('graduate.mjs',out));await cp(new URL('./content/',import.meta.url),new URL('content/',out),{recursive:true});
import {readFile,writeFile} from 'node:fs/promises'
import {pilots,parse} from './graduate.mjs'
import {createRequire} from 'node:module'
const math=createRequire(import.meta.url)('./vendor/dist/katex.min.js')
const search={}
for(const id of pilots){
 const blocks=parse(await readFile(new URL('./content/'+id+'.txt',import.meta.url),'utf8'))
 const roles=new Set(blocks.map(b=>b.role))
 for(const role of ['refresh','core','advanced','research','math','example','lab','exercise','sheet','link']){
  if(!roles.has(role))throw Error(id+' missing '+role)
 }
 if(blocks.filter(b=>b.role==='example').length<5)throw Error(id+' examples')
 search[id]=[]
 for(const {role,id:key,parts} of blocks){
  if(role==='math')math.renderToString(parts[0],{strict:'error'})
  for(const part of parts){
   const split=part.split('$')
   if(split.length%2===0)throw Error(id+' unpaired math delimiter '+key)
   for(let i=1;i<split.length;i+=2)math.renderToString(split[i],{strict:'error'})
  }
  if(['core','advanced','research','sub','text','theorem','definition','sheet'].includes(role))search[id].push(['grad-'+key,parts[0]])
 }
}
await writeFile(new URL('graduate-search.json',out),JSON.stringify(search))
