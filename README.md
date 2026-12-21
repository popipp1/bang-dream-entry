# bang-dream-entry

面向萌娘百科 BanG Dream! 专题的中文写作技能，涵盖虚构角色、歌曲、唱片和演唱会／活动。各类条目的模板用法、章节安排与来源核对方法见 [SKILL.md](SKILL.md) 和 [参考资料](references/)。

## 安装与使用

将仓库克隆到本机的技能目录，保留文件夹名和内部结构。

```sh
git clone https://github.com/popipp1/bang-dream-entry.git ~/.agents/skills/bang-dream-entry
```

在 Codex 中开启新会话，试着输入「使用 $bang-dream-entry 检查这篇歌曲条目的信息框和章节顺序，列出需要修改的地方」。

## 辅助脚本

使用 Node.js 运行 [scripts](scripts/) 下的脚本。查找范例需要自行准备本地语料，可通过环境变量 BANG_DREAM_CORPUS 指定语料目录。具体命令见 [校验说明](references/validation.md)。

仓库不包含本地语料、账号配置或编辑记录。发布条目前请核对来源并检查预览。

## 在线查询与编辑

离线检索和校验可独立使用。在线查询、预览、红链检查、差异比较和提交编辑需要同级安装 [moegirl-api](https://github.com/popipp1/moegirl-api) 和 Node.js 22 或更高版本。

```sh
git clone https://github.com/popipp1/moegirl-api.git ~/.agents/skills/moegirl-api
cd ~/.agents/skills/moegirl-api
npm ci --ignore-scripts
cd ../bang-dream-entry
node scripts/moegirl.mjs --help
```

按 [登录说明](https://github.com/popipp1/moegirl-api#安装) 配置机器人密码。在线预览会将草稿发送给萌娘百科。写入默认只预检，仅在用户明确授权后提交。
