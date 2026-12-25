var WidgetMetadata = {
  id: "123av_v2",
  title: "123AV",
  author: "婉儿 (Waner)",
  description: "123AV / MissAV 镜像原画直连播放组件 v2.1 多清晰度直连",
  version: "2.1.0",
  requiredVersion: "0.0.2",
  site: "https://missav.mrst.one",
  detailCacheDuration: 180,
  modules: [
    {
      title: "熱門",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "週期",
          type: "enumeration",
          value: "today-hot",
          enumOptions: [
            { title: "今日熱門", value: "today-hot" },
            { title: "本週熱門", value: "weekly-hot" },
            { title: "本月熱門", value: "monthly-hot" }
          ]
        },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      title: "最新",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "列表",
          type: "enumeration",
          value: "new",
          enumOptions: [
            { title: "最近更新", value: "new" },
            { title: "新作上市", value: "release" }
          ]
        },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      title: "中文字幕",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "chinese-subtitle" },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      title: "無碼",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "類型",
          type: "enumeration",
          value: "uncensored-leak",
          enumOptions: [
            { title: "無碼流出", value: "uncensored-leak" },
            { title: "FC2", value: "fc2" }
          ]
        },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      title: "絲襪",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "genres/" + encodeURIComponent("絲襪") },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      title: "空姐",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "genres/" + encodeURIComponent("空姐") },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      title: "秘書",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "genres/" + encodeURIComponent("秘書") },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      title: "老師",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        { name: "path", title: "列表", type: "constant", value: "genres/" + encodeURIComponent("女教師") },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      title: "題材",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "題材",
          type: "enumeration",
          value: "genres/" + encodeURIComponent("中出"),
          enumOptions: [
            { title: "中出", value: "genres/" + encodeURIComponent("中出") },
            { title: "巨乳", value: "genres/" + encodeURIComponent("巨乳") },
            { title: "素人", value: "genres/" + encodeURIComponent("素人") },
            { title: "人妻", value: "genres/" + encodeURIComponent("人妻") },
            { title: "多P", value: "genres/" + encodeURIComponent("3P・4P") },
            { title: "調教", value: "genres/" + encodeURIComponent("調教奴隸") },
            { title: "NTR", value: "genres/NTR" }
          ]
        },
        { name: "page", title: "頁碼", type: "page", value: "1" }
      ]
    },
    {
      id: "loadResource",
      title: "123AV 播放源",
      description: "按番号搜索并提取 HLS 流媒体播放链接",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: []
    }
  ],
  search: {
    title: "🔍 全局搜索",
    functionName: "searchGlobal",
    params: [
      { name: "keyword", title: "关键词", type: "input", description: "搜索番号或关键词", value: "" },
      { name: "page", title: "页码", type: "page", value: "1" }
    ]
  }
};

const BASE_URL = "https://missav.mrst.one";
const HEADERS = {
  "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_0 like Mac OS X) AppleWebKit/605.1.15 (KHTML, like Gecko) Version/17.0 Mobile/15E148 Safari/604.1",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "zh-TW,zh;q=0.9,en;q=0.8",
  "Referer": BASE_URL + "/"
};

function absUrl(href) {
  if (!href) return "";
  if (href.startsWith("http")) return href.split("#")[0].split("?")[0];
  return BASE_URL + (href.startsWith("/") ? href : "/" + href);
}

function videoTail(href) {
  const parts = absUrl(href).replace(/\/+$/, "").split("/");
  return (parts.pop() || "").toLowerCase();
}

function baseCode(tail) {
  return String(tail || "")
    .replace(/-uncensored-leak$/i, "")
    .replace(/-uncensored$/i, "")
    .replace(/-chinese-subtitle$/i, "")
    .toLowerCase();
}

function parseVideoList(html, mode) {
  if (!html) return [];
  const $ = Widget.html.load(html);
  const map = new Map();

  $("a[href]").each((i, el) => {
    const $a = $(el);
    const href = $a.attr("href") || "";
    const tail = videoTail(href);
    if (!absUrl(href).startsWith(BASE_URL+'/cn/') || !/^[a-z0-9_-]{3,80}$/i.test(tail) || !/\d/.test(tail) || absUrl(href)!==BASE_URL+'/cn/'+tail) return;

    const isLeak = /uncensored-leak/i.test(tail);
    const isSub = /chinese-subtitle/i.test(tail);
    if (mode === "leak" && !isLeak) return;
    if (mode === "subtitle" && !isSub) return;

    const full = absUrl(href);
    const code = baseCode(tail);
    const key = tail;
    let rec = map.get(key);
    if (!rec) {
      rec = { link: full, code: code, tail: tail, title: "", duration: "", img: "" };
      map.set(key, rec);
    }

    const text = ($a.attr("title") || $a.text() || "").replace(/\s+/g, " ").trim();
    const timeMatch = text.match(/^(\d{1,2}:\d{2}(?::\d{2})?)$/);
    if (timeMatch) rec.duration = timeMatch[1];
    else if (text.length > rec.title.length && text.length > 2) rec.title = text;

    const $img = $a.find("img").first();
    if ($img.length) {
      const src = $img.attr("data-src") || $img.attr("src") || "";
      if (src && !src.startsWith("data:")) rec.img = src.replace(/cover-t\.jpg/i, "cover.jpg");
    }
  });

  const results = [];
  for (const rec of map.values()) {
    if (!rec.img) continue;
    const img = rec.img;
    results.push({
      id: rec.link,
      type: "url",
      title: rec.title || rec.code.toUpperCase(),
      imgSrc: img,
      backdropPath: img,
      coverUrl: img,
      posterPath: img,
      link: rec.link,
      description: rec.code.toUpperCase(),
      releaseDate: rec.duration || "",
      durationText: rec.duration || "",
      mediaType: "movie",
      extra: { code: rec.code.toUpperCase(), slug: rec.tail }
    });
  }
  return results;
}

function pageSuffix(page) {
  const n = parseInt(page,10);
  return n>1 ? '?page='+n : '';
}
function chipPath(raw) {
  const path = String(raw || '').replace(/^(?:https:\/\/missav\.(?:ws|mrst\.one|fans))?\/cn\//i,'');
  return /^(actresses|genres|makers|series|tags)\/[^/?#]+$/.test(path) && !/\/\.{1,2}$/.test(path) ? path : '';
}
async function loadList(params={}) {
  const path = chipPath(params.id || params.link || params.url || params) || chipPath(params.path) || params.path || 'new';
  if (!chipPath(path) && !/^(?:today-hot|weekly-hot|monthly-hot|new|release|fc2|chinese-subtitle|uncensored-leak)$/.test(path)) return [];
  const html = await readSource(BASE_URL+'/cn/'+path+pageSuffix(params.page),HEADERS);
  if (!html) return [];
  const heading = Widget.html.load(html)('h1').first().text().trim();
  if (path!=='new' && /^(最近更新|最新更新)/.test(heading)) return [];
  return parseVideoList(html,path==='uncensored-leak'?'leak':path==='chinese-subtitle'?'subtitle':'all');
}

function pickKeyword(params) {
  if (params == null) return "";
  if (typeof params === "string" || typeof params === "number") return String(params).trim();
  const keys = ["keyword", "q", "search", "text", "query", "wd", "key"];
  for (const k of keys) {
    if (params[k]) return String(params[k]).trim();
  }
  return "";
}

async function searchGlobal(params={}) {
  const path = chipPath(params.id || params.link || params.url || pickKeyword(params));
  if (path) return loadList({path,page:params.page});
  let query=pickKeyword(params);
  if (!query || /^\.{1,2}$/.test(query)) return [];
  query=query.replace(/^([a-z]{2,12})[ _]?(\d{2,6})$/i,'$1-$2').replace(/^fc2[-_ ]?(?:ppv[-_ ]?)?(\d{4,})$/i,'fc2-ppv-$1');
  const html=await readSource(BASE_URL+'/cn/search/'+encodeURIComponent(query)+pageSuffix(params.page),HEADERS);
  if (!html || !Widget.html.load(html)('h1').first().text().toLowerCase().includes(query.toLowerCase())) return [];
  const list=parseVideoList(html,'all');
  return /^(?:[a-z]{2,12}|fc2-ppv)-\d+$/i.test(query) ? list.filter(x=>x.extra.code===query.toUpperCase()) : list;
}

const HLS_URL = /^https:\/\/(?:[a-z0-9-]+\.)*(?:mrstcdn\.store|surrit\.com)\/[a-z0-9-]+\/(?:[\w./-]+)\.m3u8(?:\?[^\s"'<>]*)?$/i;

function parseSourcePage(html, code) {
  const $ = Widget.html.load(html);
  const canonical = $('link[rel="canonical"]').attr('href') || $('meta[property="og:url"]').attr('content') || '';
  const m = canonical.match(/^(https:\/\/missav\.(?:mrst\.one|fans))\/(?:[a-z-]+\/)?([a-z0-9_-]+)\/?(?:\?.*)?$/i);
  if (!m || m[2].toLowerCase() !== code.toLowerCase()) return null;
  let master = '';
  $('script').each((_, el) => {
    const js = $(el).html() || '';
    if (!/surrit/i.test(js)) return;
    const strings = [js];
    const packed = /\}\s*\(\s*'((?:\\.|[^'\\])*)'\s*,\s*(\d+)\s*,\s*\d+\s*,\s*'([^']*)'\.split\('\|'\)/g;
    let p;
    while ((p = packed.exec(js))) {
      if (+p[2] < 2 || +p[2] > 36) continue;
      const words = p[3].split('|');
      strings.push(p[1].replace(/\\'/g, "'").replace(/\b[0-9a-z]+\b/g, key => {
        const n = parseInt(key, +p[2]);
        return n >= 0 && n < words.length && n.toString(+p[2]) === key && words[n] ? words[n] : key;
      }));
    }
    for (const s of strings) {
      const found = s.replace(/\\\//g,'/').match(/\bsource\s*=\s*['"](https:\/\/[^'"\s]+\.m3u8(?:\?[^'"\s]+)?)['"]/i);
      if (found && HLS_URL.test(found[1])) { master = found[1]; return false; }
    }
  });
  return master ? {master, expected:Number($('meta[property="video:duration"],meta[property="og:video:duration"]').first().attr('content')) || 0, cover:$('meta[property="og:image"]').attr('content') || '', page:canonical, headers:{Referer:canonical,Origin:m[1],'User-Agent':HEADERS['User-Agent']}} : null;
}

function getHlsChild(base, part) {
  const raw = String(part || '').trim();
  if (/^https:\/\//i.test(raw)) return raw;
  if (raw.startsWith('//')) return 'https:' + raw;
  const host = base.match(/^https:\/\/[^/]+/i);
  if (!host || !raw || raw.includes(':')) return '';
  const dir = raw.startsWith('/') ? [] : base.slice(host[0].length).split('?')[0].split('/').filter(Boolean).slice(0,-1);
  for (const piece of raw.split('/')) {
    if (piece === '..') dir.pop();
    else if (piece && piece !== '.') dir.push(piece);
  }
  return host[0] + '/' + dir.join('/');
}

function mediaSeconds(text) {
  if (!/^#EXTM3U/.test(text) || !/^#EXT-X-ENDLIST/m.test(text) || !/^[^#\s]/m.test(text)) return 0;
  let sum = 0, match;
  const duration = /^#EXTINF:([0-9.]+),/gm;
  while ((match = duration.exec(text))) sum += Number(match[1]);
  return sum;
}

async function readSource(url, headers) {
  try {
    const r = await Widget.http.get(url,{headers,allow_redirects:true,timeout:6500});
    if (!r || Number(r.statusCode || r.status || 200) !== 200 || typeof r.data !== 'string') return '';
    return r.data.trim();
  } catch (_) { return ''; }
}

async function verifyPlaylists(source) {
  if (!source) return null;
  const master = await readSource(source.master,source.headers);
  if (!master.startsWith('#EXTM3U')) return null;
  const variants = [];
  const lines = master.split(/\r?\n/).map(v=>v.trim()).filter(Boolean);
  let height = null;
  for (const line of lines) {
    if (line.startsWith('#EXT-X-STREAM-INF:')) {
      const size = line.match(/RESOLUTION=\d+x(\d+)/i);
      height = size ? Number(size[1]) : 0;
    } else if (height !== null && !line.startsWith('#')) {
      const url = getHlsChild(source.master,line);
      if (HLS_URL.test(url) && !variants.some(v=>v.url===url)) variants.push({url,height});
      height = null;
    }
  }
  if (!variants.length && mediaSeconds(master)>300) variants.push({url:source.master,height:0});
  const order = h => h===720 ? 0 : h===480 ? 1 : h>=1080 ? 2 : 3;
  variants.sort((a,b)=>order(a.height)-order(b.height));
  const tested = await Promise.all(variants.slice(0,5).map(async v => {
    const body = v.url===source.master ? master : await readSource(v.url,source.headers);
    const seconds = mediaSeconds(body);
    return seconds>300 && (!source.expected || seconds>=source.expected*0.90) ? {url:v.url,height:v.height,seconds} : null;
  }));
  const available = tested.filter(Boolean);
  if (available.length) return {url:available[0].url,headers:source.headers,page:source.page,cover:source.cover,available};
  return null;
}

const JAV_MGSTAGE_PREFIXES = new Set(["ABF", "ABW", "JUFE", "MAAN", "PPT", "SIRO", "LUXU", "GANA", "ABP", "CHN", "SQTE", "FSDSS"]);

function parseJavCode(rawText) {
  if (!rawText) return null;
  const raw = String(rawText).toUpperCase();
  const match = raw.match(/\b([A-Z0-9]{2,10})-?(\d{2,5})\b/);
  if (!match) return null;
  const prefix = match[1];
  const prefixLower = prefix.toLowerCase();
  const number = match[2];
  const number3 = number.padStart(3, "0");
  const number5 = number.padStart(5, "0");

  const numericMap = {
    WSA: "2",
    FSDSS: "1", FCDSS: "1", FNS: "1", FTHTD: "1", FALENO: "1", FGAN: "1", FSNF: "1", FLAV: "1",
    ABP: "118", CHN: "118",
    STARS: "1", STAR: "1", START: "1", SODS: "1",
    REBD: "h_346", REBDB: "h_346", GSHRB: "h_346"
  };
  const numPrefix = numericMap[prefix] || "";

  return {
    dvdId: `${prefix}-${number}`,
    prefix,
    prefixLower,
    number,
    number3,
    number5,
    code: `${numPrefix}${prefixLower}${number5}`,
    plainCode: `${prefixLower}${number5}`
  };
}

function isValidActressName(name) {
  if (!name || typeof name !== "string") return false;
  const trimmed = name.trim();
  // 长度必须大于等于 2 个字（没有任何正规女优名字只有单个字符或单字假名）
  if (trimmed.length < 2) return false;
  
  // 排除单纯的单个或两个五十音平假名/片假名索引（如 "あ", "か", "さ", "aa"）
  if (/^[ぁ-んァ-ヶa-zA-Z0-9]{1,2}$/.test(trimmed)) return false;
  
  // 排除常见导航分类词和系统词
  const invalidKeywords = new Set([
    "女优", "女優", "全部", "其他", "其它", "演员", "演員", "素人", 
    "企划", "企劃", "动画", "動畫", "VR", "精选", "推荐", "排行", 
    "标签", "標籤", "类别", "類別", "单体", "單體", "HD", "FHD", "4K",
    "首页", "首頁", "最新", "热门", "熱門", "排行榜", "搜索", "登入", "注册"
  ]);
  if (invalidKeywords.has(trimmed)) return false;
  
  return true;
}

function isActressNavOrFilterLink(href) {
  if (!href || typeof href !== "string") return false;
  if (/\/actress(?:es)?\/[a-z]{1,2}(?:\?|\/|$)/i.test(href)) return true;
  if (/\/actress(?:es)?\/?$/i.test(href)) return true;
  return false;
}

function buildJavBackdrops(titleOrCode) {
  const parts = parseJavCode(titleOrCode);
  if (!parts) return [];
  const urls = [];

  if (JAV_MGSTAGE_PREFIXES.has(parts.prefix)) {
    for (let i = 1; i <= 8; i++) {
      urls.push(`https://image.mgstage.com/images/prestige/${parts.prefixLower}/${parts.number3}/cap_e_${i}_${parts.prefixLower}-${parts.number3}.jpg`);
    }
    return urls;
  }

  for (let i = 1; i <= 10; i++) {
    urls.push(`https://pics.dmm.co.jp/digital/video/${parts.code}/${parts.code}jp-${i}.jpg`);
  }
  return urls;
}

async function resolveActressAvatar(name) {
  if (!isValidActressName(name)) return "";
  
  // 1. 优先尝试从 JavDB 获取真实女优头像（无防盗链且覆盖度极高）
  try {
    const javDbUrl = `https://javdb.com/search?q=${encodeURIComponent(name)}&f=actor`;
    const res = await Widget.http.get(javDbUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)" }
    });
    if (res && res.data) {
      const match = String(res.data).match(/src="(https:\/\/c0\.jdbstatic\.com\/avatars\/[^"]+)"/);
      if (match && match[1]) {
        return match[1];
      }
    }
  } catch (_) {}

  // 2. 备选尝试从 MissAV 获取
  try {
    const searchUrl = `${BASE_URL}/cn/actresses/${encodeURIComponent(name)}`;
    const res = await Widget.http.get(searchUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)" }
    });
    if (res && res.data) {
      const $ = Widget.html.load(res.data);
      const img = $('meta[property="og:image"]').attr("content") || $(".avatar img, .rounded-full img").first().attr("src");
      if (img && !img.includes("logo") && !img.includes("square")) {
        return img.startsWith("//") ? `https:${img}` : img;
      }
    }
  } catch (_) {}

  return "";
}

async function fetchFallbackActorsFromJavDb(dvdId) {
  if (!dvdId) return [];
  try {
    const searchUrl = `https://javdb.com/search?q=${encodeURIComponent(dvdId)}&f=all`;
    const res = await Widget.http.get(searchUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)" }
    });
    if (!res || !res.data) return [];
    const html = String(res.data);
    const m = html.match(/<a[^>]+href="(\/v\/[a-zA-Z0-9]+)"/);
    if (!m) return [];
    
    const detailUrl = `https://javdb.com${m[1]}`;
    const detailRes = await Widget.http.get(detailUrl, {
      headers: { "User-Agent": "Mozilla/5.0 (iPhone; CPU iPhone OS 17_5 like Mac OS X)" }
    });
    if (!detailRes || !detailRes.data) return [];
    const $ = Widget.html.load(detailRes.data);
    
    const actors = [];
    $(".movie-panel-info .panel-block").each((_, block) => {
      const text = $(block).text();
      if (text.includes("演員:") || text.includes("演员:")) {
        $(block).find("a[href*='/actors/']").each((_, a) => {
          const name = $(a).text().trim();
          const href = $(a).attr("href") || "";
          if (isValidActressName(name)) {
            actors.push({
              name,
              link: `${BASE_URL}/cn/actresses/${encodeURIComponent(name)}`
            });
          }
        });
      }
    });
    return actors;
  } catch (_) {
    return [];
  }
}

function buildGenreItems(tagsList) {
  if (!Array.isArray(tagsList) || tagsList.length === 0) return [];
  const seen = new Set();
  const items = [];
  for (const t of tagsList) {
    const title = typeof t === "string" ? t.trim() : (t.title || t.name || "").trim();
    if (!title || seen.has(title)) continue;
    seen.add(title);
    const id = typeof t === "object" && t.link ? t.link : `genre:${encodeURIComponent(title)}`;
    items.push({ id, title });
  }
  return items;
}



function slugOf(input) {
  const raw=typeof input==='object' && input ? (input.link || input.url || input.id || '') : String(input || '');
  const m=String(raw).trim().match(/^(?:https:\/\/missav\.(?:ws|fans|mrst\.one)\/(?:dm\d+\/)?(?:cn\/|en\/|ja\/)?)?([a-z0-9_-]{3,80})\/?(?:[?#].*)?$/i);
  return m && /\d/.test(m[1]) ? m[1].toLowerCase() : '';
}
async function loadDetail(link) {
  const slug=slugOf(link);
  const url=slug ? BASE_URL+'/cn/'+slug : '';
  const empty={id:url,type:'detail',title:slug.toUpperCase() || '無效連結',link:url,description:'未找到可验证正片'};
  if (!slug) return empty;
  try {
    const html=await readSource(url,HEADERS);
    const source=html && parseSourcePage(html,slug);
    if (!source) return empty;
    const playback=verifyPlaylists(source);
    let title = "";
    let cover = "";
    const actors = [];
    const tags = [];

    try {
      const $ = Widget.html.load(html);
      title = $('meta[property="og:title"]').attr("content") || $("h1").first().text().trim() || "";
      cover = $('meta[property="og:image"]').attr("content") || "";

      // 1. Meta / OpenGraph 标签优先
      $('meta[property="og:video:actor"], meta[property="video:actor"], meta[name="video:actor"]').each((_, el) => {
        const content = $(el).attr("content") || "";
        content.split(",").forEach(n => {
          const t = n.trim();
          if (isValidActressName(t) && !actors.find(a => a.name === t)) {
            actors.push({ name: t, link: `${BASE_URL}/cn/actresses/${encodeURIComponent(t)}` });
          }
        });
      });

      // 2. 严格在详情信息块内匹配（带有 女优 / 女優 / actress 标签的行），绝不抓取全局导航栏
      $("[class*='text-secondary'], .space-y-2 > div").each((_, row) => {
        const label = $(row).find("span").first().text().replace(/\s+/g, "").replace(/：/g, ":").toLowerCase();
        if (label.includes("女优") || label.includes("女優") || label.includes("actress")) {
          $(row).find("a[href*='/actresses/']").each((_, a) => {
            const name = $(a).text().trim();
            const href = $(a).attr("href") || "";
            if (isValidActressName(name) && !isActressNavOrFilterLink(href) && !actors.find(ac => ac.name === name)) {
              actors.push({ name, link: href.startsWith("http") ? href : `${BASE_URL}${href}` });
            }
          });
        }
      });

      // 提取分类与标签
      $("[class*=text-secondary] a[href]").each((_, el) => {
        const name = $(el).text().trim();
        const href = $(el).attr("href") || "";
        if (chipPath(href) && !href.includes("/actresses/") && name && !tags.find(t => t.title === name)) {
          tags.push({ title: name, link: href.startsWith("http") ? href : `${BASE_URL}${href}` });
        }
      });
    } catch (_) {}

    if (!title) {
      const m = html.match(/<title[^>]*>([^<]+)/i);
      title = m ? m[1].replace(/\s*[|—–-].*$/, "").trim() : "MissAV";
    }

    const code=baseCode(slug).toUpperCase();
    const dvdId=parseJavCode(code);
    const backdropPaths=dvdId ? buildJavBackdrops(dvdId.dvdId) : [];
    const genreItems=buildGenreItems(tags);
    const peoples=actors.map(a=>({id:a.link,title:a.name,role:'主演',avatar:''}));
    // Only include optional metadata available by the time HLS is ready.
    if (!actors.length && dvdId) fetchFallbackActorsFromJavDb(dvdId.dvdId).then(rows=>{
      for(const row of rows) peoples.push({id:row.link,title:row.name,role:'主演',avatar:''});
    }).catch(()=>{});
    peoples.slice(0,2).forEach(person=>resolveActressAvatar(person.title).then(img=>{
      if (img) person.avatar=person.imgSrc=person.image=img;
    }).catch(()=>{}));
    const stream=await playback;
    if (!stream) return Object.assign(empty,{title,posterPath:cover,genreItems,peoples});
    const resources=stream.available.map(v=>{
      const label='123AV '+(v.height?v.height+'P':'正片')+' · '+code;
      return {name:label,title:label,id:v.url,url:v.url,videoUrl:v.url,mediaType:'movie',playerType:'app',customHeaders:stream.headers,extra:{code,slug}};
    });
    return {id:url,link:url,type:'detail',mediaType:'movie',title,extra:{code,slug},
      posterPath:cover,coverUrl:cover,backdropPath:cover,imgSrc:cover,actors,peoples,genreItems,backdropPaths,
      playerType:'app',videoUrl:stream.url,customHeaders:stream.headers,resources};
  } catch (_) { return empty; }
}

async function loadResource(params={}) {
  if (!params) return [];
  let slug=slugOf(params);
  if (!slug) {
    const key=String(params.extra?.slug || params.code || params.extra?.code || params.title || pickKeyword(params)).trim();
    const match=key.match(/\b(fc2[-_ ]?(?:ppv[-_ ]?)?\d{4,}|[a-z]{2,12}[-_ ]?\d{2,6})(?:-chinese-subtitle|-uncensored-leak)?\b/i);
    if (!match) return [];
    slug=match[0].toLowerCase().replace(/^fc2[-_ ]?(?:ppv[-_ ]?)?(\d+)$/,'fc2-ppv-$1').replace(/^([a-z]+)[ _]?(\d+)$/,'$1-$2');
  }
  const detail=await loadDetail(slug);
  return detail.resources || [];
}
