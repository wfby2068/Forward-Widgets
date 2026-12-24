const crypto = require("crypto");
const fs = require("fs");
const assert = require("assert");

const CODE = fs.readFileSync(__dirname + "/../awjqad-v3.js", "utf8");
const AES_KEY = "6435a8c95c5ab9c0";
const AES_IV = "3c451ea1fbd72f04";
const SALT = "e62c8d1db825a4f83861c3e74e9277f2";

function aesEnc(plain) {
  const c = crypto.createCipheriv("aes-128-cbc", Buffer.from(AES_KEY), Buffer.from(AES_IV));
  return Buffer.concat([c.update(plain, "utf8"), c.final()]).toString("base64");
}
function aesDec(b64) {
  const d = crypto.createDecipheriv("aes-128-cbc", Buffer.from(AES_KEY), Buffer.from(AES_IV));
  return Buffer.concat([d.update(Buffer.from(b64, "base64")), d.final()]).toString("utf8");
}
function nodeSign(w) {
  const keys = Object.keys(w).sort();
  const parts = [];
  for (const k of keys) {
    if (k === "sign") continue;
    const v = w[k];
    if (v === undefined || v === null) continue;
    let s = String(v);
    if (k === "data") s = s.replace(/ /g, "+");
    parts.push(k + "=" + s);
  }
  const raw = parts.join("&") + SALT;
  const sha = crypto.createHash("sha256").update(raw, "utf8").digest("hex");
  return crypto.createHash("md5").update(sha, "utf8").digest("hex");
}

// 运行一次脚本，返回 $done 收到的对象
function run(body, headers) {
  let result = null;
  const fn = new Function("$response", "$done", "console", CODE);
  fn({ body, headers: headers || { "Content-Type": "application/json", "Content-Length": "123" } }, (o) => {
    result = o;
  });
  return result;
}

let pass = 0;
function ok(name, cond, extra) {
  if (!cond) {
    console.error("✗ " + name + (extra ? "\n   " + extra : ""));
    process.exitCode = 1;
  } else {
    pass++;
    console.log("✓ " + name);
  }
}

/* ---------- 用例 1：加密包装，广告应被剔除、sign 应被重算 ---------- */
const dirty = {
  errcode: 0,
  msg: "ok",
  data: {
    ads: { id: 9, img: "/ads/a.jpg" },
    banner: [{ id: 1, img_url: "/ads/banner.png", advertise_code: "home_banner" }],
    notice: { tips: "裸聊约炮" },
    config: { buoy: [{ img: "/ads/float.png" }], show_app: 1, person_ads: [{ id: 2 }] },
    list: [
      { id: 101, title: "正常视频A", url: "/v/101.m3u8" },
      { id: 102, title: "裸聊直播", url: "/ads/102.jpg", advertise_code: "ad_x" },
      { id: 103, title: "正常视频B", url: "/v/103.m3u8" }
    ]
  }
};
const b64 = aesEnc(JSON.stringify(dirty));
const wrap = { errcode: 500, msg: "fail", data: b64, timestamp: 111, sign: "deadbeef" };
const r1 = run(JSON.stringify(wrap));
ok("用例1 命中改写", r1 && typeof r1.body === "string");
const out1 = JSON.parse(r1.body);
ok("用例1 errcode 归零", out1.errcode === 0);
const plain1 = JSON.parse(aesDec(out1.data));
ok("用例1 ads 置 null", plain1.data.ads === null, "实际=" + JSON.stringify(plain1.data.ads));
ok("用例1 banner 清空", Array.isArray(plain1.data.banner) && plain1.data.banner.length === 0);
ok("用例1 notice 清空", JSON.stringify(plain1.data.notice) === "{}");
ok("用例1 buoy 清空", plain1.data.config.buoy.length === 0);
ok("用例1 show_app 归零", plain1.data.config.show_app === 0);
ok("用例1 广告项被删（剩2）", plain1.data.list.length === 2, "剩=" + plain1.data.list.length);
ok("用例1 正常项保留", plain1.data.list[0].title === "正常视频A" && plain1.data.list[1].title === "正常视频B");
ok("用例1 重签与 node 实现一致", out1.sign === nodeSign(out1), "脚本=" + out1.sign + " node=" + nodeSign(out1));
ok("用例1 timestamp 保留原值", out1.timestamp === 111);
ok("用例1 摘掉 content-length", !Object.keys(r1.headers || {}).some((k) => /content-length/i.test(k)));

/* ---------- 用例 2：整包明文 ---------- */
const r2 = run(JSON.stringify({ errcode: 7, ads: [1, 2], banner: [{ img_url: "/ads/x.png", advertise_code: "c" }], ok: true }));
const out2 = JSON.parse(r2.body);
ok("用例2 明文 ads 被清空", Array.isArray(out2.ads) && out2.ads.length === 0);
ok("用例2 明文 errcode 归零", out2.errcode === 0);

/* ---------- 用例 3：data 为对象 ---------- */
const r3 = run(JSON.stringify({ errcode: 0, data: { list: [{ advertise_code: "z" }, { id: 1 }] } }));
const out3 = JSON.parse(r3.body);
ok("用例3 data 对象内广告被删", out3.data.list.length === 1);

/* ---------- 用例 4：非法输入原样放行 ---------- */
const r4 = run("<html>not json</html>");
ok("用例4 非 JSON 放行", r4 && Object.keys(r4).length === 0);
const r5 = run("");
ok("用例5 空 body 放行", r5 && Object.keys(r5).length === 0);
const r6 = run(JSON.stringify({ errcode: 0, data: "FF07BBAB12CD" }));
ok("用例6 FF07BB 标记放行", r6 && Object.keys(r6).length === 0, "实际=" + JSON.stringify(r6));

/* ---------- 用例 7：hex 密文也能解 ---------- */
const hexCipher = Buffer.from(
  (() => { const c = crypto.createCipheriv("aes-128-cbc", Buffer.from(AES_KEY), Buffer.from(AES_IV));
    return Buffer.concat([c.update(JSON.stringify({ list: [{ advertise_code: "a" }, { id: 2 }] }), "utf8"), c.final()]); })()
).toString("hex");
const r7 = run(JSON.stringify({ errcode: 0, data: hexCipher, sign: "x" }));
ok("用例7 hex 密文可解析", r7 && r7.body && JSON.parse(r7.body).errcode === 0);

/* ---------- 用例 8：签名对 sign 缺省时不报错 ---------- */
const r8 = run(JSON.stringify({ data: aesEnc(JSON.stringify({ ads: [] })) }));
ok("用例8 无 sign 字段仍可改写", r8 && r8.body && JSON.parse(r8.body).sign && JSON.parse(r8.body).sign.length === 32);

console.log("\n通过 " + pass + " 项，退出码 " + (process.exitCode || 0));