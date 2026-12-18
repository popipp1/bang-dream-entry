import fs from 'node:fs';
import {cli,norm,source} from './corpus.mjs';

cli([], (v,p,pages,root)=>{
  if(p.length!==1)throw Error('用法: node lint-entry.mjs 文件.wiki [--type single]');
  const raw=fs.readFileSync(p[0]==='-'?0:p[0],'utf8');
  let errors=0,warnings=0;
  function report(i,msg,error=false){
    if(error)errors++;else warnings++;
    console.log((error?'错误':'提示')+' L'+raw.slice(0,i).split('\n').length+' '+msg);
  }
  const w=raw.replace(/<!--[\s\S]*?(?:-->|$)|<(nowiki|pre|source|syntaxhighlight|math)\b[^>]*?(?:\/>|>[\s\S]*?<\/\1\s*>)/gi,
    (s,i,pos)=>{if(s.startsWith('<!--')&&!s.endsWith('-->'))report(pos,'注释未闭合',true);return s.replace(/[^\n]/g,' ')});
  const templates=new Map(pages.filter(x=>x.namespace===10).map(x=>[norm(x.title.replace(/^[^:]+:/,'')),x]));
  if(!templates.size)report(0,'缺少模板索引，已跳过模板和参数核对');
  for(const [old,key] of [['背景圖片','背景图片'],['標題格式化','标题格式化'],['標題替換','标题替换']])if(templates.has(key))templates.set(old,templates.get(key));
  const stack=[],calls=[];
  const end={'{{':'}}','[[':']]','{{{':'}}}'};
  for(let i=0;i<w.length;){
    const top=stack.at(-1);
    if(top&&w.startsWith(end[top.open],i)){
      stack.pop();
      if(top.open==='{{'){
        top.parts.push(w.slice(top.start,i).trim());
        const name=norm(top.parts.shift().replace(/^(template|模板):/i,''));
        const args=new Map();
        for(const part of top.parts){
          const eq=part.indexOf('=');
          if(eq<1)continue;
          const k=part.slice(0,eq).trim();
          if(/[{}[\]<>\n]/.test(k))continue;
          if(args.has(k))report(top.i,name+' 重复参数 '+k,true);
          args.set(k,part.slice(eq+1).trim());
        }
        calls.push({name,args,i:top.i});
      }
      i+=end[top.open].length;continue;
    }
    const op=w.startsWith('{{{',i)&&!w.startsWith('{{{{',i)?'{{{':w.slice(i,i+2);
    if(Object.hasOwn(end,op)){stack.push({open:op,i,start:i+op.length,parts:[]});i+=op.length;continue}
    if(op==='}}'||op===']]'){report(i,'多余或错位的 '+op,true);i+=2;continue}
    if(w[i]==='|'&&top?.open==='{{'){top.parts.push(w.slice(top.start,i).trim());top.start=i+1}
    i++;
  }
  for(const t of stack)report(t.i,t.open+' 未闭合',true);
  const refs=[];
  for(const m of w.matchAll(/<(\/?)ref\b[^>]*>/gi)){
    if(m[1]){if(!refs.pop())report(m.index,'多余的 </ref>',true)}
    else if(!/\/\s*>$/.test(m[0]))refs.push(m);
  }
  for(const m of refs)report(m.index,'ref 未闭合',true);
  if(/<ref\b/i.test(w)&&!/<references\b|\{\{\s*(?:reflist|注释列表)\b/i.test(w))report(0,'检查脚注列表');
  for(const m of w.matchAll(/(?:\bxxx\.(?:jpg|png|webp)|待填写|待核实|占位符|乐队navbox|示例文件名|TODO\b)/gi))report(m.index,'检查占位内容 '+m[0]);
  const boxes={'bangdreamsonggai':'song','concert infobox':'live','bang dream!人物信息栏':'character'};
  const kinds=new Set(),missing=new Set();
  for(const {name,args:a,i} of calls){
    const page=templates.get(name);
    if(templates.size&&!page&&!missing.has(name)&&!/^([#:!{]|[a-z]+:|local|current|page|subpage|defaultsort|排序)/i.test(name)){
      report(i,'快照未收录模板 '+name+'，请复核');missing.add(name);
    }
    if(name==='lyricskai'&&a.get('original')&&a.get('translated')){
      const lines=k=>a.get(k).split(/\r?\n/).map(x=>!!x.trim()).join(',');
      if(lines('original')!==lines('translated'))report(i,'歌词行数或空行位置不同');
    }
    if(!Object.hasOwn(boxes,name)&&name!=='bangdreamsonggai/game')continue;
    if(page){
      try{
        const src=fs.readFileSync(source(root,page),'utf8');
        const params=new Set([...src.matchAll(/\{\{\{\s*([^|{}\n]+?)\s*(?=[|}])/g)].map(m=>m[1].trim()));
        const prefixes=[...src.matchAll(/\|\*([^:\n]+?)\s*::/g)].map(m=>m[1].trim());
        for(const k of a.keys())if(params.size&&!params.has(k)&&!prefixes.some(x=>k.startsWith(x))&&!/^\d+$/.test(k))report(i,'源码未直接声明参数 '+k+'，请复核');
      }catch{report(i,'无法读取模板源码 '+name)}
    }
    if(name.endsWith('/game'))continue;
    let kind=boxes[name];
    const disk=a.get('专辑类型');
    if(kind==='song'&&disk){
      kind=({'单曲':'single','专辑':'album','迷你专辑':'album','数字迷你专辑':'album','原声带':'ost'})[disk]||'unknown';
      if(kind==='unknown')report(i,'请复核专辑类型 '+disk);
    }
    kinds.add(kind);
    const fields=kind==='live'?['音乐会名称','演出期间','演出者','演出地点','标题颜色','左栏颜色']:kind==='character'?['本名','image']:['名字','演唱'];
    const alt={'音乐会名称':'音樂會名稱','演出期间':'演出期間','演出地点':'演出地點','标题颜色':'標題顏色','左栏颜色':'左欄顏色'};
    for(const key of fields)if(!a.get(key)&&!a.get(alt[key]))report(i,'建议核实并补充 '+key);
    if(kind==='single'||kind==='album'){
      const y=a.get('发行日期')?.match(/\d{4}/)?.[0], cat=kind==='single'?'单曲':'专辑';
      const years=[...w.matchAll(/\[\[(?:分类|分類|Category):\s*(\d{4})年(?:音乐|音樂)(单曲|單曲|专辑|專輯)\s*(?=[|\]])/gi)].filter(m=>/曲/.test(m[2])===(kind==='single')).map(m=>m[1]);
      if(!years.length)report(i,'请补发售年份分类，如 YYYY年音乐'+cat);
      else if(y&&!years.includes(y))report(i,'发行年份与分类不符，请核实版本');
      if(!['年表','prevdisk','bandprev','nextdisk','bandnext','前一作','后一作'].some(k=>a.has(k)))report(i,'核对唱片年表');
    }
  }
  if(!kinds.size)report(0,'未识别专题信息框',true);
  else if(v.type&&!kinds.has(v.type))report(0,'请求类型 '+v.type+' 与信息框 '+[...kinds].join('/')+' 不符',!kinds.has('unknown'));
  if(kinds.size>1)report(0,'多类型合并页，请逐框复核');
  if(!/\{\{\s*(?:Bangdreamtop|梦限大MewtypeTOP)\s*[|}]/i.test(w))report(0,'检查专题页顶');
  if(!/\{\{\s*(?:Poppin'Party|Roselia|Afterglow|Pastel\*Palettes|Hello, Happy World!|RAISE A SUILEN|Morfonica|MyGO!!!!!|Ave Mujica|梦限大MewType|millsage|BanG Dream!)\s*[|}]/i.test(w))report(0,'检查导航盒');
  if(kinds.has('live')&&!/\[\[(?:分类|分類|Category):\s*BanG Dream!演唱会/i.test(w))report(0,'检查演唱会分类');
  console.log(errors+' 错误，'+warnings+' 提示');
  process.exitCode=errors?1:0;
});
