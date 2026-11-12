import {readFile,writeFile,mkdir,cp,rm} from 'node:fs/promises';
import {fileURLToPath} from 'node:url';
import path from 'node:path';
const root=path.resolve(path.dirname(fileURLToPath(import.meta.url)),'..');
const read=p=>readFile(path.join(root,p),'utf8');
await rm(path.join(root,'dist'),{recursive:true,force:true});await mkdir(path.join(root,'dist'),{recursive:true});await cp(path.join(root,'public'),path.join(root,'dist'),{recursive:true});
const routes=[['home','index.html','Home'],['platform','platform.html','Platform'],['news','news.html','News'],['careers','careers.html','Careers'],['about','about.html','About']];
const brand='<span class="brand-name">Lexicodon</span><span class="brand-subtitle">THERAPEUTICS</span>';
const shell=await read('src/shell.html');
for(const [name,url,label] of routes){
 const links=routes.slice(1).map(([key,href,text])=>`<a href="${href}"${key===name?' aria-current="page"':''}>${text}</a>`).join('');
 const header=`<header class="site-header"><a class="brand" href="index.html" aria-label="Lexicodon Therapeutics home">${brand}</a><button class="menu-toggle" aria-label="Open navigation" aria-expanded="false" aria-controls="site-nav"><span></span><span></span><span></span></button><nav id="site-nav" aria-label="Main navigation">${links}</nav></header>`;
 const footer=`<footer class="site-footer"><div class="footer-row"><a class="brand" href="index.html" aria-label="Lexicodon Therapeutics home">${brand}</a><nav aria-label="Footer navigation">${links}</nav></div><p>© 2026 Lexicodon Therapeutics. All rights reserved.</p></footer>`;
 let body=await read(`src/pages/${name}.html`);
 // Loop detail cards share their source text; rebuild these when editing the source diagram.
 const html=shell.replaceAll('{{TITLE}}',`${label} | Lexicodon Therapeutics`).replace('{{HEADER}}',header).replace('{{CONTENT}}',body).replace('{{FOOTER}}',footer);
 await writeFile(path.join(root,'dist',url),html);
}
await writeFile(path.join(root,'dist/style.css'),await read('src/fonts.css')+'\n'+await read('src/design.css')+'\n'+await read('src/site.css'));
await writeFile(path.join(root,'dist/app.js'),await read('src/app.js'));
await writeFile(path.join(root,'dist/404.html'),shell.replaceAll('{{TITLE}}','Page not found | Lexicodon').replace('{{HEADER}}','').replace('{{CONTENT}}','<main class="not-found"><h1>Page not found.</h1><p>The page may have moved.</p><a class="button" href="index.html">Return home →</a></main>').replace('{{FOOTER}}',''));
console.log('Built five static pages and 404 page in dist/.');
