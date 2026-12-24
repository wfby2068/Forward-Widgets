const fs = require("fs");
const path = require("path");

const SRC = fs.readFileSync(path.join(__dirname, "..", "awjq-video.js"), "utf8");

function makeEnv(mem) {
  const notes = [];
  const env = {
    notes,
    $notification: { post: (t, s, b, o) => notes.push({ t, s, b, o }) },
    $prefs: {
      valueForKey: (k) => (k in mem ? mem[k] : null),
      setValueForKey: (v, k) => { mem[k] = v; return true; }
    }
  };
  return env;
}

function run(req, env, overrides) {
  let code = SRC;
  if (overrides) {
    for (const [k, v] of Object.entries(overrides)) {
      const re = new RegExp("(" + k + ":\\s*)([^,\\n]+)");
      code = code.replace(re, (m, p1) => p1 + v);
    }
  }
  let done = null;
  const fn = new Function("$request", "$notification", "$prefs", "$done", "console", code);
  fn(req, env.$notification, env.$prefs, (o) => { done = o; }, { log: () => {} });
  return done;
}

let pass = 0, fail = 0;
function ok(name, cond, extra) {
  if (cond) { pass++; console.log("✓ " + name); }
  else { fail++; console.error("✗ " + name + (extra ? "\n   " + extra : "")); }
}

/* 用例1：基础换域 */
const mem1 = {};
const e1 = makeEnv(mem1);
const u1 = "https://p2.fhszxjoyg.cc/v1/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.m3u8?t=1699999999&k=abc";
run({ url: u1, headers: { "X-Playback-Session-Id": "sess-1", Referer: "https://app.example" } }, e1);
ok("用例1 弹了通知", e1.notes.length === 1, "条数=" + e1.notes.length);
const n1 = e1.notes[0] || {};
ok("用例1 通知点开走原链", !/cloudfront\.net/.test(n1.o && n1.o.url) && /\.m3u8/.test(n1.o && n1.o.url), "url=" + (n1.o && n1.o.url));
ok("用例1 路径与 query 完整保留", n1.o && n1.o.url.endsWith("/v1/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.m3u8?t=1699999999&k=abc"));
ok("用例1 通知正文带原链", /原链/.test(n1.b || ""));
ok("用例1 通知正文带来源", /来源/.test(n1.b || ""));

/* 用例2：去重 —— 同一链路第二次应静默 */
const e2 = makeEnv(mem1);
run({ url: u1, headers: { "X-Playback-Session-Id": "sess-2" } }, e2);
ok("用例2 重复链路静默", e2.notes.length === 0, "条数=" + e2.notes.length);

/* 用例3：过期后重新提示 */
const e3 = makeEnv(mem1);
const memKey = "awjq_video_seen";
const list = JSON.parse(mem1[memKey]);
list.forEach((x) => { x.t = 0; });
mem1[memKey] = JSON.stringify(list);
run({ url: u1, headers: {} }, e3);
ok("用例3 去重窗口过期后可再提示", e3.notes.length === 1);

/* 用例4：非 m3u8 不触发 */
const e4 = makeEnv({});
run({ url: "https://p2.fhszxjoyg.cc/api.php/api/index", headers: {} }, e4);
ok("用例4 非 m3u8 静默", e4.notes.length === 0);

/* 用例5：.com / .cc 域名（原版 .cn 正则漏掉的） */
for (const u of [
  "https://cdn.example.com/v1/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb.m3u8",
  "https://vod.example.cc/x/y/cccccccccccccccccccccccccccccccc.m3u8",
  "https://a.b.example.net/p/q/dddddddddddddddddddddddddddddddd.m3u8#frag"
]) {
  const em = makeEnv({});
  run({ url: u, headers: {} }, em);
  ok("用例5 触发 " + u.split("/")[2], em.notes.length === 1);
}

/* 用例6：REQUIRE_PSID=true 且缺头 → 静默 */
const e6 = makeEnv({});
run({ url: u1, headers: {} }, e6, { REQUIRE_PSID: "true" });
ok("用例6 强制 PSID 时缺头静默", e6.notes.length === 0);
const e6b = makeEnv({});
run({ url: u1, headers: { "x-playback-session-id": "S" } }, e6b, { REQUIRE_PSID: "true" });
ok("用例6 小写头也能命中", e6b.notes.length === 1);

/* 用例7：脏输入不抛错 */
const e7 = makeEnv({});
let threw = null;
try { run({}, e7); } catch (e) { threw = e; }
ok("用例7 空请求不抛错", !threw && e7.notes.length === 0, threw && threw.message);
const e8 = makeEnv({});
run({ url: "http:///no-host.m3u8", headers: {} }, e8);
ok("用例8 畸形 URL 不抛错", true);

/* 用例9：持久层缺失也不崩 */
const mem9 = {};
const notes9 = [];
let threw9 = null;
try {
  const fn = new Function("$request", "$notification", "$done", "console", SRC);
  fn({ url: u1, headers: {} }, { post: (t, s, b, o) => notes9.push(o) }, () => {}, { log: () => {} });
} catch (e) { threw9 = e; }
ok("用例9 无 $prefs 时仍能通知", !threw9 && notes9.length === 1, threw9 && threw9.message);

console.log("\n通过 " + pass + " 项，失败 " + fail + " 项");
process.exit(fail ? 1 : 0);