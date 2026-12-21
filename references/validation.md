# 成稿检查

从技能目录执行，草稿建议传绝对路径。检索可加 `--title '目标页名'` 排除同名候选，仍须另查已有页面与重定向。乐队匹配同时参考演唱、出演、团体和模板，合作页可能同时匹配多个乐队。核对输出的年份和原文，跳过不可读文件时检查提示。

```powershell
node scripts/find-examples.mjs --type single --band '梦限大MewType' --year 2026 --limit 3
node scripts/lint-entry.mjs '草稿.wiki' --type single
```

校验脚本只读。退出码 0 表示没有发现静态错误，1 表示发现错误，2 表示参数、文件或语料问题。提示不阻断交付。它检查常用嵌套模板、内链、ref、重复参数和类型，按本地源码检查主要信息框的直接参数。未收录的模板、动态参数、年份、导航盒、歌词对齐和资料缺项需人工判断。合并页用多个信息框校验。复杂解析函数、扩展标签、动态模板名和 Lua 不能仅靠静态检查判定。无语料时仍能做结构检查。

## 在线预览

使用 `moegirlpedia-mediawiki-api parse-wikitext`。仅对适合提交给萌百预览的内容使用。以下 PowerShell 示例在独立子进程执行，已有变量优先，缺项从 Windows 用户级临时读取。不要输出变量值、写入文件或修改持久环境。受限进程可能看不到用户变量，不能据此断定未配置。

```powershell
foreach ($key in 'MOEGIRLPEDIA_USERNAME','MOEGIRLPEDIA_BOT_PASSWORD') {
    if ([string]::IsNullOrWhiteSpace([Environment]::GetEnvironmentVariable($key,'Process'))) {
        $value = [Environment]::GetEnvironmentVariable($key,'User')
        if ([string]::IsNullOrWhiteSpace($value)) { throw "缺少用户变量 $key" }
        [Environment]::SetEnvironmentVariable($key,$value,'Process')
        Clear-Variable value
    }
}
$wiki = Get-Content -Raw -Encoding UTF8 -LiteralPath '草稿.wiki'
moegirlpedia-mediawiki-api parse-wikitext $wiki --title '实际条目名'
```

检查展开后的字段、红链、分类、脚注、表格、歌词及错误提示。若命令行长度、网络或权限限制导致无法完整解析，说明未覆盖的部分。不要将部分片段预览记录为全文通过。

## 技能维护

```powershell
$corpus = Join-Path $HOME 'bang-dream-corpus'
node "$corpus/tools/verify-skill.mjs" .
node "$corpus/tools/verify-params.mjs"
node --test scripts/test.mjs
```

前两个工具检查模板名及预设参数清单，需查看输出中的 UNRESOLVED、NOT FOUND 和 FAIL。新增示例仍需检查实际源码。
