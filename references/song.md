# 歌曲条目

> 条目数量与中位篇幅已按 2026-10-04 快照更新；其余模板频次、标题样本与参数填写率来自 2026-09-12 的体例样本。当前快照见语料目录 README.md。表中频率仅反映样本，“建议填写”表示编辑惯例，未核实的资料留缺。

适用：`Category:BanG Dream!音乐`（含 `Category:梦限大MewType歌曲`）。样本中位篇幅约 6.3 KB。这是本专题数量最多的一类。

歌曲与唱片分别核对。已有合并页沿用页内锚点，分立时按实际标题互链，唱片见 [disc.md](disc.md)。

## 骨架

```wikitext
{{标题格式化}}
{{Bangdreamtop}}{{Cquote|<big><big><big>'''<center>{{color|#FF3377|{{lj|微速度のエモーション　追いかけて<br>覚悟の物語を重ねて}}}}</center>'''</big></big></big>}}
{{BangdreamSongGai
|名字 = {{lj|Time Lapse}}
|image= Time Lapse Popipa.png
|图片信息= 游戏内封面/单曲封面
|曲名= {{lj|Time Lapse}}
|译名= 
|收录单曲= 《{{lj|[[Time Lapse(单曲)|Time Lapse]]}}》
|音轨2 = {{lj|[[八月的if|八月のif]]}}
|音轨3 = {{lj|[[夏天的砰！|夏のドーン！]]}}
|演唱= Poppin'Party
|作词= {{lj|中村航}}
|作曲= {{lj|上松範康}}(Elements Garden)
|编曲= {{lj|藤田淳平}}(Elements Garden)
|BPM= 192
}}

== 简介 ==
《'''{{lj|Time Lapse}}'''》是《[[BanG Dream!]]》企划组合[[Poppin'Party]]7th单曲《{{lj|[[Time Lapse(单曲)|Time Lapse]]}}》中的主打歌曲。单曲发售于2017年9月20日。

== 歌曲试听 ==
{{BilibiliVideo|id=14611566|page=1}}
{{BilibiliVideo|id=BV19f4y1y7DU|page=1|t=9}}

== 歌词 ==
{{还原BK}}
翻译：AndyZengAS<ref>[https://music.163.com/#/song?id=507114532 网易云音乐]</ref>
{{photrans2/button|hidden}}
{{LyricsKai|lstyle=color:#1C86EE;|rstyle=color:#1C86EE;
|original=
{{photrans2|陽|ひ}}が{{photrans2|落|お}}ちて　{{photrans2|歌声|うたごえ}}は{{photrans2|星|ほし}}となり
{{photrans2|流|なが}}れだす Time Lapse

（……日文原文，保留原文空格与空行……）

|translated=
夕阳西下 歌声化作星光
如同那缓慢流逝的慢镜头一般

（……中文翻译，分段与原文对应……）

}}

== [[BanG Dream! 少女乐团派对！]] ==
日服于2017年9月10日上线本曲
{{BangdreamSongGai/Game
|ID= 73
|长度= 2:03
|解锁条件= 乐曲礼物领取
|EASY= 9
|NORMAL= 15
|HARD= 19
|EXPERT= 26+
|NEASY=148
|NNORMAL=252
|NHARD=563
|NEXPERT=728
|JP = yes
|TW = yes
|KR = yes
|EN = yes
|CN = yes
}}
<b>Expert难度</b>

（难度与谱面点评）

{{BilibiliVideo|id=BV1ZC4y1p7w4|page=47|title=[Demo]EX26 Time Lapse}}

{{Poppin'Party}}

== 注释与外部链接 ==
<references/>

[[分类:C/W曲]]
```

## 页顶

`{{标题格式化}}` —— 自动去掉标题里的消歧义前后缀。标题含 `<`、`|` 等需转义字符，或标题首字母需小写时改用 `{{标题替换}}` / `{{小写标题}}`。全专题 114 个条目用了 `标题格式化`（单曲 83、歌曲 17），117 个用了 `标题替换`（演唱会和歌曲各占约一半）。

`{{Cquote|...}}` —— 歌词金句展示块，可选。常见写法是嵌 `{{color|乐队色|{{lj|原文}}}}` 并配 `<br>` 分行、`<big>` 放大。

## 信息框 `{{BangdreamSongGai}}`

**所有参数只认简体**（`名字`、`演唱`、`作词`——写繁体不生效）。歌曲/单曲/专辑共用此模板，歌曲条目不填 `专辑类型`。

| 参数 | 频率 | 说明 |
| --- | --- | --- |
| `名字` | 100% | 建议填写，日文原名，用 `{{lj}}` 包裹 |
| `演唱` | 99% | 建议填写，见下方取值说明 |
| `image` | 93% | 封面文件名，不带 `File:` 前缀 |
| `作曲` `作词` `编曲` | 74% / 74% / 73% | **日文原文**，用 `{{lj}}`。编曲者常带 `(Elements Garden)` |
| `曲名` | 73% | 与 `名字` 相同；填了才显示曲名行 |
| `图片信息` | 70% | 图片说明，如 `游戏内封面/单曲封面` |
| `BPM` | 65% | |
| `音轨1`…`音轨20` | 51% 递减 | 该曲所在碟的其余曲目。**当前曲占哪一轨就跳过哪个编号**（`Time Lapse` 是音轨 1，故只填 `音轨2`/`音轨3`） |
| `收录单曲` / `收录专辑` | 36% / 32% | 链到碟条目，碟名用《》包裹 |
| `image2` + `图片信息2` | 30% | 第二张封面（常见：单曲封面 + 游戏版封面） |
| `译名` | 29% | 中文译名 |
| `别名` | 7% | |
| `平行版本演唱` | 2% | Parallel Ver. 的演唱者 |
| `原唱` | 4% | **翻唱曲专用**，填原唱者 |
| `时长` | 4% | 歌曲条目很少填（碟条目才填），单曲时长写在 `tracklist` 里 |
| `tabs` | 6% | 多封面时用 `{{tabs}}`，与 `image2`… 二选一 |

`演唱` 取值——**直接填乐队名即可自动配色、显示乐队 Logo 与成员列表**：

```
RoseliaOld（远藤祐里香在团时期）  RoseliaOld1（中岛由贵加入、明坂聪美在团时期）
Roselia  Poppin'Party  Afterglow  Pastel*Palettes  Hello, Happy World!
RAISE A SUILEN  Morfonica  MyGO!!!!!  Ave Mujica  Yumemita  millsage  Ikkadumbrock
```

不是整支乐队演唱时**完整填写**，如 `[[户山香澄]]（CV.[[爱美(声优)|爱美]]）`。翻唱专辑填 `Cover`。此时演唱者分类需手工补全。

配色表（不填颜色参数时自动匹配，一般无需手写）：

| 乐队 | 标题颜色 | 左栏颜色 |
| --- | --- | --- |
| 默认（BanG Dream!） | `#FF3B72` | `#FFD0DD` |
| Poppin'Party | `#FF5588` | `#FFDDEE` |
| Roselia | `#4455EE` | `#DDDDFF` |
| Afterglow | `#F3444F` | `#FFDDDD` |
| Pastel*Palettes | `#3DDDAA` | `#DDFFEE` |
| Hello, Happy World! | `#F8D839` | `#FFFFDD` |
| RAISE A SUILEN | `#33CCCC` | `#CCF6F6` |
| Morfonica | `#6DD6FF` | `#CCEEFF` |
| MyGO!!!!! | `#3388BB` | `#D6E7F1` |
| Ave Mujica | `#881144` | `#E7CFD9` |
| 梦限大Mewtype | `#FF7788` | `#D2E7F8` |
| millsage | `#AA22EE` | `#D9B0EE` |
| 一家Dumb Rock! | `#FFAA33` | `#FFD79F` |

## 章节顺序

标准序：`简介` → `歌曲试听` → `歌词` → `[[BanG Dream! 少女乐团派对！]]` → `外部链接与注释`。

语料中最常见的完整序列（101 次）：

```
简介 > 歌曲试听 > 歌词 > [[BanG Dream! 少女乐团派对！]] > 外部链接与注释
```

另有 `简介 > 歌曲 > 歌词 > …` 变体（56 个条目）。这类曲目没有手游收录节，`歌曲` 一节承载的是**完整版音源与 MV 的试听入口**，用分号小标题分列：

```wikitext
== 歌曲 ==
;完整版
{{AppleMusic|id=1719611611|song=1719611612}}
;MV
{{bilibiliVideo|id=BV1Ai4y167MU}}
```

发行日期、收录碟、创作背景等文字信息仍写在导语和 `简介` 里，不要在 `歌曲` 节重复。

**`简介`** —— 一句话点明：哪支乐队、第几张单曲（链到碟条目）、何时发售。随后补充：关联动画/游戏章节、翻唱原曲、创作背景、MV 版本等。翻唱曲需写明原唱与原曲性质（VOCALOID、アニソン 等）。

**`歌曲试听`** —— 用视频模板，一条一行：

```wikitext
{{BilibiliVideo|id=BV19f4y1y7DU|page=1|t=9}}
{{BilibiliVideo|id=14611566|page=1}}
{{music163|id=507114532|size=big|type=1}}
{{AppleMusic|...}}
```

`id` 可填 `BV` 号或 av 号。音频平台用 `{{music163}}`（全专题 310 个条目，其中歌曲 299；注意小写）与 `{{AppleMusic}}`（97 个，几乎全在歌曲条目）。

**`歌词`** —— 结构固定，三层：

1. `{{还原BK}}` —— 仅当歌词取自 CD 小册子时加，可传文件名
2. `翻译：译者名<ref>来源链接</ref>` —— 译者与出处
3. `{{photrans2/button|hidden}}` —— 中文/假名注音切换按钮（`hidden` 表示默认隐藏注音）
4. `{{LyricsKai|...}}` —— 歌词主体

```wikitext
{{LyricsKai|lstyle=color:#1C86EE;|rstyle=color:#1C86EE;
|original=
（日文原文，汉字用 {{photrans2|漢字|かんじ}} 包裹以便悬停显示假名）
|translated=
（中文翻译，空行位置需与原文对应）
}}
```

`lstyle` / `rstyle` 建议用乐队代表色。**空行与分段必须与原文逐行对应**，否则左右两栏会错位——这是本节最容易出错的地方。

无中文翻译时省略 `translated=`，但仍保留 `original=`。歌词未收录时整节略去。

**多主唱曲目**（Ave Mujica、合唱曲）改用 `{{LyricsKai/colors}}`，用 `@N` 在原文里标记段落归属，再用 `charas=` 把编号映射到角色与颜色：

```wikitext
{{LyricsKai/colors
|lstyle=color:#6F0000;
|colors= #BB9854;#799978;#345566;#AB4378;#7899CC
|charas= Doloris(@link:三角初华)；Mortis(@link:若叶睦)；Timoris(@link:八幡海铃)；Amoris(@link:祐天寺若麦)；Oblivionis(@link:丰川祥子)；除Doloris外全员
|groupName= '''合唱'''
|charaBlock= on
|rstyle=color:#000000;
|original=
@1{{photrans2|訪|おとず}}れたの　いま
|translated=
……
}}
```

`colors=` 里的颜色按 `@N` 的编号顺序排列；`groupName=` 是合唱段的标签。

**`[[BanG Dream! 少女乐团派对！]]`** —— 该曲在手游中的收录数据。先写一行上线说明（含服务器与日期），再接 `{{BangdreamSongGai/Game}}`：

| 参数 | 频率 | 说明 |
| --- | --- | --- |
| `EASY` `NORMAL` `HARD` `EXPERT` | 100% | 难度等级，如 `26+` |
| `NEASY` `NNORMAL` `NHARD` `NEXPERT` | 100% | 对应的**物量**（note 数） |
| `长度` | 99% | 游戏内截取时长，如 `2:03` |
| `ID` | 99% | 游戏曲目 ID |
| `解锁条件` | 98% | 如 `乐曲礼物领取` |
| `JP` `TW` `KR` `EN` `CN` | 97%/95%/68%/94%/96% | 各服是否实装，填 `yes`。韩服停更故缺失多 |
| `SPECIAL` `NSPECIAL` | 18% | 额外难度（如 SPECIAL） |

随后写难度点评（`<b>Expert难度</b>` 起头），可用 `{{黑幕}}` 吐槽。谱面演示视频放在本节末尾。

未收录于手游的曲目（剧情曲、专辑曲）**整节省略**。

## 分类

歌曲信息框通常生成专题音乐分类，演唱者与乐队分类需核对展开结果。**需手填**的是曲目性质：

```wikitext
[[分类:C/W曲]]        ← 作为单曲 B 面曲（78 次，最常见）
[[分类:插曲]]         ← 动画/游戏插曲（53 次）
[[分类:片尾曲]]       ← ED（29 次）
[[分类:片头曲]]       ← OP（16 次）
[[分类:主题曲]]       ← （18 次）
[[分类:角色歌]]       ← （6 次）
[[分类:BanG Dream!列表]]
```

这些**必须人工判断**，模板无法代劳。视频失效时补 `[[分类:带有失效视频的条目]]`。

## 页底

按演唱乐队插入导航盒（`{{Poppin'Party}}`、`{{Roselia}}`、`{{RAISE A SUILEN}}`……），位置在正文之后、`== 注释与外部链接 ==` 之前。最后接 `<references/>`、分类。
