# TVBox 可用源

本仓库保存一个可直接导入 TVBox 的单仓配置：`tvbox.json`。下面的清单记录通过校验的接口源和直播源，原始收集文件保留在 Git 历史中。

- 校验日期：2026-12-19
- TVBox 配置地址：`https://raw.githubusercontent.com/GGBoomAI/video-sources/main/tvbox.json`
- Gitee 仓库作为源清单备份；Gitee Raw 当前返回 HTTP 451，在线配置请使用上面的 GitHub 地址
- 合并结果：161 条点播站点，109 条解析，64 组直播源
- 通过校验的接口：94 个单仓，11 个多仓索引
- `tvbox.json` 保留直连点播接口，并筛选电影、剧集、动漫、综艺等常用分类的爬虫线路；已移除可能导致公开托管拦截的嗅探规则
- 校验范围：配置下载与解析、`type 0/1` 接口请求、`type 3` 依赖可达、直播清单可解析

## 使用

1. 打开 TVBox 的配置设置，填入上面的 GitHub 配置地址。
2. 保存并重新加载配置。
3. 也可以下载 `tvbox.json` 后通过本地文件导入。

## 单仓接口

| 名称 | 站点数 | 地址 |
| --- | ---: | --- |
| HG接口 | 10 | `https://api.hgyx.vip/hgyx.json` |
| L佬线路 | 45 | `https://android.lushunming.qzz.io/json/index.json` |
| dxawi | 48 | `https://dxawi.github.io/0/0.json` |
| 东篱线路 | 93 | `https://raw.githubusercontent.com/chitue/dongliTV/main/api.json` |
| 俊佬接口 | 24 | `http://home.jundie.top:81/top98.json` |
| 分享 | 173 | `https://raw.githubusercontent.com/maoystv/6/main/000.json` |
| 动漫城接口 | 27 | `https://www.yingm.cc/dm/dm.json` |
| 南风接口 | 100 | `https://raw.githubusercontent.com/yoursmile66/TVBox/main/XC.json` |
| 哈基米 | 159 | `https://17264.kstore.space/%E5%93%88%E5%9F%BA%E7%B1%B3.png` |
| 嗷呜线路 | 88 | `https://9763.kstore.vip/aowu.json` |
| 宝盒VIP | 144 | `https://raw.githubusercontent.com/guot55/YGBH/main/vip2.json` |
| 小盒子4K | 53 | `http://xhztv.top/4k.json` |
| 小盒子单仓 | 54 | `http://xhztv.top/xhz/` |
| 摸鱼儿接口 | 101 | `http://xn--ihqu10cn4c.xn--v4q818bf34b.top` |
| 星光影库 | 3 | `https://xkykmovie.com/api/tvbox/config` |
| 王小二放牛娃接口 | 97 | `http://oss4liview.moji.com/thd_file/2026/12/18/278e5070a1a2e0b341eb9c150e4d261b.jpg` |
| 王小二放牛娃新接口 | 97 | `https://9280.kstore.vip/newwex.json` |
| 真心 | 43 | `https://www.252035.xyz/z/FongMi.json` |
| 肥猫接口 | 43 | `https://xn--z7x900a.net/` |
| 苹果CMS资源站 | 21 | `https://pastebin.com/raw/gtbKvnE1` |
| 菜妮丝接口 | 37 | `https://tv.xn--yhqu5zs87a.top` |
| 饭太硬接口 | 49 | `http://www.xn--sss604efuw.net/tv` |
| 香雅情 | 48 | `https://raw.githubusercontent.com/xyq254245/xyqonlinerule/main/XYQTVBox.json` |
| 550.3vcn.work | 106 | `http://550.3vcn.work/wdjyys.json` |
| g.3344550.xyz | 46 | `https://g.3344550.xyz/https://raw.githubusercontent.com/jigedos/1024/master/jsm.json` |
| jihulab.com | 86 | `https://jihulab.com/mengzhu2/ysc/-/raw/main/YSC.json` |
| raw.bgithub.xyz | 43 | `https://raw.bgithub.xyz/hanhan8127/TVBox/main/hanXC.json` |
| ygbhbox.3vfree.club | 85 | `http://ygbhbox.3vfree.club/pg/jsm.json` |
| ztha.top | 48 | `https://ztha.top/TVBox/thdjk.json` |
| cdn.jsdelivr.net / 嗷呜 | 88 | `https://nos.netease.com/vcloud-statistic/nrtc/0e008a61-f366-4145-b820-e04edf8f6ba1.png` |
| 小盒子多仓（备） / 寳盒 | 77 | `https://gh-proxy.com/https://raw.githubusercontent.com/guot55/yg/main/pg/bh.json` |
| 小盒子多仓（备） / 盒子迷 | 29 | `https://xn--i8sz35d1yr.top/%E7%A6%81%E6%AD%A2%E8%B4%A9%E5%8D%96` |
| 小盒子多仓（备） / 饭太硬3 | 49 | `http://www.xn--sss604efuw.art/tv` |
| 小盒子多仓（备） / 饭太硬5 | 49 | `http://fty.888484.xyz/tv` |
| 拾光多仓 / Clun📚在线 | 111 | `https://clun.top/box.json` |
| 拾光多仓 / SVIP📚在线 | 246 | `https://gh-proxy.com/https://raw.githubusercontent.com/xmbjm/svip/refs/heads/main/svip.json` |
| 拾光多仓 / VIP📚在线 | 246 | `https://jiekou.netlify.app/svip.json` |
| 拾光多仓 / 传说📚在线 | 58 | `https://dl.kstore.dev/download/4718/%E6%8E%A5%E5%8F%A3/VIP%E5%AE%89%E5%8D%934%E4%B8%93%E7%BA%BF.png` |
| 拾光多仓 / 小凯📚在线 | 28 | `https://jihulab.com/jyqhkd/kd/-/raw/main/kai.json` |
| 拾光多仓 / 月光📚在线 | 77 | `https://gh-proxy.com/https://raw.githubusercontent.com/guot55/yg/main/max.json` |
| 本地多仓 合集1.json / 🌹奇奇仓库🌹 / 南风 | 100 | `https://gh-proxy.com/raw.githubusercontent.com/yoursmile66/TVBox/refs/heads/main/XC.json` |
| 本地多仓 合集1.json / 🌹奇奇仓库🌹 / 小米 | 49 | `https://gh-proxy.org/raw.githubusercontent.com/ggrrttyyiii/CatVodSpider/refs/heads/main/json/demo.json` |
| 本地多仓 合集1.json / 🌹奇奇仓库🌹 / 少儿频道 | 26 | `https://z.qiqiv.cn/222/` |
| 本地多仓 合集1.json / 🌹奇奇仓库🌹 / 戏曲音乐 | 9 | `https://z.qiqiv.cn/666/` |
| 本地多仓 合集1.json / 🌹奇奇仓库🌹 / 摸鱼儿 | 101 | `http://fish.y456y.com` |
| 本地多仓 合集1.json / 🌹奇奇仓库🌹 / 潇洒 | 111 | `https://9877.kstore.space/sun.json` |
| 本地多仓 多仓.json / 东曦视界 | 89 | `https://box.iqinu.com/` |
| 本地多仓 多仓.json / 刺刺音乐 | 20 | `https://d.kstore.dev/download/4684/hgrc.json` |
| 本地多仓 多仓.json / 南风 | 78 | `https://play.iptv365.org/%E5%8D%97%E9%A3%8E/api.json` |
| 本地多仓 多仓.json / 南风 | 100 | `https://gh-proxy.com/https://raw.githubusercontent.com/yoursmile66/TVBox/main/XC.json` |
| 本地多仓 多仓.json / 天微 | 97 | `https://play.iptv365.org/%E5%A4%A9%E5%BE%AE/api.json` |
| 本地多仓 多仓.json / 少儿专区 | 30 | `https://jihulab.com/ymz1231/xymz/-/raw/main/ymshaoer` |
| 本地多仓 多仓.json / 开心软件 | 126 | `https://play.iptv365.org/%E5%A4%A9%E5%A4%A9%E5%BC%80%E5%BF%83/api.json` |
| 本地多仓 多仓.json / 我的py(可下载本地使用) | 2 | `https://raw.githubusercontent.com/yangxiaoge/tvbox_cust/master/tvbox/PyramidStore/plugin/app/example.json` |
| 本地多仓 多仓.json / 我的云盘-自用 | 1 | `https://cdn.jsdelivr.net/gh/yangxiaoge/tvbox_cust@master/tvbox/alist/cust_littleyang.json` |
| 本地多仓 多仓.json / 未知 | 10 | `https://play.iptv365.org/%E6%88%8F%E6%9B%B2%E9%9F%B3%E4%B9%90/api.json` |
| 本地多仓 多仓.json / 潇洒 | 111 | `https://gh-proxy.com/raw.githubusercontent.com/qist/tvbox/refs/heads/master/xiaosa/api.json` |
| 本地多仓 多仓.json / 白嫖 | 9 | `https://play.iptv365.org/%E7%99%BD%E5%AB%96/api.json` |
| 本地多仓 多仓.json / 短剧仓库 | 35 | `https://play.iptv365.org/%E7%9F%AD%E5%89%A7%E9%A2%91%E9%81%93/api.json` |
| 本地多仓 多仓.json / 科技长青 | 72 | `https://13413.kstore.space/tv/changqing.json` |
| 本地多仓 多仓.json / 老刘备 | 234 | `https://raw.liucn.cc/box/m.json` |
| 本地多仓 多仓.json / 蜗牛科技 | 111 | `https://tv.xn--11x555b.top/svip` |
| 本地多仓 多仓.json / 采集 | 19 | `http://zhangqun1818.serv00.net/zq/api.json` |
| 本地多仓 多仓.json / 雷蒙 | 133 | `https://gh-proxy.com/raw.githubusercontent.com/n3rddd/N3RD/master/JN/lempg.json` |
| 本地多仓 多仓.json / 香雅情 | 55 | `https://play.iptv365.org/%E9%A6%99%E9%9B%85%E6%83%85/api.json` |
| 本地多仓 多多.json / 🌙多多┃小马线路 | 62 | `https://szyyds.cn/tv/x.json` |
| 本地多仓 拾光趣乐屋.json / CandyMu📚拾光仓库 | 64 | `https://gitlab.com/noimank/tvbox/-/raw/main/tvbox1.json` |
| 本地多仓 拾光趣乐屋.json / 心魔📚拾光仓库 | 151 | `https://gh-proxy.com/raw.githubusercontent.com/yw88075/tvbox/main/yw.json` |
| 本地多仓 拾光趣乐屋.json / 网盘📚拾光仓库 | 4 | `https://gitlab.com/dokiss1/tvbox/-/raw/master/doki-Dx.json` |
| 本地多仓 拾光趣乐屋.json / 黄金📚拾光仓库 | 105 | `https://gitlab.com/lzc1021lzc/hjfggzs.hjys/-/raw/main/hjys.free.json` |
| 游魂多仓 / 🎥游魂┃短剧 | 35 | `https://www.iyouhun.com/tv/dj` |
| 游魂多仓 / 🎨游魂┃动漫城 | 27 | `https://www.iyouhun.com/tv/dmc` |
| 游魂多仓 / 👼游魂┃儿童专属 | 30 | `https://www.iyouhun.com/tv/et` |
| 游魂多仓 / 👼游魂┃少儿频道 | 25 | `https://www.iyouhun.com/tv/sepd` |
| 游魂多仓 / 😹游魂┃余生 | 80 | `https://www.iyouhun.com/tv/ys` |
| 游魂多仓 / 🚀游魂┃东篱 | 93 | `https://www.iyouhun.com/tv/dongli` |
| 游魂多仓 / 🚀游魂┃二月红 | 34 | `https://www.iyouhun.com/tv/eyh` |
| 游魂多仓 / 🚀游魂┃南风 | 100 | `https://www.iyouhun.com/tv/nf` |
| 游魂多仓 / 🚀游魂┃哈基米 | 159 | `https://www.iyouhun.com/tv/hjm` |
| 游魂多仓 / 🚀游魂┃嗷呜 | 88 | `https://www.iyouhun.com/tv/aowu` |
| 游魂多仓 / 🚀游魂┃小米 | 49 | `https://www.iyouhun.com/tv/xiaomi` |
| 游魂多仓 / 🚀游魂┃摸鱼 | 101 | `https://www.iyouhun.com/tv/my` |
| 游魂多仓 / 🚀游魂┃牛播一 | 48 | `https://www.iyouhun.com/tv/nb` |
| 游魂多仓 / 🚀游魂┃王二小 | 97 | `https://www.iyouhun.com/tv/wex` |
| 游魂多仓 / 🚀游魂┃王二小(新) | 97 | `https://www.iyouhun.com/tv/newwex` |
| 游魂多仓 / 🚀游魂┃真心 | 43 | `https://www.iyouhun.com/tv/zx` |
| 游魂多仓 / 🚀游魂┃肥猫 | 43 | `https://www.iyouhun.com/tv/fm` |
| 游魂多仓 / 🚀游魂┃菜妮丝 | 37 | `https://www.iyouhun.com/tv/lns` |
| 游魂多仓 / 🚀游魂┃饭太硬 | 49 | `https://www.iyouhun.com/tv/fty` |
| 游魂多仓 / 🚀游魂┃驸马 | 82 | `https://www.iyouhun.com/tv/fuma` |
| 游魂多仓 / 🚀游魂┃高天流云 | 298 | `https://www.iyouhun.com/tv/gtly` |
| 游魂多仓（备） / 🌹游魂备5仓库🌹 / 🚀游魂┃多多线路 | 89 | `https://www.iyouhun.com/tv/duo` |
| 游魂多仓（备） / 🌹游魂备5仓库🌹 / 🚀游魂┃潇洒线路 | 111 | `https://www.iyouhun.com/tv/xs` |
| 游魂多仓（备） / 🌹游魂备5仓库🌹 / 🚀游魂┃香雅情线路 | 48 | `https://www.iyouhun.com/tv/xyq` |

## 多仓索引

| 名称 | 入口数 | 地址 |
| --- | ---: | --- |
| 小盒子多仓 | 18 | `http://xhztv.top/dc/` |
| 小盒子多仓（备） | 12 | `http://xhztv.top/DC.txt` |
| 拾光多仓 | 54 | `http://xmbjm.fh4u.org/dc.txt` |
| 游魂多仓 | 23 | `https://www.iyouhun.com/tv/dc` |
| 游魂多仓（备） | 6 | `https://www.iyouhun.com/tv/yh` |
| cdn.jsdelivr.net | 58 | `https://cdn.jsdelivr.net/gh/yangxiaoge/tvbox_cust@master/tvbox/%E5%A4%9A%E4%BB%93.json` |
| gitlab.com | 44 | `https://gitlab.com/dokiss/tvbox/-/raw/main/%E5%9C%A5%E5%BF%88.json` |
| xmbjm.fh4u.org | 7 | `http://xmbjm.fh4u.org/ck.txt` |
| xmbjm.github.io | 56 | `https://xmbjm.github.io/ck.json` |
| 本地多仓 合集1.json / 🌹奇奇仓库🌹 | 14 | `https://z.qiqiv.cn/123.txt` |
| 游魂多仓（备） / 🌹游魂备5仓库🌹 | 17 | `https://www.iyouhun.com/tv/dcby.json` |

## 直播源

| 名称 | 格式 | 地址 |
| --- | --- | --- |
| live · 550.3vcn.work | txt | `http://550.3vcn.work/jytv.json` |
| BigBigGrandG源，有部分IPv6 | m3u | `https://raw.githubusercontent.com/BigBigGrandG/IPTV-URL/release/Gather.m3u` |
| BurningC4 | m3u | `https://raw.githubusercontent.com/BurningC4/Chinese-IPTV/master/TV-IPV4.m3u` |
| FreeTV | m3u | `https://freetv.us.ci/live.m3u` |
| IPTV IPv4 | m3u | `https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/ipv4/result.m3u` |
| IPTV IPv6 | m3u | `https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/ipv6/result.m3u` |
| IPTV 默认源 | m3u | `https://raw.githubusercontent.com/Guovin/iptv-api/gd/output/result.m3u` |
| JackTV直播{翻} | m3u | `https://php.946985.filegear-sg.me/jackTV.m3u` |
| Kimentanm源，有部分IPv6 | m3u | `https://raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u` |
| M3U 格式直播源（已带台标和EPG） | m3u | `https://live.zbds.top/tv/iptv4.m3u` |
| M3U 格式直播源（已带台标和EPG） 2 | m3u | `https://live.zbds.top/tv/iptv6.m3u` |
| YY轮播 | m3u | `https://sub.ottiptv.cc/yylunbo.m3u` |
| YanG集合源，有部分IPv6 | m3u | `https://raw.githubusercontent.com/YanG-1989/m3u/main/Gather.m3u` |
| YueChan 直播源 | m3u | `https://raw.githubusercontent.com/YueChan/Live/main/IPTV.m3u` |
| myIPTV IPv4 | m3u | `https://raw.githubusercontent.com/suxuang/myIPTV/refs/heads/main/ipv4.m3u` |
| myIPTV IPv6 | m3u | `https://raw.githubusercontent.com/suxuang/myIPTV/refs/heads/main/ipv6.m3u` |
| live · raw.bgithub.xyz | txt | `https://raw.bgithub.xyz/hanhan8127/TVBox/main/live.txt` |
| live.ipv6 | txt | `https://fanmingming.com/txt?url=https://live.fanmingming.com/tv/m3u/ipv6.m3u` |
| Kimentanm · ztha.top | m3u | `https://ztha.top/TVBox/lib/iptv.m3u` |
| MV | txt | `https://ztha.top/TVBox/tv/MV.txt` |
| YY轮播 · ztha.top | m3u | `https://ztha.top/TVBox/lib/yylunbo.m3u` |
| 挺好直播 · ztha.top | txt | `https://ztha.top/TVBox/tv/thtv.txt` |
| 斗鱼一起看 · ztha.top | m3u | `https://ztha.top/TVBox/lib/douyuyqk.m3u` |
| 虎牙一起看 · ztha.top | m3u | `https://ztha.top/TVBox/lib/huyayqk.m3u` |
| 世界各地免费电视频道 | m3u | `https://raw.githubusercontent.com/Free-TV/IPTV/master/playlist.m3u8` |
| EPG直播 | txt | `http://gh-proxy.org/https://raw.githubusercontent.com/Wirili/IPTV/main/live.txt` |
| YanG | m3u | `https://gh-proxy.org/https://raw.githubusercontent.com/YanG-1989/m3u/main/Gather.m3u` |
| suxuang | m3u | `https://gh-proxy.org/https://raw.githubusercontent.com/suxuang/myIPTV/main/ipv4.m3u` |
| 综合直播 · 东篱线路 | txt | `https://ds65.tv1288.xyz` |
| 中国台湾频道 | m3u | `https://epg.pw/test_channels_taiwan.m3u` |
| 中国台湾频道 2 | m3u | `https://iptv-org.github.io/iptv/countries/tw.m3u` |
| 中国大陆频道 | m3u | `https://epg.pw/test_channels.m3u` |
| 中国澳门频道 | m3u | `https://epg.pw/test_channels_macau.m3u` |
| 中国香港频道 | m3u | `https://epg.pw/test_channels_hong_kong.m3u` |
| 💕分享者直播4 | m3u | `https://gh-proxy.org/https://raw.githubusercontent.com/cluntop/cluntop.github.io/main/lib/iptv.m3u` |
| 💖分享者直播 | txt | `https://gh-proxy.org/https://raw.githubusercontent.com/maoystv/6/main/TV/live20220813.txt` |
| 💝分享者央视频 | python | `https://gh-proxy.org/https://raw.githubusercontent.com/cluntop/cluntop.github.io/main/py/yangshipin.py` |
| 💝分享者直播2 | txt | `http://45.192.97.170:5211/801210` |
| 💝分享者直播3 | txt | `https://gh-proxy.com/https://raw.githubusercontent.com/EasyXC/EasyTVbox/main/api/tv.png` |
| Yoursmile | txt | `https://gh-proxy.org/https://raw.githubusercontent.com/yoursmile66/TVBox/main/live.txt` |
| yuan | txt | `http://wangziduoqing.com/yuan/zb.txt` |
| 应该能看 | txt | `https://gh-proxy.org/raw.githubusercontent.com/vinkerq/iptv-api/refs/heads/master/iptv.txt` |
| 经典电视剧 | txt | `https://wp.kayyw.com/f/XOpgIZ/%E7%BB%8F%E5%85%B8%E7%94%B5%E8%A7%86%E5%89%A7.txt` |
| 哔哩哔哩直播源 | m3u | `https://sub.ottiptv.cc/bililive.m3u` |
| 咖啡体育 | 爬虫 | `csp_KafLiveAmns（依赖 JAR）` |
| live · 小盒子单仓 | txt | `http://xhztv.top/xhz/live.txt` |
| 斗鱼一起看 | m3u | `https://sub.ottiptv.cc/douyuyqk.m3u` |
| 新加坡频道 | m3u | `https://epg.pw/test_channels_singapore.m3u` |
| 挺好直播 · 挺好.json | txt | `http://ztha.top/TVBox/tv/thtv.txt` |
| 卡卡西线路 | txt | `https://gh-proxy.com/https://raw.githubusercontent.com/kakaxi-1/IPTV/main/ipv4.txt` |
| 海外TV直播{翻} | m3u | `https://iptv-org.github.io/iptv/index.m3u` |
| 游魂直播源 | txt | `https://www.iyouhun.com/tv/zb` |
| Kimentanm · 王小二放牛娃接口 | m3u | `https://down.nigx.cn/raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u` |
| 综合直播 · 王小二放牛娃接口 | m3u | `http://193.123.86.190:14888/TV/iptv.php` |
| 直播电视IPV4 | txt | `https://live.zbds.top/tv/iptv4.txt` |
| Gather「果」 | 爬虫 | `https://down.nigx.cn/raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u` |
| 自动扫描直播源 IPTV6 | txt | `https://live.zbds.top/tv/iptv6.txt` |
| 范明明直播源 | m3u | `https://raw.githubusercontent.com/fanmingming/live/main/tv/m3u/ipv6.m3u` |
| 范明明直播源国内镜像加速地址 | m3u | `https://live.fanmingming.cn/tv/m3u/ipv6.m3u` |
| 茶客源 | m3u | `https://raw.githubusercontent.com/vamoschuck/TV/main/M3U` |
| 虎牙一起看 | m3u | `https://sub.ottiptv.cc/huyayqk.m3u` |
| Kimentanm · 饭太硬接口 | m3u | `https://ghproxy.net/https://raw.githubusercontent.com/Kimentanm/aptv/master/m3u/iptv.m3u` |
| Supprise | txt | `http://gh-proxy.org/raw.githubusercontent.com/Supprise0901/TVBox_live/main/live.txt` |
| 马来西亚频道 | m3u | `https://epg.pw/test_channels_malaysia.m3u` |

## 校验说明

- 配置文件必须能下载，并能解析出 TVBox 的 `sites`、`urls`、`storeHouse` 或 `lives` 结构。
- `type 0/1` 站点请求接口后，返回内容必须包含有效 XML 或 JSON 列表。
- `type 3` 站点校验对应的 JAR、JS 或 Python 依赖可下载，不执行第三方脚本，因此不能保证每个片源可播。
- 直播源校验清单能下载且包含有效频道地址，不逐个验证所有频道的实时播放。
- 未通过校验的地址没有写入本文件，也没有写入 `tvbox.json`。

## 来源与说明

- 本地收集：桌面 `blog-main` 与当前仓库 `store/` 快照。
- 在线整理：[youhunwl/TVAPP](https://github.com/youhunwl/TVAPP) 的点播接口和直播源列表。
- 参考格式：[q215613905/TVBoxOS](https://github.com/q215613905/TVBoxOS)。
- 所有接口和播放资源来自第三方，仅用于个人学习和技术测试。
