import {readFile,readdir,stat} from 'node:fs/promises';import path from 'node:path';
const dir=path.resolve('dist');const failures=[];let assets=0,links=0;
for(const name of ['index.html','platform.html','news.html','careers.html','about.html']){
 const html=await readFile(path.join(dir,name),'utf8');
 if((html.match(/<h1\b/g)||[]).length!==1)failures.push(`${name}: expected one h1`);
 if(/www\.figma\.com\/api\/mcp/.test(html))failures.push(`${name}: temporary Figma URL`);
 if(/href="#"/.test(html))failures.push(`${name}: empty link`);
 for(const m of html.matchAll(/\b(src|href)="([^"]+)"/g)){
  const url=m[2];if(/^(https?:|mailto:|#|data:)/.test(url))continue;
  const file=path.resolve(dir,url.split('#')[0]);try{if(!(await stat(file)).size)throw Error();}catch{failures.push(`${name}: missing ${url}`);}m[1]==='src'?assets++:links++;
 }
 for(const m of html.matchAll(/href="#([^"]+)"/g))if(!html.includes(`id="${m[1]}"`))failures.push(`${name}: missing anchor ${m[1]}`);
}
const careers=await readFile(path.join(dir,'careers.html'),'utf8');if((careers.match(/href="mailto:careers@lexicodon.com"/g)||[]).length<3)failures.push('Missing recruitment email actions');
const css=await readFile(path.join(dir,'style.css'),'utf8');for(const m of css.matchAll(/url\(['"]?([^)'" ]+)/g)){if(m[1].startsWith('data:'))continue;try{if(!(await stat(path.join(dir,m[1]))).size)throw Error();}catch{failures.push('Missing CSS asset '+m[1]);}}
if(failures.length){console.error(failures.join('\n'));process.exit(1);}console.log(`PASS: 5 pages, ${assets} image callsites, ${links} local links, font/background assets, heading structure, anchors and email actions.`);
