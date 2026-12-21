import test from 'node:test';
import assert from 'node:assert/strict';
import {spawnSync} from 'node:child_process';
import path from 'node:path';
import os from 'node:os';
import fs from 'node:fs';

function run(script,args,input){
  const r=spawnSync(process.execPath,[path.join(import.meta.dirname,script+'.mjs'),...args],{input,encoding:'utf8'});
  if(r.error)throw r.error;
  return {code:r.status,out:r.stdout+r.stderr};
}
const song='{{BangdreamSongGai|名字={{lj|[[歌|うた]]}}|演唱=MyGO!!!!!}}';
const single='{{BangdreamSongGai|名字=歌|演唱=MyGO!!!!!|专辑类型=单曲|发行日期=2026年|年表={{Album Infobox/Chronology|name=团}}}}[[分类:2026年音乐单曲]]';
for(const [title,w,type,status,pattern] of [
  ['嵌套和注释',song+'<!--{{破损--><nowiki>[[</nowiki><ref name="a"/>','song',0,/0 错误/],
  ['合并与旧式年表',song+single,'single',0,/多类型合并页/],
  ['重复参数',song.replace('演唱=','名字=错|演唱='),'song',1,/重复参数/],
  ['类型冲突',song,'album',1,/不符/],
  ['未闭合',song+'<ref>[[歌','song',1,/未闭合/],
  ['年份提示',single.replace('2026年音乐','2025年音乐'),'single',0,/发行年份与分类不符/],
  ['歌词空行',song+'{{LyricsKai|original=a\n\nb|translated=甲\n乙}}','song',0,/歌词行数/],
  ['占位图片',song+'xxx.jpg','song',0,/占位内容/],
  ['迷你专辑',single.replaceAll('单曲','迷你专辑').replace('音乐迷你','音乐'),'album',0,/0 错误/],
  ['错误的类型选项',song,'oops',2,/类型可选/]
])test(title,()=>{
  const r=run('lint-entry',['-','--type',type],w);
  assert.equal(r.code,status,r.out);assert.match(r.out,pattern);
  if(title.startsWith('合并'))assert.doesNotMatch(r.out,/核对唱片年表/);
});
const corpus=process.env.BANG_DREAM_CORPUS||path.join(os.homedir(),'bang-dream-corpus');
test('本地快照检索及繁体模板别名',{skip:!fs.existsSync(path.join(corpus,'pages.jsonl'))},()=>{
  const r=run('find-examples',['--type','single','--band','MyGO!!!!!','--limit','1','--corpus',corpus]);
  assert.equal(r.code,0,r.out);assert.match(r.out,/乐队匹配/);
  const l=run('lint-entry',['-','--corpus',corpus],song+'{{背景圖片}}{{標題格式化}}');
  assert.equal(l.code,0,l.out);assert.doesNotMatch(l.out,/未收录模板/);
});
