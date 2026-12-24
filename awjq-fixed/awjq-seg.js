/* awjq-seg.js — 分片/密钥代抓：服务器按 UA 拦截 AVPlayer，
 * QX 头改写实测不生效，故在响应阶段带 Safari UA 重抓并返回二进制。 */
var UA = "Mozilla/5.0 (iPhone; CPU iPhone OS 18_7 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/26.0 Mobile/15E148 Safari/604.1";
try {
  var url = ($request && $request.url) || "";
  $task.fetch({ url: url, headers: { "User-Agent": UA } }).then(function (resp) {
    try { console.log("[awjq-seg] " + resp.statusCode + " " + (resp.bodyBytes ? resp.bodyBytes.byteLength : 0) + " " + url.slice(0, 80)); } catch (e) {}
    $done({ bodyBytes: resp.bodyBytes });
  }, function (reason) {
    try { console.log("[awjq-seg] fetch 失败 " + reason); } catch (e) {}
    $done({});
  });
} catch (e) { $done({}); }
