/* =========================================================================
 * awjq-video3.js — HLS 列表 / 分片 / 密钥 全链路处理
 * 相对 v2 的变化：
 *   1) 列表改用 response-body 阶段处理：能读到 m3u8 文本，判断这是完整列表还是试看
 *   2) 列表 Content-Type 强制改成 application/vnd.apple.mpegurl（原站是 text/plain）
 *   3) 通知里直接给出：分片数 / 总时长 / 是否带 ENDLIST / 是否加密
 *   4) 列表文本前 DUMP_LIMIT 字打到日志，方便判断预览截断点
 *   5) .ts / .key 代抓保留 Safari UA（原站按 UA 拦截，AVPlayer UA 会 403）
 * ========================================================================= */

var CONF = {
  DEDUP_TTL: 600,
  LOG: true,
  DUMP_LIMIT: 1200,
  UA: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1"
};

var SEG_RE = /\.(ts|key)([?#]|$)/i;
var LIST_RE = /(\.m3u8([?#]|$)|\/m3m\/)/i;

function logg() {
  if (!CONF.LOG) return;
  try { console.log("[awjq-video] " + Array.prototype.slice.call(arguments).join(" ")); } catch (e) {}
}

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
  var list = [];
  try { list = JSON.parse(store.read("awjq_video_seen") || "[]") || []; } catch (e) { list = []; }
  var now = Math.floor(Date.now() / 1000), kept = [];
  for (var i = 0; i < list.length; i++) if (list[i] && typeof list[i].t === "number" && now - list[i].t < CONF.DEDUP_TTL) kept.push(list[i]);
  for (var j = 0; j < kept.length; j++) if (kept[j].k === key) { store.write(JSON.stringify(kept), "awjq_video_seen"); return true; }
  kept.push({ k: key, t: now });
  if (kept.length > 50) kept = kept.slice(-50);
  store.write(JSON.stringify(kept), "awjq_video_seen");
  return false;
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

function uaOnly(headers) {
  var out = {};
  if (headers && typeof headers === "object") {
    for (var k in headers) { if (headers.hasOwnProperty(k) && k.toLowerCase() !== "user-agent") out[k] = headers[k]; }
  }
  out["User-Agent"] = CONF.UA;
  return out;
}

/* ---------- 列表解析 ---------- */
function analyzeText(text) {
  var lines = String(text).split(/\r?\n/);
  var segs = 0, total = 0, hasEnd = false, keyUri = null, mapUri = null, disc = 0, variants = 0;
  for (var i = 0; i < lines.length; i++) {
    var l = lines[i].trim();
    if (!l) continue;
    if (/^#EXTINF:/i.test(l)) {
      segs++;
      var d = parseFloat(l.substring(8).split(",")[0]);
      if (!isNaN(d)) total += d;
    } else if (/^#EXT-X-ENDLIST/i.test(l)) hasEnd = true;
    else if (/^#EXT-X-KEY/i.test(l)) { var m1 = /URI="([^"]+)"/i.exec(l); if (m1) keyUri = m1[1]; }
    else if (/^#EXT-X-MAP/i.test(l)) { var m2 = /URI="([^"]+)"/i.exec(l); if (m2) mapUri = m2[1]; }
    else if (/^#EXT-X-DISCONTINUITY$/i.test(l)) disc++;
    else if (/^#EXT-X-STREAM-INF/i.test(l)) variants++;
  }
  return { segs: segs, total: total, hasEnd: hasEnd, keyUri: keyUri, mapUri: mapUri, disc: disc, variants: variants, lines: lines.length };
}

/* ---------- 主流程 ---------- */
try {
  var req = (typeof $request !== "undefined" && $request) || {};
  var url = req.url || "";
  var resp = (typeof $response !== "undefined" && $response) || null;

  /* 分支 1：分片 / 密钥 —— 带 Safari UA 代抓 */
  if (SEG_RE.test(url)) {
    var kind = /\.key/i.test(url) ? "key" : "ts";
    $task.fetch({ url: url, headers: { "User-Agent": CONF.UA } }).then(function (r) {
      logg(kind + " 代抓 状态=" + r.statusCode + " 长度=" + (r.bodyBytes ? r.bodyBytes.byteLength : 0));
      if (r.statusCode !== 200) { $done({}); return; }
      var h = {}, rh = r.headers || {};
      for (var k in rh) {
        if (!rh.hasOwnProperty(k)) continue;
        if (/^(content-length|content-encoding|transfer-encoding)$/i.test(k)) continue;
        h[k] = rh[k];
      }
      if (r.bodyBytes) h["Content-Length"] = String(r.bodyBytes.byteLength);
      $done({ bodyBytes: r.bodyBytes, headers: h });
    }, function (err) {
      logg(kind + " 代抓失败: " + err);
      $done({});
    });
  }
  /* 分支 2：m3u8 / m3m 列表 */
  else if (LIST_RE.test(url)) {
    var text = resp && typeof resp.body === "string" ? resp.body : "";
    var info = analyzeText(text);
    logg("列表 " + url.split("?")[0].slice(-60) + " 分片=" + info.segs + " 时长=" + Math.round(info.total) + "s ENDLIST=" + info.hasEnd + " KEY=" + (info.keyUri ? "有" : "无"));
    logg("列表前" + CONF.DUMP_LIMIT + "字: " + String(text).slice(0, CONF.DUMP_LIMIT));

    var preview = info.segs > 0 && (!info.hasEnd || info.total < 60);
    var key = hash(url);
    if (!seenRecently(key)) {
      notify(
        preview ? "疑似试看列表" : "完整列表已捕获",
        "分片 " + info.segs + " 个 ｜ 时长 " + Math.round(info.total) + " 秒",
        (info.hasEnd ? "带 ENDLIST（完整）" : "无 ENDLIST（可能是试看/直播）") +
          " ｜ " + (info.keyUri ? "加密" : "未加密") +
          (info.variants ? " ｜ 多码率 " + info.variants : "") +
          "\n点开用播放器直接播",
        url
      );
    }
    var h2 = {}, rh2 = (resp && resp.headers) || {};
    for (var k2 in rh2) {
      if (!rh2.hasOwnProperty(k2)) continue;
      if (/^content-type$/i.test(k2) || /^content-length$/i.test(k2)) continue;
      h2[k2] = rh2[k2];
    }
    h2["Content-Type"] = "application/vnd.apple.mpegurl";
    $done({ body: text, headers: h2 });
  }
  /* 分支 3：其它请求，只补 UA */
  else {
    if (resp) $done({});
    else $done({ headers: uaOnly((req && req.headers) || {}) });
  }
} catch (e) {
  logg("顶层异常 " + e);
  try { $done({}); } catch (e2) {}
}