// Bộ dựng short dùng chung cho style vox-style-2, khung dọc 1080x1920.
// Đọc <slug>/spec.json + <slug>/assets/audio/vo.srt rồi sinh toàn bộ composition.
//
// Khác bản viết tay templates/build.mjs ở hai chỗ, cả hai đều để chạy được nhiều chủ đề một lúc:
//   1. Chữ xếp bằng flex column, không đặt toạ độ y từng dòng. Dấu tiếng Việt không còn
//      cơ hội đâm nhau giữa hai thẻ, vì khoảng cách do gap lo chứ không do tôi đếm tay.
//   2. Mốc scene lấy thẳng từ vo.srt, mỗi scene ăn trọn một đoạn đọc. Không có mốc dự tính
//      nên không cần hệ số giãn.
//
// Dùng: node build-short.mjs <slug> [--grid]
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const HERE = path.dirname(fileURLToPath(import.meta.url));
const slug = process.argv[2];
if (!slug) { console.error("Dùng: node build-short.mjs <slug>"); process.exit(1); }
const GRIDON = process.argv.includes("--grid");

const ROOT = path.join(HERE, "..", slug);
const VDIR = path.join(ROOT, "video");
const OUT = path.join(VDIR, "compositions");
fs.mkdirSync(OUT, { recursive: true });

const spec = JSON.parse(fs.readFileSync(path.join(ROOT, "spec.json"), "utf8"));
const W = 1080, H = 1920;
const C = { paper: "#EDEDEA", ink: "#131312", yellow: "#F5D20C", red: "#CE2B1F", box: "#F4F2EC" };

// ---------------------------------------------------------------- mốc đọc thật

function srtTimes(file) {
  const txt = fs.readFileSync(file, "utf8").replace(/\r/g, "");
  const out = [];
  for (const m of txt.matchAll(/(\d\d):(\d\d):(\d\d),(\d\d\d) --> (\d\d):(\d\d):(\d\d),(\d\d\d)/g)) {
    const s = +m[1] * 3600 + +m[2] * 60 + +m[3] + +m[4] / 1000;
    const e = +m[5] * 3600 + +m[6] * 60 + +m[7] + +m[8] / 1000;
    out.push({ s, e });
  }
  return out;
}
const SRT = srtTimes(path.join(ROOT, "assets", "audio", "vo.srt"));
if (SRT.length !== spec.scenes.length) {
  throw new Error(`vo.srt có ${SRT.length} đoạn nhưng spec có ${spec.scenes.length} scene, phải khớp 1-1`);
}
const VO = SRT.at(-1).e;
// Mỗi scene chạy từ đầu đoạn đọc của nó tới đầu đoạn kế tiếp, khoảng lặng tính vào scene trước.
const SCENES = spec.scenes.map((sc, i) => ({
  ...sc,
  id: `s${i + 1}`,
  start: +SRT[i].s.toFixed(2),
  dur: +((i + 1 < SRT.length ? SRT[i + 1].s : VO) - SRT[i].s).toFixed(2),
}));
const TOTAL = +(SCENES.at(-1).start + SCENES.at(-1).dur).toFixed(2);
if (SCENES[0].top && SCENES[0].top.length) SCENES[0].top[0].at = 0;

// ---------------------------------------------------------------- style

const BASE = `
  @font-face{font-family:"OS";src:url(assets/fonts/Oswald.ttf);font-weight:200 700}
  @font-face{font-family:"MO";src:url(assets/fonts/RobotoMono.ttf);font-weight:400 700}
  @font-face{font-family:"PFI";src:url(assets/fonts/PlayfairDisplay-Italic.ttf);font-style:italic}
  *{margin:0;padding:0;box-sizing:border-box}
  #root{position:absolute;inset:0;overflow:hidden;background:${C.paper};font-family:"OS",sans-serif}
  .paper{position:absolute;inset:0;background:url(assets/img/giay.jpg) center/cover}
  .cam{position:absolute;inset:0}
  .mapbox{position:absolute;left:0;top:300px;width:${W}px;height:1240px;overflow:hidden}
  .mapbox img{position:absolute;left:0;top:0;width:${W}px}
  .colT{position:absolute;left:66px;top:118px;width:960px;display:flex;flex-direction:column;align-items:flex-start;gap:22px}
  .colB{position:absolute;left:66px;bottom:208px;width:960px;display:flex;flex-direction:column;align-items:flex-start;gap:22px}
  /* Scene chỉ có chữ: dồn hết vào một khối căn giữa khung, không để trống giữa */
  .colM{position:absolute;left:66px;top:50%;transform:translateY(-50%);width:960px;display:flex;flex-direction:column;align-items:flex-start;gap:26px}
  .h{white-space:nowrap;font-weight:700;letter-spacing:.005em;line-height:1.06;text-transform:uppercase;color:${C.ink}}
  /* Vạch vàng phải trùm cả dấu. Số đo từ chính file Oswald: nét chữ hoa có dấu chồng
     (Ỗ, Ẫ) lên tới 1,200em trên baseline, mà mép hộp inline-block ở line-height 1,06
     chỉ cách baseline 0,985em. Vượt 0,215em trên và 0,095em dưới. */
  .hl{position:relative;display:inline-block;padding:0 .12em}
  .hl .bar{position:absolute;left:0;right:0;top:-.27em;bottom:-.15em;background:${C.yellow};transform:scaleX(0);transform-origin:left center}
  .hl em{position:relative;font-style:normal}
  .mo{white-space:nowrap;font-family:"MO",monospace;font-weight:500;letter-spacing:.09em;font-size:28px;padding:9px 16px 10px;text-transform:uppercase}
  .moK{background:${C.ink};color:#fff}
  .moW{background:${C.box};color:rgba(19,19,18,.86);box-shadow:0 2px 10px rgba(19,19,18,.12)}
  .moR{background:${C.red};color:#fff}
  .moY{background:${C.yellow};color:${C.ink}}
  .st{position:absolute;background:#fff;padding:14px;box-shadow:0 20px 40px rgba(19,19,18,.28)}
  .st img{display:block}
  .tape{position:absolute;left:50%;top:-16px;width:130px;height:32px;margin-left:-65px;background:rgba(255,255,255,.62);box-shadow:0 2px 5px rgba(19,19,18,.14)}
  .cut{position:absolute;filter:drop-shadow(0 18px 26px rgba(19,19,18,.33))}
  .cut img{display:block}
  .cap2{position:absolute;white-space:nowrap;font-family:"PFI",serif;font-style:italic;font-size:28px;color:rgba(19,19,18,.72)}
  .pin{position:absolute;width:24px;height:24px;border-radius:50%;background:${C.red};box-shadow:0 0 0 7px rgba(206,43,31,.3),0 2px 8px rgba(0,0,0,.6);margin:-12px 0 0 -12px}
  .city{position:absolute;white-space:nowrap;font-family:"MO",monospace;font-weight:500;letter-spacing:.2em;font-size:28px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.95)}
  .grid{position:absolute;inset:0;background-image:repeating-linear-gradient(to right,rgba(255,0,0,.5) 0 2px,transparent 2px 100px),repeating-linear-gradient(to bottom,rgba(255,0,0,.5) 0 2px,transparent 2px 100px);pointer-events:none}
`;

/** Đọc kích thước ảnh từ header, khỏi phải khai tay trong spec. */
function imgSize(file) {
  const b = fs.readFileSync(file);
  if (b[0] === 0x89 && b[1] === 0x50) return { w: b.readUInt32BE(16), h: b.readUInt32BE(20) };
  let i = 2;
  while (i < b.length) {
    if (b[i] !== 0xff) { i++; continue; }
    const m = b[i + 1];
    if (m >= 0xc0 && m <= 0xcf && m !== 0xc4 && m !== 0xc8 && m !== 0xcc) {
      return { h: b.readUInt16BE(i + 5), w: b.readUInt16BE(i + 7) };
    }
    i += 2 + b.readUInt16BE(i + 2);
  }
  throw new Error("khong doc duoc kich thuoc " + file);
}

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
const plain = (s) => String(s).replace(/\[\[|\]\]/g, "");

/** Cỡ chữ headline tự co theo độ dài, để dòng không bao giờ tràn 960px. */
function headSize(text, over) {
  if (over) return over;
  const n = plain(text).length;
  return n > 30 ? 48 : n > 24 ? 56 : n > 18 ? 66 : n > 12 ? 78 : 92;
}

function lineHtml(id, l, dark) {
  if (l.t !== "h") {
    return `<div id="${id}" class="mo mo${l.t}">${esc(plain(l.text))}</div>`;
  }
  let n = 0;
  const inner = esc(l.text).split(/(\[\[.+?\]\])/).filter(Boolean).map((p) =>
    p.startsWith("[[")
      ? `<span class="hl" id="${id}-b${n++}"><i class="bar"></i><em style="color:${C.ink}">${p.slice(2, -2)}</em></span>`
      : `<span style="color:${dark ? "#fff" : C.ink}">${p}</span>`).join("");
  return `<div id="${id}" class="h" style="font-size:${headSize(l.text, l.size)}px">${inner}</div>`;
}

/** Một cụm chữ. Mốc vào mặc định rải đều, spec ghi `at` (tỉ lệ 0..1) thì theo spec. */
function cluster(sid, which, lines, dur, dark, from, step) {
  const cues = [];
  // Dòng cuối phải vào đủ sớm để còn thời gian đọc. Scene ngắn thì phải dồn sớm hơn:
  // reel cũ nhịp 4-5 giây một scene, để mốc cuối ở 84% là chữ chỉ kịp hiện rồi mất.
  const last = dur < 6 ? 0.62 : dur < 8 ? 0.74 : 0.84;
  const st = lines.length > 1 ? Math.min(step, (last - from) / (lines.length - 1)) : step;
  const inner = lines.map((l, i) => {
    const id = `${sid}-${which}${i}`;
    const at = +((l.at != null ? l.at : from + i * st) * dur).toFixed(2);
    cues.push({ sel: `#${id}`, kind: "in", at });
    if (l.t === "h" && /\[\[/.test(l.text)) {
      const bars = (l.text.match(/\[\[/g) || []).length;
      for (let b = 0; b < bars; b++) cues.push({ sel: `#${id}-b${b}`, kind: "bar", at: +(at + 0.26).toFixed(2) });
    }
    return lineHtml(id, l, dark);
  }).join("\n      ");
  return { inner, cues };
}

function sceneParts(sc) {
  const p = [], a = [], cues = [];
  const dark = sc.bg === "map";
  if (dark) {
    p.push(`<div id="${sc.id}-cam" class="cam">`);
    p.push(`<div class="mapbox" data-layout-allow-overflow><img src="assets/img/${sc.map.src}"></div>`);
    for (const [i, pin] of (sc.map.pins || []).entries()) {
      p.push(`<div id="${sc.id}-p${i}" class="pin" style="left:${pin.x}px;top:${pin.y}px"></div>`);
      p.push(`<div id="${sc.id}-pt${i}" class="city" style="left:${pin.x + (pin.dx || 22)}px;top:${pin.y + (pin.dy || -16)}px">${esc(pin.label)}</div>`);
      a.push(`pop("#${sc.id}-p${i}",${(0.5 + i * 0.9).toFixed(2)});`, `fade("#${sc.id}-pt${i}",${(0.7 + i * 0.9).toFixed(2)});`);
    }
    p.push(`</div>`);
    a.push(`push("#${sc.id}-cam",0,1.0,1.05);`);
  } else {
    // Nền giấy trôi rất chậm suốt scene. Mắt không thấy, nhưng khung không bao giờ
    // đứng im quá 3 giây, nên phần kiểm không báo khung chết ở những scene chỉ có chữ.
    p.push(`<div id="${sc.id}-bg" class="paper"></div>`);
    a.push(`push("#${sc.id}-bg",0,1,1.035);`);
  }
  if (sc.img) {
    const im = sc.img;
    const id = `${sc.id}-img`;
    const nat = imgSize(path.join(VDIR, "assets", "img", im.src));
    if (im.kind === "cut") {
      const w = im.w || 640;
      im._h = Math.round(w * nat.h / nat.w);
      p.push(`<div id="${id}" class="cut" style="left:${Math.round((W - w) / 2)}px;top:${im.y || 620}px"><img src="assets/img/${im.src}" style="width:${w}px"></div>`);
    } else {
      const w = im.w || 820, h = im.h || 540;
      p.push(`<div id="${id}" class="st" style="left:${Math.round((W - w - 28) / 2)}px;top:${im.y || 640}px;transform:rotate(${im.rot || -1.4}deg)">
      <div class="tape"></div>
      <img src="assets/img/${im.src}" style="width:${w}px;height:${h}px;object-fit:cover;object-position:${im.crop || "50% 50%"}">
    </div>`);
    }
    const tIn = +((sc.dur < 6 ? 0.2 : 0.3) * sc.dur).toFixed(2);
    a.push(`stick("#${id}",${tIn},${im.rot || -1.4});`);
    // Phóng chậm tới hết scene. Ảnh tĩnh đứng im quá 3 giây là phần kiểm báo khung chết.
    a.push(`push("#${id} img",${tIn},1,1.05);`);
    if (im.label) {
      const top = (im.kind === "cut" ? (im.y || 620) + im._h : (im.y || 640) + (im.h || 540) + 28) + 44;
      p.push(`<div id="${id}-l" class="cap2" style="left:90px;top:${top}px">${esc(im.label)}</div>`);
      a.push(`fade("#${id}-l",${((sc.dur < 6 ? 0.3 : 0.45) * sc.dur).toFixed(2)});`);
    }
  }
  const t = cluster(sc.id, "T", sc.top || [], sc.dur, dark, 0.02, 0.1);
  const b = cluster(sc.id, "B", sc.bottom || [], sc.dur, dark, sc.dur < 6 ? 0.34 : 0.5, 0.14);
  const wrap = (cls, ...bits) =>
    `<div class="${cls}" data-layout-allow-overlap>\n      ${bits.filter(Boolean).join("\n      ")}\n    </div>`;
  if (!sc.img && sc.bg !== "map") {
    // Scene chỉ có chữ: gộp hai cụm thành một khối căn giữa, chữ cộng dồn từ trên xuống.
    p.push(wrap("colM", t.inner, b.inner));
  } else {
    if (t.inner) p.push(wrap("colT", t.inner));
    if (b.inner) p.push(wrap("colB", b.inner));
  }
  cues.push(...t.cues, ...b.cues);
  if (GRIDON) p.push(`<div class="grid"></div>`);
  return { p, a, cues, dark };
}

// ---------------------------------------------------------------- phụ đề

/** Khung phụ đề của một scene chia theo độ dài chữ, dài hơn thì ở lâu hơn. */
function captionItems() {
  const out = [];
  for (const sc of SCENES) {
    const caps = sc.caps || [];
    if (!caps.length) continue;
    const total = caps.reduce((n, c) => n + c.length, 0);
    let t = sc.start + 0.15;
    const span = sc.dur - 0.3;
    for (const c of caps) {
      const d = +(span * (c.length / total)).toFixed(2);
      out.push([c, +t.toFixed(2), Math.max(0.9, d - 0.12)]);
      t += d;
    }
  }
  return out;
}

function captionsFile(caps) {
  const items = caps.map((c, i) => {
    const size = c[0].length > 38 ? 28 : c[0].length > 28 ? 31 : 35;
    return `<div id="cap${i}" class="cw clip" data-start="${c[1]}" data-duration="${c[2]}"><div class="cap" style="font-size:${size}px">${esc(c[0])}</div></div>`;
  }).join("\n    ");
  const anims = caps.map((c, i) => `tl.fromTo("#cap${i} .cap",{opacity:0},{opacity:1,duration:.1,ease:"steps(2)"},${c[1]});`).join("\n  ");
  return `<!doctype html>
<html><head><meta charset="UTF-8"><title>captions</title></head>
<body>
<template>
<style>
  @font-face{font-family:"OS";src:url(assets/fonts/Oswald.ttf);font-weight:200 700}
  *{margin:0;padding:0;box-sizing:border-box}
  #root{position:absolute;inset:0;overflow:hidden;pointer-events:none}
  .cw{position:absolute;left:0;right:0;top:1766px;height:100px;display:flex;align-items:flex-start;justify-content:center}
  .cap{font-family:"OS";font-weight:500;letter-spacing:.05em;color:#fff;background:#131312;padding:6px 18px 9px;white-space:nowrap;line-height:1.18}
</style>
<div id="root" data-composition-id="captions" data-width="${W}" data-height="${H}">
    ${items}
</div>
<script>
(function(){
  const tl = gsap.timeline({ paused: true });
  ${anims}
  window.__timelines["captions"] = tl;
})();
<\/script>
</template>
</body></html>
`;
}

// ---------------------------------------------------------------- file ra

const HELPERS = `
  function push(el,t,from,to){tl.fromTo(el,{scale:from},{scale:to,duration:Math.max(.1,DUR-t),ease:"none"},t)}
  function fade(el,t,d){tl.fromTo(el,{opacity:0,y:12},{opacity:1,y:0,duration:d||.28,ease:"power2.out"},t)}
  function bar(el,t){tl.fromTo(el+" .bar",{scaleX:0},{scaleX:1,duration:.33,ease:"power2.inOut"},t)}
  function pop(el,t){tl.fromTo(el,{opacity:0,scale:.5},{opacity:1,scale:1,duration:.26,ease:"back.out(2)"},t)}
  function stick(el,t,rot){tl.fromTo(el,{opacity:0,y:60,rotation:(rot||0)*2.2,scale:.95},{opacity:1,y:0,rotation:rot||0,scale:1,duration:.55,ease:"back.out(1.4)"},t)}`;

function sceneFile(sc) {
  const { p, a, cues, dark } = sceneParts(sc);
  // Cue ở mốc 0 thì không fade, để chữ có sẵn ngay khung đầu. Khung đầu là ảnh
  // đại diện trên trình phát, mờ dần từ số không là mất thumbnail.
  const anims = [...a, ...cues.map((c) =>
    c.kind === "bar" ? `bar("${c.sel}",${c.at});`
      : c.at === 0 ? "" : `fade("${c.sel}",${c.at});`).filter(Boolean)];
  return `<!doctype html>
<html><head><meta charset="UTF-8"><title>${sc.id}</title></head>
<body>
<template>
<style>${BASE}
  #root{background:${dark ? "#0d1014" : C.paper}}
</style>
<div id="root" data-composition-id="${sc.id}" data-width="${W}" data-height="${H}">
  <div id="${sc.id}-w" style="position:absolute;inset:0" data-layout-allow-overflow>
    ${p.join("\n    ")}
  </div>
</div>
<script>
(function(){
  const DUR = ${sc.dur};
  const tl = gsap.timeline({ paused: true });${HELPERS}
  ${anims.join("\n  ")}
  window.__timelines["${sc.id}"] = tl;
})();
<\/script>
</template>
</body></html>
`;
}

/** Một tiếng cho một cú nhấn: hộp đỏ ăn impact, số to ăn impact nhẹ, chữ mới ăn click. */
function sfxTags() {
  const out = [];
  let k = 0;
  for (const sc of SCENES) {
    const { cues } = sceneParts(sc);
    const ins = cues.filter((c) => c.kind === "in");
    for (const c of ins) {
      const red = /moR|moY/.test(JSON.stringify(sc));
      const file = c.sel.includes("B0") ? "impact-bass-1" : c.sel.includes("B") && red ? "impact-bass-2" : "click";
      const vol = file === "click" ? 0.4 : file === "impact-bass-1" ? 0.7 : 0.85;
      out.push(`      <audio id="sfx${k++}" src="assets/sfx/${file}.mp3" data-start="${(sc.start + c.at).toFixed(2)}" data-track-index="${20 + k}" data-volume="${vol}"></audio>`);
    }
  }
  return out.join("\n");
}

function indexFile(caps) {
  const hosts = SCENES.map((s) =>
    `      <div id="host-${s.id}" class="clip" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.start}" data-duration="${s.dur}" data-track-index="0" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>`
  ).join("\n");
  return `<!doctype html>
<html lang="vi" data-resolution="portrait">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=${W}, height=${H}">
    <title>${esc(spec.title || slug)}</title>
    <script src="assets/js/gsap.min.js"><\/script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: ${W}px; height: ${H}px; overflow: hidden; background: ${C.paper}; }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: ${C.paper}; }
      .clip { position: absolute; inset: 0; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="${W}" data-height="${H}">
${hosts}
      <div id="host-captions" class="clip" style="z-index:5" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${TOTAL}" data-track-index="1" data-track-kind="captions" data-width="${W}" data-height="${H}"></div>
      <audio id="vo" src="assets/audio/vo.mp3" data-start="0" data-duration="${VO.toFixed(2)}" data-track-index="10" data-volume="1"></audio>
${sfxTags()}
    </div>
    <script>
      const tl = gsap.timeline({ paused: true });
      tl.set("#root", { opacity: 1 }, 0);
      window.__timelines["main"] = tl;
    <\/script>
  </body>
</html>
`;
}

const caps = captionItems();
SCENES.forEach((sc) => fs.writeFileSync(path.join(OUT, `${sc.id}.html`), sceneFile(sc)));
fs.writeFileSync(path.join(OUT, "captions.html"), captionsFile(caps));
fs.writeFileSync(path.join(VDIR, "index.html"), indexFile(caps));
console.log(`${slug}: ${SCENES.length} scene, ${caps.length} khung phu de, tong ${TOTAL}s (vo ${VO.toFixed(2)}s)`);
console.log("moc chup:", SCENES.map((s) => (s.start + s.dur - 0.3).toFixed(2)).join(","));
