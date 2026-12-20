# TVBox 配置源

本仓库维护可导入 TVBox 的影视配置、解析接口和电视直播源。

## 配置文件

- `tvbox.json` 提供完整配置，包含更多影视站点和解析接口。
- `tvbox-lite.json` 提供 TVBox 标准多仓入口。
- `sources.json` 保存机器读取的源数据。`sources.md` 提供可直接查看的源清单。

## 远程地址

- 完整配置：`https://gh-proxy.com/https://raw.githubusercontent.com/GGBoomAI/video-sources/main/tvbox.json`
- 多仓配置：`https://gh-proxy.com/https://raw.githubusercontent.com/GGBoomAI/video-sources/main/tvbox-lite.json`
- 源登记文件：`https://gh-proxy.com/https://raw.githubusercontent.com/GGBoomAI/video-sources/main/sources.json`
- 源清单页面：`https://gh-proxy.com/https://github.com/GGBoomAI/video-sources/blob/main/sources.md`

## 使用方式

支持多仓的客户端导入 `tvbox-lite.json`。

需要单仓配置时，导入 `tvbox.json`。

## 本地包

`local-package/tvbox-local.zip` 是 TVBox 本地多仓包，入口 `api.json` 与 `tvbox-lite.json` 内容一致，提供多仓线路列表。多仓配置不包含 jar 和直播源，各线路的站点、jar 和直播资源由对应远程配置提供，使用时需要联网。

1. 解压 `local-package/tvbox-local.zip` 到电视内部存储根目录，得到 `/sdcard/TVBox/tvlocal/`。
2. TVBox 配置地址填 `clan://localhost/TVBox/tvlocal/api.json`。部分客户端也支持 `file:///storage/emulated/0/TVBox/tvlocal/api.json`。
3. 上传到自己的服务器时，上传解压后的 `tvlocal/` 文件夹，配置地址填 `https://你的域名/tvlocal/api.json`。

## 维护规则

直播源只保留传统 IPTV 和电视台类源，排除虎牙、斗鱼、YY、哔哩哔哩等平台直播、IPv6、海外和已知平台轮播源。

`README.md` 只记录项目说明。源清单统一维护在 `sources.json` 和对应 JSON 配置中。
