import fs from 'node:fs';
import {cli,types,norm,source} from './corpus.mjs';

cli(['band','limit','title','year'],(v,p,pages,root)=>{
  const limit=Number(v.limit??3), band=norm(v.band||'');
  if(p.length||!v.type||!Number.isInteger(limit)||limit<1||v.year&&!/^\d{4}$/.test(v.year))
    throw Error('用法: node find-examples.mjs --type single [--band MyGO!!!!!] [--limit 3] [--year 2026] [--title 待写标题]');
  if(!root) throw Error('找不到语料，请指定 --corpus 目录');
  const hits=[];let skipped=0;
  for(const page of pages){
    if(page.namespace!==0||!page.categories.includes('Category:BanG Dream!'+types[v.type]))continue;
    if(norm(page.title)===norm(v.title||'')){console.error('已有同名页，请先核对 '+page.title);continue}
    const file=source(root,page);
    let w;
    try{w=fs.readFileSync(file,'utf8')}catch{skipped++;continue}
    if(/^\s*#(?:redirect|重定向)/i.test(w))continue;
    const box={character:'BanG Dream!人物信息栏',live:'Concert Infobox'}[v.type]||'BangdreamSongGai';
    if(!norm(w).includes('{{'+norm(box))||(w.match(/\{\{\s*BangdreamSongGai\s*\|/gi)||[]).length>1)continue;
    const group=norm([...w.matchAll(/\|\s*(?:演唱|演出者|演出者名|现所属团体)\s*=\s*([^\n|}]*)/g)].map(m=>m[1]).join(' '));
    const alias=band==='梦限大mewtype'?'yumemita':band;
    const match=band&&(group.includes(band)||group.includes(alias)||page.templates.some(t=>norm(t)==='template:'+band));
    const year=w.match(/\|\s*(?:发行日期|演出期间)\s*=\s*(\d{4})/)?.[1];
    const score=(match?100:0)+(v.year&&year?Math.max(0,30-Math.abs(Number(v.year)-Number(year))):0)+
      (/<references|\{\{reflist/i.test(w)?3:0)+Math.min(5,(w.match(/^==[^=]/gm)||[]).length);
    hits.push({score,title:page.title,file,year,match});
  }
  if(skipped)console.error('跳过无法读取的候选 '+skipped+' 篇');
  if(!hits.length)throw Error('没有可读的同类范例');
  for(const h of hits.sort((a,b)=>b.score-a.score||b.file.localeCompare(a.file)).slice(0,limit))
    console.log([h.title,h.year||'年份未提取',band?(h.match?'乐队匹配':'同类备选'):'同类',h.file].join('\t'));
});
