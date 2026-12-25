var WidgetMetadata = {
  id: "jav_fusion",
  title: "JavDB × 123AV · 1.0.2",
  author: "婉儿 (Waner)",
  description: "双库搜索 · 按番号合并 · JavDB 评分与榜单 · 123AV 分类 · 共用 MissAV 播放源",
  version: "1.0.2",
  requiredVersion: "0.0.2",
  site: "https://javdb.com",
  detailCacheDuration: 180,
  modules: [
    {
      title: "人气榜",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "週期",
          type: "enumeration",
          value: "today-hot",
          enumOptions: [
            {
              title: "今日熱門",
              value: "today-hot"
            },
            {
              title: "本週熱門",
              value: "weekly-hot"
            },
            {
              title: "本月熱門",
              value: "monthly-hot"
            }
          ]
        },
        {
          name: "page",
          title: "頁碼",
          type: "page",
          value: "1"
        }
      ],
      requiresWebView: false
    },
    {
      title: "JavDB 榜单",
      description: "JavDB 日榜、周榜、月榜及站内评分",
      requiresWebView: false,
      functionName: "loadRankings",
      cacheDuration: 600,
      params: [
        {
          name: "period",
          title: "周期",
          type: "enumeration",
          value: "daily",
          enumOptions: [
            {
              title: "日榜",
              value: "daily"
            },
            {
              title: "周榜",
              value: "weekly"
            },
            {
              title: "月榜",
              value: "monthly"
            }
          ]
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1"
        }
      ]
    },
    {
      title: "最新上架",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "列表",
          type: "enumeration",
          value: "new",
          enumOptions: [
            {
              title: "最近更新",
              value: "new"
            },
            {
              title: "新作上市",
              value: "release"
            }
          ]
        },
        {
          name: "page",
          title: "頁碼",
          type: "page",
          value: "1"
        }
      ],
      requiresWebView: false
    },
    {
      title: "今日新种",
      description: "浏览今日最新发布的影片",
      requiresWebView: false,
      functionName: "loadPage",
      cacheDuration: 600,
      params: [
        {
          name: "url",
          title: "列表地址",
          type: "constant",
          value: "https://javdb.com/?v=new"
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1"
        }
      ]
    },
    {
      title: "中文字幕",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "列表",
          type: "enumeration",
          value: "chinese-subtitle",
          enumOptions: [
            {
              title: "最新字幕",
              value: "chinese-subtitle"
            },
            {
              title: "JavDB 标签",
              value: "db:4"
            }
          ]
        },
        {
          name: "page",
          title: "頁碼",
          type: "page",
          value: "1"
        }
      ],
      requiresWebView: false
    },
    {
      title: "无码与 FC2",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "類型",
          type: "enumeration",
          value: "uncensored-leak",
          enumOptions: [
            {
              title: "無碼流出",
              value: "uncensored-leak"
            },
            {
              title: "FC2",
              value: "fc2"
            },
            {
              title: "JavDB 标签",
              value: "db:2"
            }
          ]
        },
        {
          name: "page",
          title: "頁碼",
          type: "page",
          value: "1"
        }
      ],
      requiresWebView: false
    },
    {
      title: "题材分类",
      functionName: "loadList",
      cacheDuration: 180,
      params: [
        {
          name: "path",
          title: "題材",
          type: "enumeration",
          value: "genres/%E4%B8%AD%E5%87%BA",
          enumOptions: [
            {
              title: "中出",
              value: "genres/%E4%B8%AD%E5%87%BA"
            },
            {
              title: "巨乳",
              value: "genres/%E5%B7%A8%E4%B9%B3"
            },
            {
              title: "素人",
              value: "genres/%E7%B4%A0%E4%BA%BA"
            },
            {
              title: "人妻",
              value: "genres/%E4%BA%BA%E5%A6%BB"
            },
            {
              title: "多P",
              value: "genres/3P%E3%83%BB4P"
            },
            {
              title: "調教",
              value: "genres/%E8%AA%BF%E6%95%99%E5%A5%B4%E9%9A%B8"
            },
            {
              title: "NTR",
              value: "genres/NTR"
            },
            {
              title: "絲襪",
              value: "genres/%E7%B5%B2%E8%A5%AA"
            },
            {
              title: "空姐",
              value: "genres/%E7%A9%BA%E5%A7%90"
            },
            {
              title: "秘書",
              value: "genres/%E7%A7%98%E6%9B%B8"
            },
            {
              title: "老師",
              value: "genres/%E5%A5%B3%E6%95%99%E5%B8%AB"
            }
          ]
        },
        {
          name: "page",
          title: "頁碼",
          type: "page",
          value: "1"
        }
      ],
      requiresWebView: false
    },
    {
      title: "片商专区",
      description: "JavDB 有码片商榜（含作品数，可滑动选择）",
      requiresWebView: false,
      functionName: "loadMaker",
      cacheDuration: 600,
      params: [
        {
          name: "path",
          title: "片商",
          type: "enumeration",
          value: "/makers/7R",
          enumOptions: [
            {
              title: "S1 NO.1 STYLE (8326)",
              value: "/makers/7R"
            },
            {
              title: "MOODYZ (11558)",
              value: "/makers/zKW"
            },
            {
              title: "FALENO (1340)",
              value: "/makers/Y46"
            },
            {
              title: "蚊香社, PRESTIGE,プレステージ (13301)",
              value: "/makers/6M"
            },
            {
              title: "IDEA POCKET (5711)",
              value: "/makers/ZXX"
            },
            {
              title: "kawaii (2875)",
              value: "/makers/rmZ"
            },
            {
              title: "E-BODY (2094)",
              value: "/makers/bgA"
            },
            {
              title: "マドンナ(Madonna) (9553)",
              value: "/makers/35e"
            },
            {
              title: "Attackers (5080)",
              value: "/makers/Ywz"
            },
            {
              title: "ワンズファクトリー (4428)",
              value: "/makers/333"
            },
            {
              title: "溜池ゴロー (2573)",
              value: "/makers/Ww7"
            },
            {
              title: "OPPAI (1862)",
              value: "/makers/p3k"
            },
            {
              title: "プレミアム (2553)",
              value: "/makers/8Xd"
            },
            {
              title: "Fitch (2738)",
              value: "/makers/Aby"
            },
            {
              title: "SOD Create (13434)",
              value: "/makers/q6"
            },
            {
              title: "KMP, ケイ・エム・プロデュース (14279)",
              value: "/makers/8V9"
            },
            {
              title: "Centervillage, センタービレッジ (7090)",
              value: "/makers/nw"
            },
            {
              title: "水晶映像, クリスタル映像 (6370)",
              value: "/makers/KQ"
            },
            {
              title: "ルビー (6074)",
              value: "/makers/my"
            },
            {
              title: "桃太郎映像出版 (5807)",
              value: "/makers/pk"
            },
            {
              title: "パラダイステレビ (5497)",
              value: "/makers/Yp8"
            },
            {
              title: "Glory Quest (5142)",
              value: "/makers/W17"
            },
            {
              title: "アリスJAPAN (5116)",
              value: "/makers/J2x"
            },
            {
              title: "ビッグモーカル (5068)",
              value: "/makers/mey"
            },
            {
              title: "タカラ映像 (4912)",
              value: "/makers/ZNX"
            },
            {
              title: "シロウトTV (4768)",
              value: "/makers/9Mw"
            },
            {
              title: "h.m.p (4592)",
              value: "/makers/xZg"
            },
            {
              title: "STAR PARADISE (4400)",
              value: "/makers/BO"
            },
            {
              title: "Hunter (4172)",
              value: "/makers/2Vm"
            },
            {
              title: "GIGA (4078)",
              value: "/makers/r3k"
            },
            {
              title: "ナチュラルハイ (3982)",
              value: "/makers/gZ"
            },
            {
              title: "ディープス (3807)",
              value: "/makers/D8"
            },
            {
              title: "なでしこ (3694)",
              value: "/makers/rZ"
            },
            {
              title: "VENUS (3687)",
              value: "/makers/OXz"
            },
            {
              title: "セレブの友 (3676)",
              value: "/makers/deB"
            },
            {
              title: "アイエナジー (3468)",
              value: "/makers/W7"
            },
            {
              title: "ワープエンタテインメント (3346)",
              value: "/makers/e1"
            },
            {
              title: "プレステージプレミアム(PRESTIGE PREMIUM) (3114)",
              value: "/makers/Qap"
            },
            {
              title: "オルスタックピクチャーズ (3103)",
              value: "/makers/89"
            },
            {
              title: "マキシング (2904)",
              value: "/makers/eBr"
            },
            {
              title: "マックスエー (2867)",
              value: "/makers/96p"
            },
            {
              title: "TMA (2865)",
              value: "/makers/7yV"
            },
            {
              title: "映天 (2761)",
              value: "/makers/bd"
            },
            {
              title: "S級素人 (2757)",
              value: "/makers/pN5"
            },
            {
              title: "プラネットプラス (2690)",
              value: "/makers/JVq"
            },
            {
              title: "ナンパTV (2670)",
              value: "/makers/WqZ"
            },
            {
              title: "Dogma (2661)",
              value: "/makers/zkz"
            },
            {
              title: "AVS (2595)",
              value: "/makers/363"
            },
            {
              title: "グローバルメディアエンタテインメント (2542)",
              value: "/makers/65M"
            },
            {
              title: "NEXT GROUP (2527)",
              value: "/makers/Nb"
            }
          ]
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1"
        }
      ]
    },
    {
      title: "有码热门",
      description: "浏览最新有码影片",
      requiresWebView: false,
      functionName: "loadPage",
      cacheDuration: 600,
      params: [
        {
          name: "url",
          title: "列表地址",
          type: "constant",
          value: "https://javdb.com/censored"
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1"
        }
      ]
    },
    {
      title: "欧美专区",
      description: "浏览欧美/西方精品影片",
      requiresWebView: false,
      functionName: "loadPage",
      cacheDuration: 600,
      params: [
        {
          name: "url",
          title: "列表地址",
          type: "constant",
          value: "https://javdb.com/western"
        },
        {
          name: "page",
          title: "页码",
          type: "page",
          value: "1"
        }
      ]
    },
    {
      id: "searchVideos", title: "搜索影片", description: "按番号、演员或关键词查找", functionName: "searchVideos",
      requiresWebView: false, cacheDuration: 0,
      params: [
        {name:"keyword", title:"关键词", type:"input", description:"输入番号或演员名", value:""},
        {name:"page", title:"页码", type:"page", value:"1"}
      ]
    },
    {
      id: "loadResource",
      title: "正片直连",
      description: "输入番号（如 MIUM-1485），返回可直连播放的正片流",
      functionName: "loadResource",
      type: "stream",
      cacheDuration: 0,
      params: [
        {
          name: "code",
          title: "番号",
          type: "input",
          value: ""
        }
      ],
      requiresWebView: false
    }
  ],
  search: {
    title: "双库搜索",
    functionName: "searchVideos",
    params: [
      {
        name: "keyword",
        title: "关键词",
        type: "input",
        description: "番号或演员关键词"
      },
      {
        name: "page",
        title: "页码",
        type: "page",
        value: "1"
      }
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
async function catalogList(params={}) {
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
  const keys = ["keyword", "query", "searchText", "searchKeyword", "q", "search", "text", "wd", "key", "code", "title", "value"];
  for (const k of keys) {
    let val=params[k];
    if (val && typeof val==='object') val=val.value;
    if (typeof val==='string' && val.trim()) return val.trim();
  }
  return "";
}

async function catalogSearch(params={}) {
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

async function readSource(url, headers, timeout=6500) {
  try {
    const r = await Widget.http.get(url,{headers,allow_redirects:true,timeout});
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
async function catalogDetail(link) {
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
      const label='正片 '+(v.height?v.height+'P':'正片')+' · '+code;
      return {name:label,title:label,id:v.url,url:v.url,videoUrl:v.url,mediaType:'movie',playerType:'app',customHeaders:stream.headers,extra:{code,slug}};
    });
    return {id:url,link:url,type:'detail',mediaType:'movie',title,extra:{code,slug},
      posterPath:cover,coverUrl:cover,backdropPath:cover,imgSrc:cover,actors,peoples,genreItems,backdropPaths,
      playerType:'app',videoUrl:stream.url,customHeaders:stream.headers,resources};
  } catch (_) { return empty; }
}

async function catalogResource(params={}) {
  if (!params) return [];
  let slug=slugOf(params);
  if (!slug) {
    const key=String(params.extra?.slug || params.code || params.extra?.code || params.title || pickKeyword(params)).trim();
    const match=key.match(/\b(fc2[-_ ]?(?:ppv[-_ ]?)?\d{4,}|[a-z]{2,12}[-_ ]?\d{2,6})(?:-chinese-subtitle|-uncensored-leak)?\b/i);
    if (!match) return [];
    slug=match[0].toLowerCase().replace(/^fc2[-_ ]?(?:ppv[-_ ]?)?(\d+)$/,'fc2-ppv-$1').replace(/^([a-z]+)[ _]?(\d+)$/,'$1-$2');
  }
  const detail=await catalogDetail(slug);
  return detail.resources || [];
}

const JAVDB_BASE_URL = "https://javdb.com";

const JAVDB_HEADERS = {
  "User-Agent": "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/120.0.0.0 Safari/537.36",
  "Accept": "text/html,application/xhtml+xml,application/xml;q=0.9,*/*;q=0.8",
  "Accept-Language": "zh-CN,zh;q=0.9",
  "Referer": "https://javdb.com/"
};

function resolveChipTarget(params) {
  const p = params || {};
  const raw = p.genreId || p.tagId || p.peopleId || p.actressId || p.makerId || p.seriesId || p.directorId || "";
  if (!raw) return null;
  let v = String(raw).trim();
  if (!v) return null;
  try { v = decodeURIComponent(v); } catch (e) {}

  if (/^https?:\/\//i.test(v)) {
    const m = v.match(/javdb\.com(\/[^\s]*)/i);
    if (!m) return null;
    v = m[1];
  }

  const pref = v.match(/^([A-Za-z]+):(.+)$/);
  if (pref) {
    const kind = pref[1].toLowerCase();
    const val = pref[2].trim();
    if (!val) return null;
    const name = val.split("|")[0].trim();
    if (kind === "genre" || kind === "tag" || kind === "category") {
      return { url: `${JAVDB_BASE_URL}/search?q=${encodeURIComponent(name)}&f=tag`, label: name };
    }
    if (kind === "actress" || kind === "actor" || kind === "people") {
      return { url: `${JAVDB_BASE_URL}/search?q=${encodeURIComponent(name)}&f=all`, label: name };
    }
    if (kind === "maker" || kind === "studio" || kind === "series" || kind === "director") {
      const seg = kind === "studio" ? "makers" : kind === "series" ? "series" : (kind + "s");
      const id = name;
      const label = (val.split("|")[1] || id).trim();
      return { url: `${JAVDB_BASE_URL}/${seg}/${id}`, label: label };
    }
    return null;
  }

  if (/^\/(search\?|makers\/|series\/|directors\/|censored|western|rankings\/|\?v=new)/.test(v) || v === "/") {
    return { url: `${JAVDB_BASE_URL}${v}`, label: "" };
  }
  return null;
}

async function fetchJavList(url) {
  try {
    const response = await Widget.http.get(url, {headers:JAVDB_HEADERS,allow_redirects:true,timeout:6500});
    const rows = response && response.data ? parseJavDBList(response.data) : [];
    if (rows.length) return rows;
  } catch (_) {}
  return [];
}

async function databasePage(params = {}) {
  
  const baseUrl = params.url || "https://javdb.com/";
  const page = parseInt(params.page, 10) || 1;
  let url = baseUrl;
  if (page > 1) {
    url += (url.includes("?") ? "&" : "?") + `page=${page}`;
  }
  return fetchJavList(url);
}

async function databaseMaker(params = {}) {
  const p = params || {};
  const path = String(p.path || "/makers/7R");
  const page = parseInt(p.page, 10) || 1;
  if (!/^\/makers\/[\w\-]+$/.test(path)) return [];
  let url = `${JAVDB_BASE_URL}${path}`;
  if (page > 1) url += `?page=${page}`;
  return fetchJavList(url);
}

async function databaseRankings(params = {}) {
    const period = (params && params.period) || "daily";
  const page = parseInt(params && params.page, 10) || 1;
  let path = "/rankings/movies";
  if (period === "weekly") path = "/rankings/movies?p=weekly";
  else if (period === "monthly") path = "/rankings/movies?p=monthly";

  let url = `${JAVDB_BASE_URL}${path}`;
  if (page > 1) {
    url += (url.includes("?") ? "&" : "?") + `page=${page}`;
  }

  try {
    const response = await Widget.http.get(url, {
      headers: JAVDB_HEADERS,timeout:6500,
      allow_redirects: true
    });
    if (!response || !response.data) return [];
    return parseJavDBList(response.data);
  } catch (e) {
    return [];
  }
}

function parseJavDBList(html) {
  const $ = Widget.html.load(html);
  const videoItems = [];

  $(".movie-list .item, .grid .item").each((index, el) => {
    const $el = $(el);
    const $link = $el.find("a.box").first();
    let link = $link.attr("href") || "";
    if (!link) return;

    if (!link.startsWith("http")) {
      link = `${JAVDB_BASE_URL}${link.startsWith("/") ? "" : "/"}${link}`;
    }

    const $img = $el.find(".cover img").first();
    let imgSrc = $img.attr("data-src") || $img.attr("src") || "";
    if (imgSrc.startsWith("//")) {
      imgSrc = `https:${imgSrc}`;
    }

    const title = $el.find(".video-title").first().text().trim() || $link.attr("title") || "";
    const code = $el.find(".video-title strong").first().text().trim();

    const dateText = $el.find(".meta").first().text().trim();
    const tagText = $el.find(".tags").text().replace(/\s+/g, ' ').trim();

    if (!/^https:\/\/javdb\.com\/v\/[a-z0-9_-]+$/i.test(link)) return;
    const score=scoreText($el.find('.score,.rating').text());
    videoItems.push({
      id: link,
      type: "url",
      title: title || code || "未知影片",
      imgSrc: imgSrc,
      coverUrl: imgSrc,
      posterPath: imgSrc,
      backdropPath: imgSrc,
      mediaType: "movie",
      link: link,
      releaseDate: dateText,
      durationText: score || dateText,
      description: [score,code ? `番号: ${code}` : "", dateText ? `日期: ${dateText}` : "", tagText ? `标签: ${tagText}` : ""].filter(Boolean).join(" | "),
      extra: { code: code || extractCode(title), score }
    });
  });

  return videoItems;
}

function extractCode(text) {
  if (!text) return "";
  const match = String(text).match(/[A-Z]{2,10}-?\d{2,8}/i);
  return match ? match[0].toUpperCase() : "";
}




function scoreText(text) {
  const m=String(text || '').match(/(\d(?:\.\d+)?)\s*分/);
  return m ? 'JavDB '+m[1]+'分' : '';
}
// Index only actual list rows. Forward may run search in a fresh JS context.
const recentByCode = new Map();
function indexResults(rows) {
  for (const row of rows) {
    const key=codeKey(row.extra?.code);
    if (!key || !row.link || !row.posterPath) continue;
    const old=recentByCode.get(key);
    if (old && old.extra?.score && !row.extra?.score) continue;
    recentByCode.delete(key);
    recentByCode.set(key,{...row,extra:{...row.extra}});
    if (recentByCode.size>480) recentByCode.delete(recentByCode.keys().next().value);
  }
  return rows;
}
async function exactDetailCard(key) {
  const slug=key.toLowerCase();
  const html=await readSource(BASE_URL+'/cn/'+slug,HEADERS,3200);
  if (!html) return null;
  const src=parseSourcePage(html,slug);
  if (!src || !src.cover || !src.page) return null;
  const $=Widget.html.load(html);
  const title=$('h1').first().text().trim() || $('meta[property="og:title"]').attr('content') || key;
  return {id:src.page,type:'url',link:src.page,title,mediaType:'movie',imgSrc:src.cover,
    coverUrl:src.cover,backdropPath:src.cover,posterPath:src.cover,description:key,extra:{code:key,slug}};
}
async function exactFallback(key) {
  const direct=await exactDetailCard(key).catch(()=>null);
  if (direct) return [direct];
  // A JavDB ranking can be public even when /search responds with a login page.
  const rows=await databaseRankings({period:'daily',page:1});
  return rows.filter(x=>codeKey(x.extra?.code)===key).slice(0,1);
}
function codeKey(raw) {
  const code=String(raw || '').normalize('NFKC').replace(/[\u200B-\u200D\uFEFF]/g,'')
    .replace(/[\u2010-\u2015\u2212]/g,'-').replace(/\s*-\s*/g,'-').trim().toUpperCase();
  if (/^FC2[-_ ]?(?:PPV[-_ ]?)?\d{4,}$/.test(code)) return 'FC2-PPV-'+code.match(/\d+$/)[0];
  return code.replace(/^([A-Z]{2,12})[ _]?(\d{2,7})$/,'$1-$2');
}
function mergeCatalogs(db,feed,exact='') {
  const map=new Map();
  for (const row of db.concat(feed)) {
    const key=codeKey(row.extra?.code) || row.link;
    if (!key || (exact && key!==exact)) continue;
    const old=map.get(key);
    if (!old) {map.set(key,row); continue;}
    if (!row.extra?.slug || old.extra?.slug) continue;
    // Keep the database detail URL. A variant suffix must survive link-only dispatch.
    const slug=row.extra.slug;
    if (codeKey(baseCode(slug))!==key || !/^[\w-]+$/.test(slug)) continue;
    old.extra.slug=slug;
    old.link+='#edition='+slug;old.id=old.link;
    if (slug!==baseCode(slug)) {
      old.title=(slug.endsWith('-chinese-subtitle')?'[中字] ':'[无码] ')+old.title;
    }
    if (row.durationText) old.durationText=row.durationText;
    if (!old.posterPath) old.posterPath=old.imgSrc=old.coverUrl=row.posterPath;
  }
  return Array.from(map.values());
}
async function combinedSearch(params) {
  const q=pickKeyword(params);
  if (!q || /^\.{1,2}$/.test(q)) return [];
  const page=Math.max(1,parseInt(params.page,10)||1);
  const key=codeKey(q),exact=/^(?:[A-Z]{2,12}|FC2-PPV)-\d{2,8}$/.test(key)?key:'';
  if (exact && page>1) return [];
  if (exact && recentByCode.has(exact)) return [recentByCode.get(exact)];
  // An exact code has its own canonical detail page; never wait for /search first.
  if (exact) {
    const direct=await exactFallback(exact);
    if (direct.length) return direct;
  }
  const [db,feed]=await Promise.all([
    fetchJavList(JAVDB_BASE_URL+'/search?q='+encodeURIComponent(exact||q)+'&f=all&page='+page),
    catalogSearch({keyword:exact||q,page}).catch(()=>[])
  ]);
  const hits=mergeCatalogs(db,feed,exact);
  return hits;
}
async function browse(p,fn) {
  const v=p.genreId||p.tagId||p.peopleId||p.actressId||p.makerId||p.seriesId||p.directorId||p.id||p.link||p.keyword||'';
  if (chipPath(v)) return catalogList({path:chipPath(v),page:p.page});
  const chip=resolveChipTarget({genreId:v});
  if (chip) {
    const suffix=pageSuffix(p.page).replace('?',chip.url.includes('?')?'&':'?');
    const rows=await fetchJavList(chip.url+suffix);
    if (rows.length || !chip.url.includes('/search?')) return rows;
    return catalogSearch({keyword:chip.label,page:p.page});
  }
  if (p.path==='db:4'||p.path==='db:2') {
    const sub=p.path==='db:4';
    const rows=await fetchJavList(JAVDB_BASE_URL+'/search?q='+encodeURIComponent(sub?'中文字幕':'無碼')+'&f=tag'+pageSuffix(p.page).replace('?','&'));
    return rows.length?rows:catalogList({path:sub?'chinese-subtitle':'uncensored-leak',page:p.page});
  }
  if (fn===databasePage && p.url && !/^https:\/\/javdb\.com\//.test(p.url)) return [];
  return fn(p);
}
async function loadList(p={}) { return indexResults(await browse(p,catalogList)); }
async function loadPage(p={}) { return indexResults(await browse(p,databasePage)); }
async function loadRankings(p={}) { return indexResults(await browse(p,databaseRankings)); }
async function loadMaker(p={}) { return indexResults(await browse(p,databaseMaker)); }
async function searchGlobal(p={}) {
  if (!p) return [];
  return browse(typeof p==='string'?{keyword:p}:p,combinedSearch);
}
async function searchVideos(p={}, page) {
  const input=typeof p==='string' ? {keyword:p,page:page || 1} : p;
  return searchGlobal(input);
}
async function search(p={},page) { return searchVideos(p,page); }

function dbInfo(html) {
  const $=Widget.html.load(html);
  const title=$('h2.title strong').first().text().trim() || $('meta[property="og:title"]').attr('content') || '';
  const poster=($('.video-cover').attr('src') || $('meta[property="og:image"]').attr('content') || '').replace(/^\/\//,'https://');
  const score=scoreText($('.movie-panel-info .panel-block').filter((_,el)=>/評分|评分/.test($(el).text())).first().text());
    let durationFormatted = "";
    let code = "";
    const actors = [];
    const tags = [];
    const staff = [];

    $(".movie-panel-info .panel-block").each((_, block) => {
      const text = $(block).text();
      if (text.includes("時長:") || text.includes("时长:")) {
        durationFormatted = text.replace(/^[^:]+:/, "").trim();
      }
      if (text.includes("番號:") || text.includes("番号:")) {
        code = $(block).find(".value").text().trim();
      }
      if (text.includes("演員:") || text.includes("演员:")) {
        $(block).find("a[href*='/actors/']").each((_, a) => {
          const name = $(a).text().trim();
          const href = $(a).attr("href") || "";
          if (isValidActressName(name) && !isActressNavOrFilterLink(href) && !actors.find(ac => ac.name === name)) {
            actors.push({ name, link: href.startsWith("http") ? href : `https://javdb.com${href}` });
          }
        });
      }
      const staffHit = [
        ["片商:", "maker", "/makers/"],
        ["系列:", "series", "/series/"],
        ["監督:", "director", "/directors/"],
        ["导演:", "director", "/directors/"]
      ].find(pair => text.includes(pair[0]));
      if (staffHit) {
        const $a = $(block).find(`a[href*='${staffHit[2]}']`).first();
        const nm = $a.text().trim();
        const hr = $a.attr("href") || "";
        const idm = hr.match(/\/(?:makers|series|directors)\/([\w\-]+)/);
        if (nm && idm && !staff.find(x => x.id === `${staffHit[1]}:${idm[1]}`)) {
          staff.push({ id: `${staffHit[1]}:${idm[1]}`, title: nm });
        }
      }
      if (text.includes("類別:") || text.includes("类别:") || text.includes("標籤:") || text.includes("标签:")) {
        $(block).find("a").each((_, a) => {
          const name = $(a).text().trim();
          const href = $(a).attr("href") || "";
          if (name && !tags.find(t => t.title === name)) {
            tags.push({title:name, link:`genre:${encodeURIComponent(name)}`});
          }
        });
      }
    });


  const stills=[];
  $('.preview-images a, .tile-images a, a.preview-image').each((_,e)=>{
    const src=($(e).attr('href')||'').replace(/^\/\//,'https://');
    if (src.startsWith('https://')) stills.push(src);
  });
  return {title,poster,score,code:codeKey(code||extractCode(title)),actors,stills,durationFormatted,
    genreItems:buildGenreItems(tags).concat(staff),peoples:actors.map(x=>({title:x.name,id:'actress:'+encodeURIComponent(x.name),role:'主演'}))};
}
function uniqueNames(items) {
  const seen=new Set();
  return items.filter(row=>{if(!row.title || seen.has(row.title)) return false;seen.add(row.title);return true;});
}
async function loadDetail(input) {
  const link=String(typeof input==='string'?input:input?.link||input?.url||input?.id||'').replace(/^\d+\|/,'');
  const db=link.match(/^(https:\/\/javdb\.com\/v\/[\w-]+\/?)(?:#edition=([\w-]+))?$/i);
  if (!db) return catalogDetail(input);
  const html=await readSource(db[1],JAVDB_HEADERS);
  const info=dbInfo(html);
  if (!info.code) { info.poster='';info.title=''; }
  const key=info.code || codeKey(input?.extra?.code) || codeKey(baseCode(db[2]||''));
  const slug=db[2]||input?.extra?.slug||key.toLowerCase();
  const empty={type:'detail',id:link,link,title:info.title||key||'暂无资料',description:'暂无已验证正片'};
  if (!key || codeKey(baseCode(slug))!==key) return empty;
  const film=await catalogDetail(slug);
  const cover=info.poster || film.posterPath;
  const labels=[key,info.score,info.durationFormatted,film.videoUrl?'正片直连':'暂无已验证正片'];
  return {...film,type:'detail',id:link,link,title:info.title||film.title||key,
    imgSrc:cover,coverUrl:cover,posterPath:cover,backdropPath:cover,
    extra:{code:key,slug,score:info.score},description:labels.filter(Boolean).join(' · '),durationText:info.durationFormatted,
    actors:info.actors.length?info.actors:film.actors,
    peoples:uniqueNames([...(film.peoples||[]),...info.peoples]),
    genreItems:uniqueNames([...info.genreItems,...(film.genreItems||[])]),
    backdropPaths:Array.from(new Set([...info.stills,...(film.backdropPaths||[])]))};
}
async function loadResource(p={}) {
  const raw=String(typeof p==='string'?p:p?.link||p?.url||p?.id||'').replace(/^\d+\|/,'');
  if (/^https:\/\/javdb\.com\/v\//.test(raw)) return (await loadDetail(p)).resources||[];
  return catalogResource(p);
}
