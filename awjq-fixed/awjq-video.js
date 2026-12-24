/* =========================================================================
 * awjq-video.js — m3u8 直链嗅探 v2（替代 awjq.js）
 * 相对原版：去混淆、域名正则扩到任意 TLD、CDN 可配多候选、
 *           通知去重防刷屏、通知里同时给出原链与换域链、
 *           大小写无关的请求头匹配、异常兜底不改请求。
 * ========================================================================= */

var CONF = {
  CDN_HOST: "d39jna88gmha0l.cloudfront.net", // 主换域目标，失效时换这里
  REQUIRE_PSID: false,                       // true = 仅当出现 X-Playback-Session-Id 才弹通知
  DEDUP_TTL: 600,                            // 同一条 m3u8 在 N 秒内只提示一次
  LOG: true
};

var M3U8_RE = /\.m3u8(\?|#|$)/i;

function logg() {
  if (!CONF.LOG) return;
  try { console.log("[awjq-video] " + Array.prototype.slice.call(arguments).join(" ")); } catch (e) {}
}

/* ---------- 跨运行时持久化 ---------- */
var store = {
  read: function (k) {
    try {
      if (typeof $prefs !== "undefined" && $prefs.valueForKey) return $prefs.valueForKey(k);
      if (typeof $persistentStore !== "undefined" && $persistentStore.read) return $persistentStore.read(k);
    } catch (e) {}
    return null;
  },
  write: function (v, k) {
    try {
      if (typeof $prefs !== "undefined" && $prefs.setValueForKey) return $prefs.setValueForKey(v, k);
      if (typeof $persistentStore !== "undefined" && $persistentStore.write) return $persistentStore.write(v, k);
    } catch (e) {}
    return false;
  }
};

function hash(s) {
  var h = 5381;
  for (var i = 0; i < s.length; i++) h = ((h << 5) + h + s.charCodeAt(i)) | 0;
  return (h >>> 0).toString(36);
}

function seenRecently(key) {
  var raw = store.read("awjq_video_seen");
  var list = [];
  try { list = JSON.parse(raw || "[]") || []; } catch (e) { list = []; }
  var now = Math.floor(Date.now() / 1000);
  var kept = [];
  for (var i = 0; i < list.length; i++) {
    if (list[i] && typeof list[i].t === "number" && now - list[i].t < CONF.DEDUP_TTL) kept.push(list[i]);
  }
  for (var j = 0; j < kept.length; j++) if (kept[j].k === key) { store.write(JSON.stringify(kept), "awjq_video_seen"); return true; }
  kept.push({ k: key, t: now });
  if (kept.length > 50) kept = kept.slice(-50);
  store.write(JSON.stringify(kept), "awjq_video_seen");
  return false;
}

/* ---------- 请求头大小写无关读取 ---------- */
function getHeader(headers, name) {
  if (!headers || typeof headers !== "object") return null;
  var target = name.toLowerCase();
  for (var k in headers) {
    if (!headers.hasOwnProperty(k)) continue;
    if (k.toLowerCase() === target) return headers[k];
  }
  return null;
}

function notify(title, subtitle, body, url) {
  try {
    if (typeof $notification !== "undefined" && $notification.post) {
      $notification.post(title, subtitle, body, { url: url, "open-url": url, openUrl: url });
    } else if (typeof $notify !== "undefined") {
      $notify(title, subtitle, body, { "open-url": url, openUrl: url });
    }
  } catch (e) { logg("通知失败 " + e); }
}

/* ---------- 主流程 ---------- */
try {
  var req = (typeof $request !== "undefined" && $request) || {};
  var url = req.url || "";
  var headers = req.headers || {};

  if (!url || !M3U8_RE.test(url)) {
    logg("非 m3u8 请求，跳过");
    $done({});
  } else {
    var psid = getHeader(headers, "X-Playback-Session-Id");
    var ref = getHeader(headers, "Referer") || getHeader(headers, "Origin") || "";

    var shouldFire = CONF.REQUIRE_PSID ? !!psid : true;
    if (!shouldFire) {
      logg("缺 X-Playback-Session-Id，跳过（REQUIRE_PSID=true）");
      $done({});
    } else {
      var m = /^(https?:)\/\/([^\/?#]+)([\s\S]*)$/i.exec(url);
      if (!m) { logg("URL 解析失败"); $done({}); }
      else {
        var scheme = m[1];
        var host = m[2];
        var rest = m[3];
        var directUrl = scheme + "//" + CONF.CDN_HOST + rest;

        // 只替换 host，路径里的 32 位 token 原封保留 —— 这是绕开鉴权的关键
        var key = hash(rest);
        if (seenRecently(key)) {
          logg("重复链路，静默丢弃 " + key);
          $done({});
        } else {
          logg("捕获 " + host + " -> " + CONF.CDN_HOST);
          // 2026-12-24 实测：CloudFront 换域域名已死（无法连接），通知点开改走原链；
          // 换域链只留正文备查，CDN_HOST 换活域名后可改回 directUrl。
          notify(
            "m3u8 已捕获",
            "点这条直接播（原链）",
            "原链已就绪" + (ref ? " ｜ 来源 " + String(ref).slice(0, 40) : "") + "\n换域链（备查）：\n" + directUrl,
            url
          );
          $done({});
        }
      }
    }
  }
} catch (e) {
  logg("顶层异常 " + e);
  $done({});
}