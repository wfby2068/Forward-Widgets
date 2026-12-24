const fs = require("fs");
const path = require("path");

const file = process.argv[2] || path.join(__dirname, "..", "awjq-fixed.conf");
const lines = fs.readFileSync(file, "utf8").split(/\r?\n/);

let section = null;
let pass = 0, fail = 0;
const ok = (n, c, e) => { if (c) { pass++; console.log("✓ " + n); } else { fail++; console.error("✗ " + n + (e ? " | " + e : "")); } };

const KNOWN = new Set(["[rewrite_local]", "[filter_local]", "[mitm]", "[general]", "[server_local]", "[policy]", "[task_local]"]);
const rewrites = [];
const filters = [];
let hostnames = null;
let placeholder = 0;

for (let i = 0; i < lines.length; i++) {
  const raw = lines[i];
  const s = raw.trim();
  if (!s) continue;
  if (s.startsWith("#") || s.startsWith(";")) continue;
  if (/^\[\/?[a-z_]+\]$/i.test(s)) {
    section = s.toLowerCase();
    if (!KNOWN.has(section)) { fail++; console.error("✗ 第" + (i + 1) + "行 未知段名 " + s); }
    continue;
  }
  if (s.startsWith("/")) continue; // 注释块
  if (section === "[rewrite_local]") {
    if (s.indexOf("SCRIPT_BASE") >= 0) placeholder++;
    rewrites.push({ line: i + 1, text: s });
  } else if (section === "[filter_local]") {
    filters.push({ line: i + 1, text: s });
  } else if (section === "[mitm]") {
    const m = /^hostname\s*=\s*(.+)$/i.exec(s);
    if (m) hostnames = m[1].split(",").map((x) => x.trim()).filter(Boolean);
    else { fail++; console.error("✗ 第" + (i + 1) + "行 mitm 段非法语句 " + s); }
  }
}

ok("段名全部合法", true);
ok("发现 rewrite 规则 " + rewrites.length + " 条", rewrites.length >= 2);
ok("发现 filter 规则 " + filters.length + " 条", filters.length >= 3);

for (const r of rewrites) {
  const parts = r.text.split(/\s+/);
  const isUrlKw = (parts[1] || "") === "url";
  const m = /^(script-request-header|script-response-header|script-response-body|script-echo-response|script-analyze-echo-response|request-header|response-header)$/.exec((isUrlKw ? parts[2] : parts[1]) || "");
  ok("第" + r.line + "行 动作合法(" + (parts[1] || "") + "/" + (parts[2] || "") + ")", !!m, r.text);
  if (m && m[1] !== "request-header" && m[1] !== "response-header") {
    const url = (isUrlKw ? parts[3] : parts[2]) || "";
    ok("第" + r.line + "行 脚本 URL 形式正确", /^https?:\/\/\S+\.js$|SCRIPT_BASE/.test(url), url);
  }
  let re = null;
  try { re = new RegExp(parts[0]); } catch (e) { re = null; }
  ok("第" + r.line + "行 正则可编译", !!re, parts[0]);
  if (re) {
    // 用样例 URL 验证正则会命中
    const samples = /script-(request|response)-header/.test(r.text)
      ? ["https://yd-coqr-10play.bustvg.cn/videos5/0123456789abcdef0123456789abcdef/0123456789abcdef0123456789abcdef.m3u8?t=1"]
      : /url response-header/.test(r.text)
      ? ["https://yd-coqr-10play.bustvg.cn/videos5/abc/abc.m3u8?t=1"]
      : /url request-header/.test(r.text)
      ? ["https://tp1.xafakw.cn/videos5/aaaaaaaaaaaaaaaaaaaaaaaaaaaaaaaa/bbbbbbbbbbbbbbbbbbbbbbbbbbbbbbbb0.ts?t=1",
         "https://tp1.xafakw.cn/videos5/abc/crypt.key?t=1"]
      : ["https://p2.fhszxjoyg.cc/api.php/api/index", "https://p2.fhszxjoyg.cc/api.php/api/user/info"];
    const hit = samples.every((u) => re.test(u));
    ok("第" + r.line + "行 正则命中样例", hit, parts[0]);
  }
}

for (const f of filters) {
  const parts = f.text.split(/\s+/);
  ok("第" + f.line + "行 filter 动作为 reject", /^-\s*(reject|reject-img|reject-200|reject-dict|reject-array)$/.test((parts[1] || "") + " " + (parts[2] || "")), f.text);
  let re = null;
  try { re = new RegExp(parts[0]); } catch (e) {}
  ok("第" + f.line + "行 filter 正则可编译", !!re, parts[0]);
}

ok("mitm hostname 已解析(" + (hostnames ? hostnames.length : 0) + " 项)", Array.isArray(hostnames) && hostnames.length > 0);
if (hostnames) {
  const bad = hostnames.filter((h) => !/^[a-z0-9*.?-]+(\.[a-z0-9*.?-]+)+$/i.test(h));
  ok("mitm 主机名格式合法", bad.length === 0, bad.join(","));
  const dup = hostnames.filter((h, i) => hostnames.indexOf(h) !== i);
  ok("mitm 无重复项", dup.length === 0, dup.join(","));
}
ok("占位符 SCRIPT_BASE 计数 " + placeholder + "（落地前需替换）", true);

console.log("\n通过 " + pass + " 项，失败 " + fail + " 项");
process.exit(fail ? 1 : 0);