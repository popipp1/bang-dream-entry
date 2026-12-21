import fs from 'node:fs';
import path from 'node:path';
import os from 'node:os';
import {parseArgs} from 'node:util';

export const types = {character:'角色', song:'音乐', single:'音乐单曲', album:'音乐专辑',live:'演唱会'};
export const norm = s=>s.replace(/_/g,' ').replace(/\s+/g,' ').trim().toLowerCase();
export function cli(keys,run){
  try {
    const {values:v,positionals:p}=parseArgs({allowPositionals:true,options:
      Object.fromEntries(['type','corpus',...keys].map(k=>[k,{type:'string'}]))});
    if(v.type && !Object.hasOwn(types,v.type)) throw Error('类型可选 '+Object.keys(types).join(', '));
    const forced=v.corpus||process.env.BANG_DREAM_CORPUS;
    const root=(forced?[forced]:[path.join(os.homedir(),'bang-dream-corpus'),'.cache/bang-dream'])
      .map(x=>path.resolve(x)).find(x=>fs.existsSync(path.join(x,'pages.jsonl')));
    if(forced&&!root) throw Error('所选语料缺少 pages.jsonl');
    const pages=root?fs.readFileSync(path.join(root,'pages.jsonl'),'utf8').replace(/^\uFEFF/,'').trim().split(/\r?\n/).filter(Boolean).map(x=>JSON.parse(x)):[];
    run(v,p,pages,root);
  }catch(e){console.error(e.message);process.exitCode=2}
}
export function source(root,page){
  const file=path.resolve(root,page.file.replaceAll('\\','/'));
  if(!file.startsWith(root+path.sep)) throw Error('索引路径超出语料目录');
  return file;
}
