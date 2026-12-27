# 叙境工作台

原创交互叙事场景原型。[在线体验](https://shier1232.github.io/narrative-theme-studio-demo/)

## 使用

1. 切换潮汐档案、沙海来信和轨道回声，点击「游玩预览」体验对白跳转。
2. 在局部调整中输入「把侧栏放到左侧」「把对话字号改为 20」「把生命改为 72」等指令。可逐步撤销。
3. 点击「编辑设定」修改 JSON，或粘贴仓库中的 sample-ocean.json、sample-desert.json、sample-orbit.json 内容。场景选项的 next 使用从 0 开始的序号。

## 本地运行与验证

直接打开 index.html，无需安装依赖。使用 Node.js 运行 `node --test engine.test.js` 检查主题、设定校验和局部编辑。

## 范围

插画和示例均为原创，设定在浏览器本地处理。当前版本使用有限的中文指令解析，尚未接入语言模型。完整的生成能力与参考作品标准需要另行确认。
