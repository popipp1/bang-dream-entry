---
name: bang-dream-entry
description: 编写与改写萌娘百科《BanG Dream!》系列条目，覆盖虚构角色、歌曲、唱片（单曲/专辑）与演唱会/活动四类。当需要新建 BanG Dream! 条目、填写 BangdreamSongGai / BanG Dream!人物信息栏 / Concert Infobox 等专用信息框、整理收录曲目表、歌词、节目表或出演人员时使用。真人声优、乐手及乐队本身另查对应体例。
---

# BanG Dream! 条目编写

按萌娘百科《BanG Dream!》专题的既有体例撰写条目。四类条目的信息框、章节顺序和配套模板各不相同，**不要凭通用 wiki 经验套用**——本专题有一整套自研模板。

## 在线操作

读取、在线预览和提交使用同级的 [moegirl-api](../moegirl-api/SKILL.md)，通过 `node scripts/moegirl.mjs --help` 查看命令。先用 search 查重，再用 get 核对精确标题和重定向。改写时保留初始 base 与全文，按[成稿检查](references/validation.md)核对差异。用户明确要求发布时才提交对应页面。离线写稿、范例检索和静态检查不依赖在线技能。

## 先定对象，再查范例

1. 确认用户要新建、补写还是校订。先查同名页、重定向、消歧义、专题导航盒红链和已有合并章节。改写前读原文，保留有据内容及已有锚点。真人和乐队不套虚构角色信息栏，查独立人物或团体范例。
2. 按下表打开对应参考。运行 [相似条目检索](scripts/find-examples.mjs)，阅读 2–3 篇原文，优先同乐队、相邻发行、相同版本形式。脚本按分类、乐队线索、年份距离和结构排序，不推定发行序号。只借用结构，逐项替换示例数据。
3. 按 [资料核实](references/sources.md) 查证作品事实。模板的实际行为以源码与预览为准，样本频率只说明编辑惯例。资料不足时保留缺项，另列待核实事项。
4. 完成后执行 [成稿检查](references/validation.md)，按用户要求交付。默认保存 UTF-8 的 .wiki 文件，核验记录与待核实事项另列。未经用户明确要求不发布。

脚本使用 Node.js 22 或更高版本。下例在技能目录执行：

```powershell
node scripts/find-examples.mjs --type single --band 'MyGO!!!!!' --year 2026 --limit 3
node scripts/lint-entry.mjs '草稿.wiki' --type single
```

类型依次为 `character`、`song`、`single`、`album`、`live`。语料默认取用户主目录下的 `bang-dream-corpus`，其次是当前目录的 `.cache/bang-dream`。可用 `--corpus` 或 `BANG_DREAM_CORPUS` 指定根目录。快照日期与规模见语料 README.md 和 refresh-report.json。索引 pages.jsonl 中 `namespace === 0` 为条目，按 `file` 读原文，名称以 `title` 为准，勿从转义文件名反推 `*` 或 `/`。无语料时用 `node scripts/moegirl.mjs get --title "标题"` 或内置骨架，并注明检查范围。

推荐参照的成熟条目：

| 类型 | 参考条目 |
| --- | --- |
| 虚构角色 | `佐藤益木`（结构最完整）、`高松灯`、`千早爱音`、`珠手知由` |
| 歌曲 | `Time Lapse(Poppin'Party)`、`Daylight(Morfonica)`、`Ave Mujica(歌曲)` |
| 单曲 | `才、才没有喜欢你！(单曲)`、`'FIGHT' ADDICT(单曲)` |
| 专辑 | `BanG Dream! 少女乐团派对！翻唱曲合辑Vol.5`、`ONE OF US(专辑)` |
| 演唱会 | `梦限大MewType 1st LIVE「Metamorphosis」`、`Ave Mujica 1st LIVE「Perdere Omnia」` |

## 类型路由

先判定条目类型（看它该进哪个分类），再打开对应参考文件：

| 类型 | 归属分类 | 信息框 | 参考文件 |
| --- | --- | --- | --- |
| 虚构角色 | `Category:BanG Dream!角色` | `{{BanG Dream!人物信息栏}}` | [references/character.md](references/character.md) |
| 歌曲 | `Category:BanG Dream!音乐` | `{{BangdreamSongGai}}` | [references/song.md](references/song.md) |
| 单曲 | `Category:BanG Dream!音乐单曲` | `{{BangdreamSongGai}}` + `专辑类型=单曲` | [references/disc.md](references/disc.md) |
| 专辑 | `Category:BanG Dream!音乐专辑` | `{{BangdreamSongGai}}` + `专辑类型=专辑` | [references/disc.md](references/disc.md) |
| 演唱会/活动 | `Category:BanG Dream!演唱会` | `{{Concert Infobox}}` | [references/live.md](references/live.md) |

模板与参数速查见 [references/templates.md](references/templates.md)。

**歌曲与唱片分别判断。** 独立条目以实际页名互链，例如 `Time Lapse(Poppin'Party)` 和 `Time Lapse(单曲)`。合并页如 `NO GIRL NO CRY` 沿用页内锚点，不因实体发行自动拆页。分类可能重叠，应结合导语、信息框及章节判断。

## 页面组织

通常依次安排专题页顶、按需使用的标题模板和角色专用引言或生日祝福、信息框、加粗条目名的导语、主体章节、导航盒、注释与外链、分类。以同类页面为准。常用 `{{Bangdreamtop|noldc=1}}`，梦限大相关页面可改用 `{{梦限大MewtypeTOP}}`，二者择一。

**标题与消歧义。** 新增消歧义后缀用半角括号，作品原名标点按实际名称保留。双 A 面常见组合标题，如 `Dreamers Go!/Returns`，优先核对已有链接及官方碟名。

**繁简。** 正文与章节标题一律用**简体**（`== 简介 ==` 而非 `== 簡介 ==`；语料里繁简混杂是历史遗留）。但模板对繁简的容忍度不一致，这是最容易出错的地方：

- `{{BangdreamSongGai}}` — 所有参数只认简体（`名字`、`演唱`、`作词`）
- `{{BanG Dream!人物信息栏}}` — **不兼容繁体参数名**
- `{{Concert Infobox}}` — 繁简皆可，推荐简体

**日文标注。** 日文原文一律用 `{{lj|...}}` 包裹（它带 `lang="ja"` 并关闭繁简自动转换），例：`|名字 = {{lj|す、好きなんかじゃない！}}`。外部链接前的语言图标用 `{{ja}}`（=`Template:ja icon`），例：`*{{ja}}[https://bang-dream.com/discographies/101 官网CD介绍页]`。假名注音用 `{{ruby|佐藤|さとう|ja}}`。

**内链。** 人物首次出现用全名，之后可用代号：`[[珠手知由|CHU²]]`。歌曲、专辑名用 `{{lj|[[链接|日文名]]}}`。

**注释。** 章节末放 `<references/>` 或 `{{reflist}}`，正文内用 `<ref>...</ref>`。脚注常用于标注信息出处（推特、官网、BD 小册子）。

**分类。** 信息框会自动加演唱者、乐队等分类。核对展开结果，按需补充：

- 单曲/专辑 → `[[分类:2021年音乐单曲]]` / `[[分类:2023年音乐专辑]]`（年份 + 类型）
- 歌曲 → 按性质填 `C/W曲`、`插曲`、`片尾曲`、`主题曲`、`片头曲`、`角色歌`、`BanG Dream!列表`
- 人物 → 生日、姓名类型（`平假名名字`/`片假名名字`）、多位声优未自动生成的分类、萌属性（`高中生`、`元气`、`贝斯`、`大小姐` 等）
- 演唱会 → `[[Category:BanG Dream!演唱会]]`（语料里用英文 `Category:`，与 `分类:` 等价）
- 视频失效时加 `[[分类:带有失效视频的条目]]`

**背景图片。** `{{背景图片|url=乐队合照.jpg|position=top}}` 可选。角色有合适图片时通常放在分类之后。歌曲和唱片通常省略，单曲使用时常放在分类之前。演唱会通常省略。先确认文件存在。

**配色。** `{{BangdreamSongGai}}` 按演唱参数匹配乐队。`{{Concert Infobox}}` 有默认色，建议按 [演唱会配色](references/live.md) 填标题颜色与左栏颜色。

**乐队导航盒。** 正文结尾、注释之前插入对应导航盒：`{{Poppin'Party}}`、`{{Roselia}}`、`{{Afterglow}}`、`{{Pastel*Palettes}}`、`{{Hello, Happy World!}}`、`{{RAISE A SUILEN}}`、`{{Morfonica}}`、`{{MyGO!!!!!}}`、`{{Ave Mujica}}`、`{{梦限大MewType}}`、`{{millsage}}`、`{{BanG Dream!|音乐}}`（作品总导航）。

## 交付前复核

- 检查信息框类型和参数、专题页顶、章节、链接、日文标注、导航盒及脚注。语言图标按链接实际语言选择。
- 角色核对所属团体、声优及自动分类。歌曲核对演唱、创作人员、歌词对齐与收录关系。唱片核对各版本、年表和发售年份。演出核对日期、场地、出演人员及节目表。
- 处理静态检查错误，逐条判断提示。在线预览时检查实际显示、引用和分类。分别说明已做和未做的检查。
