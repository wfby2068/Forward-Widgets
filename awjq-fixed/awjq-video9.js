/* =========================================================================
 * awjq-video4.js — 全链路代抓（修 Safari 黑屏）
 *
 * 为什么必须重写：QX 的 script-response-body 只在响应阶段拿到控制权，
 * 它能改响应，改不了请求头。Safari / AVPlayer 发出的请求仍带它自己的 UA，
 * 而 yd-coqr-*.bustvg.cn 这类站点对非浏览器 UA 直接 403 → 列表拉不到 → 黑屏。
 * v2/v3 只对 .ts/.key 做了带 UA 的代抓，列表这一环漏了，黑屏就出在这里。
 *
 * 本版做法：目标域名的每个 GET 请求，都由脚本自己带 Safari UA + 同源 Referer
 * 重新请求一次，把结果原样回填给播放器。代抓失败时打印真实状态码。
 * ========================================================================= */

var CONF = {
  UA: "Mozilla/5.0 (iPhone; CPU iPhone OS 18_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/18.0 Mobile/15E148 Safari/604.1",
  REFERER: "",            // 留空 = 自动用该 URL 的同源根作为 Referer
  LOG: true,
  DUMP_LIMIT: 1500,
  DEDUP_TTL: 600,
  ONLY_GET: true,
  HEARTBEAT: true,     // 每命中一次目标域就推一条通知（节流），用来确认脚本到底有没有被调用
  HEARTBEAT_GAP: 12    // 心跳最小间隔（秒）
};

var HOST_RE = /(bustvg\.cn|xafakw\.cn|bnghgs\.cn)/i;
var LIST_RE = /(\.m3u8([?#]|$)|tplaylist|\/m3m\/|\/video\d+\/)/i;
var SEG_RE = /\.(ts|key)([?#]|$)/i;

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

function seenRecently(k) {
  var list = [];
  try { list = JSON.parse(store.read("awjq_video_seen") || "[]") || []; } catch (e) { list = []; }
  var now = Math.floor(Date.now() / 1000), kept = [];
  for (var i = 0; i < list.length; i++) if (list[i] && typeof list[i].t === "number" && now - list[i].t < CONF.DEDUP_TTL) kept.push(list[i]);
  for (var j = 0; j < kept.length; j++) if (kept[j].k === k) { store.write(JSON.stringify(kept), "awjq_video_seen"); return true; }
  kept.push({ k: k, t: now });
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

function beat(kind, msg, phase) {
  if (!CONF.HEARTBEAT) return;
  phase = phase || "start";
  var now = Math.floor(Date.now() / 1000);
  var k = "awjq_video_beat_" + phase;
  var last = parseInt(store.read(k) || "0", 10) || 0;
  if (now - last < CONF.HEARTBEAT_GAP) return;
  store.write(String(now), k);
  try {
    if (typeof $notification !== "undefined" && $notification.post) {
      $notification.post("awjq 命中[" + kind + "]", msg, "", {});
    } else if (typeof $notify !== "undefined") {
      $notify("awjq 命中[" + kind + "]", msg, "", {});
    }
  } catch (e) {}
}

function analyzeText(text) {
  var lines = String(text).split(/\r?\n/);
  var segs = 0, total = 0, hasEnd = false, keyUri = null, variants = 0, hosts = {}, firstSeg = "";
  for (var i = 0; i < lines.length; i++) {
    var l = lines[i].trim();
    if (!l) continue;
    if (/^#EXTINF:/i.test(l)) {
      segs++;
      var d = parseFloat(l.substring(8).split(",")[0]);
      if (!isNaN(d)) total += d;
    } else if (/^#EXT-X-ENDLIST/i.test(l)) hasEnd = true;
    else if (/^#EXT-X-KEY/i.test(l)) { var m = /URI="([^"]+)"/i.exec(l); if (m) keyUri = m[1]; }
    else if (/^#EXT-X-STREAM-INF/i.test(l)) variants++;
    else if (l.charAt(0) !== "#") {
      if (!firstSeg) firstSeg = l;
      lastSeg = l;
      var hm = /^https?:\/\/([^\/?#]+)/i.exec(l);
      if (hm) hosts[hm[1]] = 1;
      if (firstSeg && !/^https?:/i.test(firstSeg)) {
        var sm = /^https?:\/\/([^\/?#]+)/i.exec(url);
        if (sm) hosts[sm[1]] = 1;
      }
    }
  }
  return { segs: segs, total: total, hasEnd: hasEnd, keyUri: keyUri, variants: variants, hosts: Object.keys(hosts), firstSeg: firstSeg, lastSeg: lastSeg };
}

function buildReqHeaders(url) {
  var fwd = {};
  var src = ($request && $request.headers) || {};
  for (var k in src) {
    if (!src.hasOwnProperty(k)) continue;
    if (/^(host|content-length|accept-encoding|connection|user-agent)$/i.test(k)) continue;
    fwd[k] = src[k];
  }
  fwd["User-Agent"] = CONF.UA;
  if (CONF.REFERER) fwd["Referer"] = CONF.REFERER;
  else {
    var om = /^(https?:\/\/[^\/]+)/i.exec(url);
    if (om) fwd["Referer"] = om[1] + "/";
  }
  return fwd;
}

function cleanHeaders(h) {
  var out = {};
  if (h && typeof h === "object") {
    for (var k in h) {
      if (!h.hasOwnProperty(k)) continue;
      if (/^(content-length|content-encoding|transfer-encoding|connection)$/i.test(k)) continue;
      out[k] = h[k];
    }
  }
  return out;
}

/* ---------- 主流程：目标域名全部代抓 ---------- */
try {
  var url = ($request && $request.url) || "";
  if (!url || !HOST_RE.test(url)) {
    $done({});
  } else if (CONF.ONLY_GET && (($request && $request.method) || "GET").toUpperCase() !== "GET") {
    logg("非 GET，放行 " + url.slice(0, 60));
    $done({});
  } else {
    var kind = SEG_RE.test(url) ? (/\.key/i.test(url) ? "密钥" : "分片") : LIST_RE.test(url) ? "列表" : "其它";
    var fwd = buildReqHeaders(url);
    logg("代抓[" + kind + "] " + url.slice(0, 90) + " → UA=Safari Ref=" + (fwd.Referer || "-"));
    beat(kind, "已发起代抓\n" + url.slice(0, 70));

    $task.fetch({ url: url, headers: fwd }).then(function (r) {
      var st = r.statusCode || 0;
      logg("代抓[" + kind + "] 状态=" + st + " 长度=" + (r.bodyBytes ? r.bodyBytes.byteLength : (r.body ? r.body.length : 0)));
      beat(kind, "状态 " + st + " ｜ 长度 " + (r.bodyBytes ? r.bodyBytes.byteLength : (r.body ? r.body.length : 0)) + "\n" + url.slice(0, 70), "status");
      if (st !== 200 && st !== 206) {   // 206 = Partial Content，HLS 分片常态，按失败处理会直接黑屏
        logg("代抓[" + kind + "] 非 200，真实响应被拒：" + st);
        $done({});
        return;
      }
      var h = cleanHeaders(r.headers);
      var rawBody = typeof r.body === "string" ? r.body : "";
      // URL 形态不可靠：内容以 #EXTM3U 开头才按列表处理（新域名列表是无后缀路径）
      if (rawBody && rawBody.replace(/^\uFEFF/, "").trim().indexOf("#EXTM3U") === 0) kind = "列表";

      if (kind === "列表") {
        var text = rawBody;
        var info = analyzeText(text);
        logg("列表 分片=" + info.segs + " 时长=" + Math.round(info.total) + "s ENDLIST=" + info.hasEnd + " KEY=" + (info.keyUri ? "有" : "无"));
        logg("列表前" + CONF.DUMP_LIMIT + "字: " + text.slice(0, CONF.DUMP_LIMIT));
        var preview = info.segs > 0 && !info.hasEnd; // 以 ENDLIST 为准，时长只做展示
        var key = hash(url);
        if (!seenRecently(key)) {
          notify(
            (preview ? "试看列表" : "完整列表") + " 200 ｜ " + info.segs + " 片",
            "时长 " + Math.round(info.total) + " 秒" + (info.keyUri ? " ｜ 加密" : " ｜ 明文"),
            "首片: " + String(info.firstSeg || "-").slice(0, 68) +
              "\n末片: " + String(info.lastSeg || "-").slice(0, 68) +
              "\n" + (info.hasEnd ? "带 ENDLIST" : "无 ENDLIST（试看/直播）") +
              (info.variants ? " ｜ 多码率 " + info.variants : "") +
              "分片域: " + (info.hosts.length ? info.hosts.join(", ") : "同列表域") +
              "\n---列表原文---\n" + String(text).slice(0, 780) +
              (info.keyUri ? "\nKEY: " + String(info.keyUri).slice(0, 60) : "") +
              "\n点开用播放器直接播",
            url
          );
        }
        try { store.write(JSON.stringify({ hosts: info.hosts, t: Math.floor(Date.now() / 1000) }), "awjq_list_hosts"); } catch (e) {}
        h["Content-Type"] = "application/vnd.apple.mpegurl";
        $done({ body: text, headers: h });
      } else {
        if (r.bodyBytes) {
          h["Content-Length"] = String(r.bodyBytes.byteLength);
          $done({ bodyBytes: r.bodyBytes, headers: h });
        } else {
          $done({ body: r.body || "", headers: h });
        }
      }
    }, function (err) {
      logg("代抓[" + kind + "] 失败: " + err);
      $done({});
    });
  }
} catch (e) {
  logg("顶层异常 " + e);
  try { $done({}); } catch (e2) {}
}