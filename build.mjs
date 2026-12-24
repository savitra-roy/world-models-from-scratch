import {mkdir,rm,copyFile,readdir,stat} from 'node:fs/promises';
const out=new URL('./dist/',import.meta.url);await rm(out,{recursive:true,force:true});await mkdir(out,{recursive:true});
for(const f of ['index.html','app.js','style.css','course.json','core.mjs','state.mjs'])await copyFile(new URL('./'+f,import.meta.url),new URL(f,out));
async function copyDir(src,dst){await mkdir(dst,{recursive:true});for(const f of await readdir(src)){const a=new URL(f+'/',src),b=new URL(f+'/',dst);let s=await stat(new URL(f,src));if(s.isDirectory())await copyDir(a,b);else if(/\.(ipynb|py)$/.test(f))await copyFile(new URL(f,src),new URL(f,dst))}}
await copyDir(new URL('./notebooks/',import.meta.url),new URL('notebooks/',out));console.log('Built dist with public site, course data, grading module and notebooks.');
import {cp} from 'node:fs/promises';await cp(new URL('./vendor/',import.meta.url),new URL('vendor/',out),{recursive:true});
