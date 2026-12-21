# 成稿检查

从技能目录执行，草稿建议传绝对路径。检索可加 `--title '目标页名'` 排除同名候选，仍须另查已有页面与重定向。乐队匹配同时参考演唱、出演、团体和模板，合作页可能同时匹配多个乐队。核对输出的年份和原文，跳过不可读文件时检查提示。

```powershell
node scripts/find-examples.mjs --type single --band '梦限大MewType' --year 2026 --limit 3
node scripts/lint-entry.mjs '草稿.wiki' --type single
```

校验脚本只读。退出码 0 表示没有发现静态错误，1 表示发现错误，2 表示参数、文件或语料问题。提示不阻断交付。它检查常用嵌套模板、内链、ref、重复参数和类型，按本地源码检查主要信息框的直接参数。未收录的模板、动态参数、年份、导航盒、歌词对齐和资料缺项需人工判断。合并页用多个信息框校验。复杂解析函数、扩展标签、动态模板名和 Lua 不能仅靠静态检查判定。无语料时仍能做结构检查。

## 在线预览和提交

先阅读同级 [moegirl-api](../../moegirl-api/SKILL.md) 的登录与写入说明。以下命令在 bang-dream-entry 目录执行，草稿可用绝对路径。预览、红链和差异检查会将全文发给萌百，限适合在线处理的内容。

```powershell
node scripts/moegirl.mjs search --query '目标名称'
node scripts/moegirl.mjs get --title '实际条目名'
node scripts/moegirl.mjs preview --title '实际条目名' --file '草稿.wiki'
node scripts/moegirl.mjs links --title '实际条目名' --file '草稿.wiki'
```

检查展开后的字段、红链、分类、脚注、表格、歌词及错误。若预览受限，说明未覆盖部分。离线时仍可交付本地草稿。

- 新建时核对同名页、消歧义、合并页与重定向，再用 `node scripts/moegirl.mjs create --title '实际条目名' --file '草稿.wiki' --summary '新建单曲条目'` 预检。
- 修改前从 get 记录原始 base，用 `node scripts/moegirl.mjs diff --title '实际条目名' --file '草稿.wiki' --base 123` 核对全文，再用相同参数将 diff 换成 update 并加 --summary。123 需替换成实际初始修订号。冲突时重新合并。
- 只有用户明确要求发布时才在 create 或 update 命令末尾加 `--publish`。核对并返回修订号和链接。dryRun 仅表示预检。上传图片需用户单独授权。

## 技能维护

```powershell
$corpus = Join-Path $HOME 'bang-dream-corpus'
node "$corpus/tools/verify-skill.mjs" .
node "$corpus/tools/verify-params.mjs"
node --test scripts/test.mjs
```

前两个工具检查模板名及预设参数清单，需查看输出中的 UNRESOLVED、NOT FOUND 和 FAIL。新增示例仍需检查实际源码。
