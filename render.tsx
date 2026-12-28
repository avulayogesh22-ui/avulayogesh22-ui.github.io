import {renderToString} from "react-dom/server";
import {App} from "./App";
import {projects} from "./projects";
import {mkdirSync,writeFileSync,existsSync} from "node:fs";
const base='https://avulayogesh22-ui.github.io';
const revision = process.env.GITHUB_SHA?.slice(0,12) || 'local';
const routes=[['/','Avula Yogesh | Embedded Systems & Robotics Engineer'],['/resume/','Résumé | Avula Yogesh'],...projects.map(p=>['/projects/'+p.id+'/',p.title+' | Avula Yogesh'])];
for(const [path,title] of routes){
const html=renderToString(<App path={path}/>);
mkdirSync('dist'+path,{recursive:true});
writeFileSync('dist'+path+'index.html','<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><meta name="description" content="Avula Yogesh, embedded systems, firmware and robotics engineer in Hyderabad. Explore projects, simulations, certificates and résumé."><title>'+title.replaceAll('&','&amp;')+'</title><link rel="canonical" href="'+base+path+'"><link rel="icon" href="/favicon.svg"><link rel="stylesheet" href="/style.css?v='+revision+'" ><meta property="og:image" content="'+base+'/media/hero.webp"><script defer src="/site.js?v='+revision+'" ></script></head><body><div id="root" data-path="'+path+'">'+html+'</div></body></html>');
for(const match of html.matchAll(/(?:href|src)="(\/[^"]*)"/g)){
 const url=match[1].split('#')[0];if(!existsSync('dist'+url)&&!routes.some(([p])=>p===url||p===url+'/'))throw Error('Missing '+url);
}
console.log('Rendered',path,html.length)
}
writeFileSync('dist/robots.txt','User-agent: *\nAllow: /\nSitemap: '+base+'/sitemap.xml\n');
writeFileSync('dist/sitemap.xml','<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'+routes.map(([path])=>'<url><loc>'+base+path+'</loc></url>').join('')+'</urlset>');
