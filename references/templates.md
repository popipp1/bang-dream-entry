# 模板速查

《BanG Dream!》专题常用模板一览。所有模板源码与文档都在语料的 `files/wikitext/templates/` 下（`<名称>.wikitext` 与 `<名称>∕doc.wikitext`）。

> 语料里模板名有简繁两种写法（`背景圖片` / `背景图片`、`標題格式化` / `标题格式化`），MediaWiki 会自动转换，两者等价。**新建时统一用简体。**

## 页顶

| 模板 | 说明 |
| --- | --- |
| `{{Bangdreamtop}}` | 专题页顶横幅。一般使用，梦限大专用页顶可替代。`noldc=1` 关闭著作权提示；匿名参数 1–16 是改进建议，会显示成待办 |
| `{{梦限大MewtypeTOP}}` | 梦限大 MewType 相关条目专用页顶，参数同 `Bangdreamtop` |
| `{{标题格式化}}` | 自动去掉标题的消歧义前后缀（`Time Lapse(单曲)` → `Time Lapse`）。歌曲、单曲、专辑条目常加 |
| `{{标题替换}}` | 完整替换标题。`{{标题替换\|t=1\|新标题}}` 开启繁简转换；也可用 `zh-hans=`/`zh-hant=`/`zh-hk=` 分语言 |
| `{{小写标题}}` | 标题首字母转小写 |
| `{{消歧义\|本条目描述\|另一含义\|消歧义页}}` | 消歧义提示条。另有 `{{About}}`、`{{Otheruseslist}}` |
| `{{TimeZone\|9}}` | 声明本页时间为日本时间，演唱会条目常用 |

## 信息框

| 模板 | 用于 | 参数速查 |
| --- | --- | --- |
| `{{BangdreamSongGai}}` | 歌曲 / 单曲 / 专辑 | [song.md](song.md)、[disc.md](disc.md) |
| `{{BangdreamSongGai/Game}}` | 手游收录数据（嵌在歌曲条目内） | [song.md](song.md) |
| `{{BanG Dream!人物信息栏}}` | 虚构角色 | [character.md](character.md) |
| `{{Concert Infobox}}` | 演唱会 / 活动 | [live.md](live.md) |

**繁简容忍度不同**：`BangdreamSongGai` 只认简体；`BanG Dream!人物信息栏` **不兼容繁体**；`Concert Infobox` 两者皆可。

## 行内排版

| 模板 | 写法 | 用途 |
| --- | --- | --- |
| `{{lj}}` | `{{lj\|日文}}` | 日文原文，带 `lang="ja"` 且**关闭繁简自动转换**。日文内容一律用它包 |
| `{{ja}}` | `{{ja}}[URL 描述]` | 外链语言图标（`Template:ja icon`），标日文来源 |
| `{{Lang-ja}}` | `{{Lang-ja\|日文}}` | 渲染成「日语：<日文>」 |
| `{{ruby}}` | `{{ruby\|汉字\|かんじ\|ja}}` | 注音。第三个参数 `ja` 声明是日文 |
| `{{rubyh}}` | `{{rubyh\|汉字\|かんじ}}` | 假名默认遮黑的注音 |
| `{{黑幕}}` | `{{黑幕\|文字\|悬停提示}}` | 剧透/吐槽遮黑。第二个参数是鼠标悬停文字 |
| `{{彩幕}}` | `{{彩幕\|文字\|底色\|悬停提示}}` | 带底色的黑幕。信息框 `萌点` 中需要遮黑时用它 |
| `{{color}}` | `{{color\|#RRGGBB\|文字}}` | 行内着色 |
| `{{coloredlink}}` | `{{coloredlink\|#RRGGBB\|页面\|显示}}` | 彩色内链 |
| `{{交叉颜色}}` | `{{交叉颜色\|c1=..\|c2=..\|前\|后}}` | 双色文字（奥泽美咲/米歇尔） |
| `{{剧透提醒}}` | `{{剧透提醒}}` | 剧透警示条，常嵌在 `{{Hide}}` 标题里 |
| `{{胡话}}` | `{{胡话\|文字}}` | 删除线 + 悬停「只为博君一笑」 |
| `{{clear}}` | `{{clear}}` | 清除浮动，图片排版后常用 |

## 区块

| 模板 | 说明 |
| --- | --- |
| `{{Hide\|标题=..\|内容=..}}` | 可折叠表格。人物 `经历`、追加设定用它包裹 |
| `{{Cquote\|..}}` | 居中引用块，歌曲条目展示歌词金句 |
| `{{萌点\|甲\|乙\|丙}}` | 人物信息框 `萌点` 的渲染（自动生成链接与分类） |
| `{{2columns}}` | 双栏排版。旧名 `{{页面排版 二分}}` 是其重定向 |
| `{{ColonSort}}` | 重设分类索引（`{{DEFAULTSORT}}`），标题含冒号等特殊字符时用 |
| `{{销量说明}}` | 展开为 `<ref>排位为週间历史最高排位，销量为初动销量。</ref>` |

## 歌词

歌曲条目 `== 歌词 ==` 一节按此顺序组合：

```wikitext
{{还原BK}}                        ← 歌词取自 CD 小册子时（可传文件名）
翻译：译者<ref>来源链接</ref>       ← 译者与出处
{{photrans2/button|hidden}}        ← 中文/注音切换按钮，hidden 表示默认隐藏注音
{{LyricsKai|lstyle=color:乐队色;|rstyle=color:乐队色;
|original=
{{photrans2|漢字|かんじ}}を{{photrans2|含|ふく}}む{{photrans2|歌詞|かし}}
|translated=
包含汉字的歌词
}}
```

- `{{photrans2|汉字|假名}}` —— 汉字右侧悬停显示假名。**日文原文中每个汉字都应包裹**
- `{{LyricsKai}}` 左右两栏由 `original=` / `translated=` 提供，**空行位置必须逐行对应**，否则两栏错位
- 相关：`{{LyricsKai/colors}}`（彩色歌词）、`{{LyricsKai/colors/hover}}`

## 视频与音频

| 模板 | 说明 |
| --- | --- |
| `{{BilibiliVideo\|id=BV...\|page=..\|t=..\|title=..}}` | 哔哩哔哩视频。`id` 可填 BV 号或 av 号。另有小写 `{{bilibiliVideo}}` |
| `{{bv\|...}}` | 纯 BV 链接 |
| `{{music163\|id=..\|size=big\|type=1\|title=..}}` | 网易云音乐播放器。另有 `{{Music163}}` |
| `{{AppleMusic\|...}}` | Apple Music |

## 表格

| 模板 | 说明 |
| --- | --- |
| `{{tracklist}}` / `{{Tracklist}}` | 收录曲目表。完整参数见 [disc.md](disc.md) |
| `{{ColoredTable\|name=rc\|color=..\|header=..\|body=..}}` | 给表格上色（widget）。`name` 需与 `<table class="wikitable-rc">` 的类名后缀一致，色值**不带 `#`** |
| `{{Color\|white\|文字}}` | 表头反白文字 |

## 专题导航与配套

| 模板 | 说明 |
| --- | --- |
| `{{Poppin'Party}}` `{{Roselia}}` `{{Afterglow}}` `{{Pastel*Palettes}}` `{{Hello, Happy World!}}` `{{RAISE A SUILEN}}` `{{Morfonica}}` `{{MyGO!!!!!}}` `{{Ave Mujica}}` `{{梦限大MewType}}` `{{millsage}}` `{{一家Dumb Rock!}}` | 乐队导航盒，放正文末尾、注释之前 |
| `{{BanG Dream!\|音乐}}` | 作品总导航盒，可按主题传参 |
| `{{BanG Dream!/Icon\|ras\|15}}` | 乐队 Logo 图标，第二个参数是尺寸 |
| `{{BanG Dream!/LiveMember\|ras}}` | 演唱会出演人员。参数见 [live.md](live.md) |
| `{{BanG Dream! 称呼表\|from=X}}` / `\|to=X` | 人物 `称呼一览` 一节，数据来自 `Module:BanG Dream! 称呼表` |
| `{{生日祝福\|5月12日\|人称=..\|color=..\|textcolor=..\|F}}` | 人物生日横幅，仅生日当天显示 |
| `{{BanG Dream!引言\|头像代号\|人名\|文本}}` | 人物页顶引言。头像代号取自 `Template:BanG Dream!/GBPIcon` |
| `{{BanG Dream!人物信息栏/colorhime\|代表色\|t}}` | 查询代表色对应的信息栏配色 |

## 页底

| 模板 | 说明 |
| --- | --- |
| `{{背景图片\|url=图.jpg\|position=top}}` | 可选。角色多放在分类之后，歌曲与唱片通常省略，单曲使用时常在分类之前。演唱会通常省略 |

## 分类链接写法

`[[分类:xxx]]` 与 `[[Category:xxx]]` **完全等价**（MediaWiki 别名），语料中两种混用。新建条目统一用 `[[分类:xxx]]`，但演唱会条目的既有惯例是 `[[Category:BanG Dream!演唱会]]`——跟随所在页面已用的形式即可。
