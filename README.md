# TVBox 配置源

本仓库维护可导入 TVBox 的影视配置、解析接口和电视直播源。

## 配置文件

- `tvbox-common.json` 提供精简配置，适合日常使用。
- `tvbox.json` 提供完整配置，包含更多影视站点和解析接口。
- `tvbox-lite.json` 提供 TVBox 标准多仓入口。
- `sources.json` 保存机器读取的源数据。`sources.md` 提供可直接查看的源清单。

## 远程地址

- 精简配置：`https://raw.githubusercontent.com/GGBoomAI/video-sources/main/tvbox-common.json`
- 完整配置：`https://raw.githubusercontent.com/GGBoomAI/video-sources/main/tvbox.json`
- 多仓配置：`https://raw.githubusercontent.com/GGBoomAI/video-sources/main/tvbox-lite.json`
- 源登记文件：`https://raw.githubusercontent.com/GGBoomAI/video-sources/main/sources.json`
- 源清单页面：`https://github.com/GGBoomAI/video-sources/blob/main/sources.md`

## 使用方式

支持多仓的客户端导入 `tvbox-lite.json`。

需要单仓配置时，导入 `tvbox-common.json` 或 `tvbox.json`。

## 维护规则

直播源会移除斗鱼、虎牙、YY、哔哩哔哩等平台内容，以及 IPv6、海外和无法使用的地址。源地址变更后，先更新配置，再运行 `node scripts/verify.mjs` 检查下载、解析和直播流可达性。

`README.md` 只记录项目说明。源清单统一维护在 `sources.json` 和对应 JSON 配置中。
