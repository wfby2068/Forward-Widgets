# awjq 修正版交付包

基于 `89996462/Quantumult-X` 仓库的 `ghs/awjq.conf`、`ghs/awjq.js`、`ghs/awjqad.js` 三份文件重构。
原版逻辑保留，只修在真实链路上会被卡住的位置。

## 文件清单

| 文件 | 作用 | 平台 |
|---|---|---|
| `awjq-fixed.conf` | 合并修正版覆写配置（rewrite + filter + mitm） | Quantumult X |
| `awjq-video.js` | m3u8 直链嗅探（替代 `awjq.js`） | QX / Surge / Loon |
| `awjqad-v3.js` | 去广告 + 重签内核（替代 `awjqad.js`） | QX / Surge / Loon |
| `tests/test_ad.js` | 内核单元测试，20 项断言 | Node ≥ 16 |
| `tests/test_video.js` | 嗅探脚本测试，16 项断言 | Node ≥ 16 |
| `tests/check_conf.js` | 配置静态校验，21 项断言 | Node ≥ 16 |

## 相对原版的改动

### 配置层
1. `[filter-local]` → `[filter_local]`。段名带横线时 QX 整段丢弃，三条 `reject` 等于没写。
2. `[mitm]` 把 `awjq.conf` 的 8 个域与 `awjq.js` 注释里的 11 个域**两批合并**，共 19 项。原版两处清单打架，视频域落在没列进去的那批就永远抓不到。
3. m3u8 正则由 `^https:\/\/[^\/]*\..*\.cn\/\w+\/[a-z0-9]{32}\/[a-z0-9]{32}\.m3u8` 改为 `^https?:\/\/.+\/[^\/]+\.m3u8([?#].*)?$`：
   - 放开 `.cn` 限定，`.com/.cc/.net` 全收
   - 放开「两段 32 位 hex」的路径硬编码，任意路径都能命中
   - `[?#]` 兼容带 query 与带 `#frag` 两种写法

### 嗅探脚本 `awjq-video.js`
1. 去混淆（原作者用 `\x68\x74\x74\x70` 转义藏了换域逻辑），换成可读常量 `CONF.CDN_HOST`，CloudFront 挂了改一行即可。
2. 请求头匹配改为大小写无关。原版 `headers.hasOwnProperty('X-Playback-Session-Id')` 对 `x-playback-session-id` 直接漏判。
3. `CONF.REQUIRE_PSID` 开关：默认 `false`（有 referer 也触发），置 `true` 回到原版「必须带 PSID」的严格模式。
4. 通知去重：同一 m3u8 路径 600 秒内只弹一次，靠 `$prefs`（QX）/ `$persistentStore`（Surge/Loon）落盘，防列表页刷屏。
5. 通知正文同时给出换域链与原链，原版只给换域链，CloudFront 换错时无从回退。
6. 删掉原来那句没有实际作用的 `$done({response:{headers}})`，改为各分支 `$done({})` 并全程 try/catch。

### 去广告脚本 `awjqad-v3.js`
1. **修了一个会直接导致验签失败的真实 bug**：原版先 `calcSign()` 再 `errcode = 0`，签名覆盖的是旧 errcode（比如 500），回给服务端的却是 0，服务端按 0 重算必然对不上。本版固定为「先归零，再签名」。
2. 响应形态从「只认加密包装」扩到三种：加密包装 `{data:"<base64>"}`、`data` 为明文对象、整包明文。原版遇到后两种直接放行，广告照常显示。
3. 密文解析兼容 hex 与 base64。原版只走 CryptoJS 字符串解析，hex 密文会解出乱码。
4. `config.show_app` 归零：原版 `k === "config"` 分支永远进不去（`config` 不在 `AD_KEY_RE` 里），开屏推荐开关一直留着。本版加了 `config` 专用分支，只清 `buoy/person_ads/post_detail_ads/nav_prepend/show_app`，其它播放器参数原样保留。
5. 广告识别扩容：`ad_slot_name` 加 `开屏|插屏|激励|信息流|悬浮`，`title` 加 `约炮|同城|棋牌|博彩|下注|包网|担保`，键名加 `app_open_ads|insert_ads|search_ads|core_ads|splash_ads|share_ads|reward_ads|interstitial_ads|adsense|wx_ads|tt_ads`。
6. 递归加 `maxDepth: 40` 保护，超深 JSON 走不到爆栈。
7. 改包后摘掉 `content-length / content-encoding / transfer-encoding`，避免长度不符被 CDN 或客户端拒收。
8. 顶层 try/catch + 全分支 `$done({})`：任何异常都放行原始 body，绝不把响应体弄成空的。
9. `CONF.log` 开关，排查时置 `true`，QX 日志面板可见 `[awjqad] 改写完成 mode=enc 删项=N 清键=M`。

## 落地步骤

### 方式一（推荐）：远程重写资源，不动主配置

在 QX「重写 → 引用」里添加直链
`https://raw.githubusercontent.com/wfby2068/Forward-Widgets/main/awjq-fixed/awjq-fixed-rewrite.conf`
（tag 填 `awjq-fixed`，启用打开）。这是与 `awjq-fixed.conf` 等价的
`rewrite_remote` 格式，filter 的三条 reject 已转成 rewrite reject，
以后仓库更新 QX 会自动拉新版。添加后删掉旧的本地资源（如 xxoo），
并确认 MitM 开关与证书信任已开。

### 方式二：整份贴进主配置

1. 脚本已托管在本仓库，`awjq-fixed.conf` 里两行已是直链，无需再替换：
   - `https://raw.githubusercontent.com/wfby2068/Forward-Widgets/main/awjq-fixed/awjqad-v3.js`
   - `https://raw.githubusercontent.com/wfby2068/Forward-Widgets/main/awjq-fixed/awjq-video.js`
2. QX → 配置 → 当前配置 → 编辑，把整份 `awjq-fixed.conf` 贴进去，保存并重新加载。
3. QX 设置 → MitM → 生成证书 → 安装 → iOS 设置里信任 → 打开 HTTPS 解密。
4. 关掉其它 rewrite 脚本（多脚本抢同一个 URL 时后加载的会盖掉前面的 `/api.php/api/`）。

## 验收

```bash
node tests/test_ad.js      # 期望：通过 20 项
node tests/test_video.js   # 期望：通过 16 项
node tests/check_conf.js   # 期望：通过 21 项
```

真机验收三条：
1. 列表页滑动无贴片广告，`api.php/api/` 响应里 `ads`/`banner`/`notice` 变 `null`/`[]`/`{}`。
2. 播放时通知弹出，点开后系统播放器能出画面（说明换域链有效）。
3. 同一条视频反复进退出，通知只弹一次（说明去重生效）。

## 回滚

原版三份文件原样保留在交付目录上一级的 `awjq.conf`、`awjq.js`、`awjqad.js`，把配置里两行脚本 URL 换回 raw 原链即可回到原状态。

## 已知边界

- CloudFront 分发域 `d39jna88gmha0l.cloudfront.net` 是原作者申请的，会随作者的额度或策略变化失效。失效表现是通知能弹、点开黑屏。此时把 `CONF.CDN_HOST` 换成新的直链域名。
- 作者的注释写「部分无解」。加密响应能解，纯图片流分片（非 m3u8）不在本链路处理范围内。
- `/api/eventTracking/` 的 `reject` 是全局生效的，同域下其它业务的埋点也会被一起拦掉，这是原版设计，本版保留。