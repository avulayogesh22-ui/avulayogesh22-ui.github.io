import {renderToString} from "react-dom/server";
import {App} from "./App";
import {projects} from "./projects";
import {mkdirSync,writeFileSync,existsSync} from "node:fs";
const base='https://avulayogesh22-ui.github.io';
const revision = process.env.GITHUB_SHA?.slice(0,12) || 'local';
const routes=[['/','Avula Yogesh | Embedded Systems, IoT & Robotics Engineer'],['/resume/','Résumé | Avula Yogesh'],...projects.map(p=>['/projects/'+p.id+'/',p.title+' | Avula Yogesh'])];
for(const [path,title] of routes){
const project=projects.find(p=>path==='/projects/'+p.id+'/');
const description=project?.summary || (path==='/resume/'?'Avula Yogesh’s résumé, including embedded C, IoT and robotics projects.':'Explore Avula Yogesh’s embedded systems work in Hyderabad, including prototypes, interactive simulations and eight tested C examples.');
const safe=(s:string)=>s.replaceAll('&','&amp;').replaceAll('"','&quot;').replaceAll('<','&lt;');
const metadata=['<meta name="description" content="'+safe(description)+'">',...Object.entries({'og:title':title,'og:description':description,'og:type':'website','og:url':base+path,'og:site_name':'Avula Yogesh','og:image':base+(project?.image||'/media/hero.webp'),'og:image:alt':project?.image?project.title+' prototype':'Avula Yogesh','twitter:card':'summary_large_image','twitter:title':title,'twitter:description':description,'twitter:image':base+(project?.image||'/media/hero.webp')}).map(([key,value])=>'<meta '+(key.startsWith('og:')?'property':'name')+'="'+key+'" content="'+safe(value)+'">')].join('');
const html=renderToString(<App path={path}/>);
mkdirSync('dist'+path,{recursive:true});
writeFileSync('dist'+path+'index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">'+metadata+'<title>'+title.replaceAll('&','&amp;')+'</title><link rel="canonical" href="'+base+path+'"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/style.css?v='+revision+'" ><script defer src="/site.js?v='+revision+'" ></script></head><body><div id="root" data-path="'+path+'">'+html+'</div></body></html>');
for(const match of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
 const url=match[1].split('#')[0];if(!existsSync('dist'+url)&&!routes.some(([p])=>p===url||p===url+'/'))throw Error('Missing '+url);
}
console.log('Rendered',path,html.length)
}
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(([path])=>'<url><loc>'+base+path+'</loc></url>').join('')+'</urlset>');

