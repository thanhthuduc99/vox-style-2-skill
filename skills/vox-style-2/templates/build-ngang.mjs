// Hai Bà Trưng, bản YouTube dài 16:9, style vox-2.
// Bảy khung mẫu để duyệt bố cục, chưa phải video hoàn chỉnh.
// Ngữ pháp hình lấy từ video dài của kênh "Sử Hiểu - Không Phải Nhớ":
// giấy nhàu trắng, chữ in hoa đen có vạch vàng quét từ trái sang, hộp mono cho
// nhãn tra được, hộp đỏ một lần mỗi nhịp, bản đồ vệ tinh tối tràn khung.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, "compositions");
fs.mkdirSync(OUT, { recursive: true });

const W = 1920, H = 1080;
const C = { paper: "#EDEDEA", ink: "#131312", yellow: "#F5D20C", red: "#CE2B1F", box: "#F4F2EC" };
const GRID = process.env.GRID ? `<div class="grid"></div>` : "";

// Toạ độ đo trên map-bac.jpg bằng tools/geo.py (bounds Template:Location map Vietnam).
const P = {
  meLinh: [417, 476], langBac: [462, 522], hopPho: [1611, 369],
  camKhe: [269, 433], hatMon: [340, 504], luyLau: [533, 522], cuuChan: [438, 964],
};
// Vùng đồng bằng sông Hồng, vẽ áng chừng để gắn nhãn GIAO CHỈ.
const GIAO_CHI = "260,430 420,390 556,448 650,538 640,640 545,700 470,788 380,690 290,556";

const SCENES = [
  { id: "s0", dur: 5.5, kind: "paper" },
  { id: "s1", dur: 5.0, kind: "map" },
  { id: "s2", dur: 4.5, kind: "paper" },
  { id: "s3", dur: 5.0, kind: "paper" },
  { id: "s4", dur: 5.5, kind: "paper" },
  { id: "s5", dur: 5.0, kind: "map" },
  { id: "s6", dur: 4.5, kind: "paper" },
  { id: "s7", dur: 3.5, kind: "paper" },
];
let t = 0;
for (const s of SCENES) { s.start = +t.toFixed(2); t += s.dur; }
const TOTAL = +t.toFixed(2);

const BASE = `
  @font-face{font-family:"OS";src:url(assets/fonts/Oswald.ttf);font-weight:200 700}
  @font-face{font-family:"MO";src:url(assets/fonts/RobotoMono.ttf);font-weight:400 700}
  @font-face{font-family:"PFI";src:url(assets/fonts/PlayfairDisplay-Italic.ttf);font-style:italic}
  *{margin:0;padding:0;box-sizing:border-box}
  #root{position:absolute;inset:0;overflow:hidden;background:${C.paper};font-family:"OS",sans-serif}
  .paper{position:absolute;inset:0;background:url(assets/img/giay.jpg) center/cover}
  .cam{position:absolute;inset:0}
  .mapfull{position:absolute;inset:0;overflow:hidden}
  .mapfull img{position:absolute;left:0;top:0;width:${W}px}
  /* cột chữ: headline trên, nhãn mono căn phải dưới nó, đúng như video gốc */
  .col{position:absolute;display:flex;flex-direction:column;align-items:flex-end;gap:22px}
  .h{white-space:nowrap;font-weight:700;letter-spacing:.005em;line-height:1.06;text-transform:uppercase;color:${C.ink}}
  .hl{position:relative;display:inline-block;padding:0 10px}
  /* Vạch vàng phải trùm hết dấu. Chữ hoa tiếng Việt có dấu chồng (Ế, Ộ, Ằ) nhô lên quá
     thân chữ, và dấu nặng thụt xuống dưới đường chân. Cắt sát mép chữ là mất dấu. */
  .hl .bar{position:absolute;left:0;right:0;top:-.27em;bottom:-.15em;background:${C.yellow};transform:scaleX(0);transform-origin:left center}
  .hl em{position:relative;font-style:normal;color:${C.ink}}
  /* ba loại nhãn mono: hộp đen, hộp trắng, hộp đỏ */
  .mo{white-space:nowrap;font-family:"MO",monospace;font-weight:500;letter-spacing:.1em;font-size:28px;padding:9px 18px 10px;text-transform:uppercase}
  .moK{background:${C.ink};color:#fff}
  .moW{background:${C.box};color:rgba(19,19,18,.86);box-shadow:0 2px 10px rgba(19,19,18,.12)}
  .moR{background:${C.red};color:#fff}
  .moY{background:${C.yellow};color:${C.ink}}
  /* ảnh tư liệu dán kiểu sticker, có mẩu băng dính */
  .st{position:absolute;background:#fff;padding:14px;box-shadow:0 20px 40px rgba(19,19,18,.28)}
  .st img{display:block}
  .tape{position:absolute;left:50%;top:-16px;width:118px;height:30px;margin-left:-59px;background:rgba(255,255,255,.62);box-shadow:0 2px 5px rgba(19,19,18,.14)}
  .cut{position:absolute;filter:drop-shadow(0 18px 26px rgba(19,19,18,.33))}
  .cut img{display:block}
  .cap2{position:absolute;white-space:nowrap;font-family:"PFI",serif;font-style:italic;font-size:28px;color:rgba(19,19,18,.72)}
  /* bản đồ */
  .pin{position:absolute;width:26px;height:26px;border-radius:50%;background:${C.red};box-shadow:0 0 0 7px rgba(206,43,31,.3),0 2px 8px rgba(0,0,0,.6);margin:-13px 0 0 -13px}
  .city{position:absolute;white-space:nowrap;font-family:"MO",monospace;font-weight:500;letter-spacing:.22em;font-size:28px;color:#fff;text-shadow:0 2px 10px rgba(0,0,0,.95)}
  svg.ov{position:absolute;left:0;top:0;width:${W}px;height:${H}px;overflow:visible;pointer-events:none}
  .route{fill:none;stroke:${C.red};stroke-width:7;stroke-linecap:round}
  .zone{fill:rgba(206,43,31,.34);stroke:#fff;stroke-width:3}
  .grid{position:absolute;inset:0;background-image:repeating-linear-gradient(to right,rgba(255,0,0,.5) 0 2px,transparent 2px 100px),repeating-linear-gradient(to bottom,rgba(255,0,0,.5) 0 2px,transparent 2px 100px);pointer-events:none}
`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Dòng headline. Phần trong [[ ]] có vạch vàng quét từ trái sang. */
function headHtml(id, text, size, dark) {
  let n = 0;
  const html = esc(text).split(/(\[\[.+?\]\])/).filter(Boolean).map((p) => {
    if (!p.startsWith("[[")) return `<span style="color:${dark ? "#fff" : C.ink}">${p}</span>`;
    return `<span class="hl" id="${id}-b${n++}"><i class="bar"></i><em>${p.slice(2, -2)}</em></span>`;
  }).join("");
  return { html: `<div id="${id}" class="h" style="font-size:${size}px">${html}</div>`, bars: n };
}

/** Cột chữ đặt tại (x, y), headline rồi các nhãn mono căn phải bên dưới. */
function col(id, x, y, lines, dark) {
  const p = [], cues = [];
  const inner = lines.map((l, i) => {
    const eid = `${id}-${i}`;
    if (l.t === "h") {
      const { html, bars } = headHtml(eid, l.text, l.size || 62, dark);
      for (let b = 0; b < bars; b++) cues.push({ sel: `#${eid}-b${b}`, kind: "bar", at: l.at + 0.26 });
      cues.push({ sel: `#${eid}`, kind: "in", at: l.at });
      return html;
    }
    cues.push({ sel: `#${eid}`, kind: "in", at: l.at });
    return `<div id="${eid}" class="mo mo${l.t}">${esc(l.text)}</div>`;
  }).join("\n      ");
  p.push(`<div class="col" style="left:${x}px;top:${y}px" data-layout-allow-overlap>\n      ${inner}\n    </div>`);
  return { p, cues };
}

function sticker(id, src, x, y, w, h, crop, rot, lbl) {
  const s = `<div id="${id}" class="st" style="left:${x}px;top:${y}px;transform:rotate(${rot}deg)">
      <div class="tape"></div>
      <img src="assets/img/${src}" style="width:${w}px;height:${h}px;object-fit:cover;object-position:${crop}">
    </div>`;
  return s + (lbl ? `\n    <div id="${id}-l" class="cap2" style="left:${x + 6}px;top:${y + h + 44}px">${esc(lbl)}</div>` : "");
}

function cutout(id, src, x, y, w) {
  return `<div id="${id}" class="cut" style="left:${x}px;top:${y}px"><img src="assets/img/${src}" style="width:${w}px"></div>`;
}

function pin(id, p, label, dx = 22, dy = -16) {
  return `<div id="${id}" class="pin" style="left:${p[0]}px;top:${p[1]}px"></div>
    <div id="${id}-t" class="city" style="left:${p[0] + dx}px;top:${p[1] + dy}px">${esc(label)}</div>`;
}

// ---------------------------------------------------------------- các khung

function s0() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  const c = col("s0-c", 120, 300, [
    { t: "h", text: "MÙA XUÂN NĂM 42, Ở [[LÃNG BẠC]]", size: 60, at: 0.3 },
    { t: "W", text: "NGẨNG ĐẦU NHÌN THÌ THẤY CON DIỀU HÂU", at: 1.4 },
    { t: "W", text: "ĐANG BAY RƠI LẢ TẢ XUỐNG NƯỚC", at: 1.9 },
    { t: "K", text: "HẬU HÁN THƯ Q.24 · LỜI MÃ VIỆN KỂ LẠI", at: 2.9 },
  ]);
  p.push(...c.p);
  return { p, a, cues: c.cues };
}

function s1() {
  const p = [], a = [];
  p.push(`<div id="s1-cam" class="cam">`);
  p.push(`<div class="mapfull" data-layout-allow-overflow><img src="assets/img/map-bac.jpg"></div>`);
  p.push(`<svg class="ov"><polygon id="s1-z" class="zone" points="${GIAO_CHI}" opacity="0"/></svg>`);
  p.push(`<div id="s1-gc" class="city" style="left:300px;top:610px;font-size:30px">GIAO CHỈ</div>`);
  p.push(`<div id="s1-cc" class="city" style="left:470px;top:948px">CỬU CHÂN</div>`);
  p.push(pin("s1-ml", P.meLinh, "MÊ LINH"));
  p.push(`</div>${GRID}`);
  a.push(`push("#s1-cam",0,1.0,1.05);`);
  a.push(`fade("#s1-z",.6,.7);`, `fade("#s1-gc",1.1);`, `fade("#s1-cc",1.6);`);
  a.push(`pop("#s1-ml",2.4);`, `fade("#s1-ml-t",2.6);`);
  const c = col("s1-c", 120, 110, [
    { t: "h", text: "NĂM 40, ĐẤT NÀY LÀ [[QUẬN CỦA NHÀ HÁN]]", size: 58, at: 3.2 },
    { t: "K", text: "GIAO CHỈ · CỬU CHÂN · NHẬT NAM", at: 3.9 },
  ], true);
  p.push(...c.p);
  return { p, a, cues: c.cues, dark: true };
}

function s2() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(cutout("s2-img", "cut-trung-trac.png", 160, 200, 400));
  a.push(`stick("#s2-img",1.4,-1.5);`);
  p.push(`<div id="s2-l" class="cap2" style="left:176px;top:1032px">tượng Trưng Trắc ở chùa Giác Hải, dựng thời nay</div>`);
  a.push(`fade("#s2-l",2.2);`);
  const c = col("s2-c", 700, 190, [
    { t: "h", text: "HAI CHỊ EM CON", size: 64, at: 0.2 },
    { t: "h", text: "[[LẠC TƯỚNG MÊ LINH]]", size: 64, at: 0.55 },
    { t: "K", text: "LẠC TƯỚNG: THỦ LĨNH BẢN ĐỊA, CHA TRUYỀN CON NỐI", at: 1.5 },
    { t: "W", text: "NHÀ HÁN GIỮ NGUYÊN LỚP NÀY HƠN TRĂM NĂM", at: 2.4 },
  ]);
  p.push(...c.p);
  return { p, a, cues: c.cues };
}

function s3() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(sticker("s3-img", "hau-han-thu.jpg", 130, 300, 560, 690, "50% 30%", 1.4,
    "Hậu Hán thư, bản khắc đời Tống"));
  a.push(`stick("#s3-img",0.4,1.4);`, `fade("#s3-img-l",1.2);`);
  const c = col("s3-c", 790, 170, [
    { t: "h", text: "CHỒNG BÀ CÓ [[BỊ GIẾT]] KHÔNG?", size: 56, at: 0.9 },
    { t: "W", text: "GIAO CHÂU NGOẠI VỰC KÝ: DẪN THI DẤY GIẶC", at: 1.8 },
    { t: "K", text: "HẬU HÁN THƯ: KHÔNG CHÉP CHUYỆN CHỒNG CHẾT", at: 2.5 },
    { t: "R", text: "TOÀN THƯ 1479 MỚI CHÉP TÔ ĐỊNH GIẾT", at: 3.4 },
  ]);
  p.push(...c.p);
  return { p, a, cues: c.cues };
}

function s4() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(cutout("s4-cut", "cut-linh-han.png", 1470, 180, 290));
  a.push(`stick("#s4-cut",1.6,1.8);`);
  p.push(`<div id="s4-l" class="cap2" style="left:1406px;top:1002px">tượng lính Hán, mộ Dương Gia Loan</div>`);
  a.push(`fade("#s4-l",2.4);`);
  const c = col("s4-c", 120, 300, [
    { t: "h", text: "[[65 THÀNH]]", size: 170, at: 0.3 },
    { t: "K", text: "HẬU HÁN THƯ Q.86 · 65 THÀNH", at: 1.3 },
    { t: "K", text: "HẬU HÁN THƯ Q.24 · HƠN 60 THÀNH", at: 1.9 },
    { t: "K", text: "HẬU HÁN THƯ Q.1 HẠ · KHÔNG CHÉP SỐ", at: 2.5 },
    { t: "Y", text: "→ BA QUYỂN, MỘT BỘ SÁCH, MỘT TÁC GIẢ", at: 3.3 },
  ]);
  p.push(...c.p);
  return { p, a, cues: c.cues };
}

function s5() {
  const p = [], a = [];
  p.push(`<div id="s5-cam" class="cam">`);
  p.push(`<div class="mapfull" data-layout-allow-overflow><img src="assets/img/map-bac.jpg"></div>`);
  const [hx, hy] = P.hopPho, [lx, ly] = P.langBac;
  p.push(`<svg class="ov"><path id="s5-r" class="route" d="M ${hx} ${hy} C ${hx - 300} ${hy + 190}, ${lx + 420} ${ly - 60}, ${lx} ${ly}" stroke-dasharray="1500" stroke-dashoffset="1500"/></svg>`);
  p.push(pin("s5-hp", P.hopPho, "HỢP PHỐ", -230, -16));
  p.push(pin("s5-lb", P.langBac, "LÃNG BẠC"));
  p.push(`</div>${GRID}`);
  a.push(`push("#s5-cam",0,1.04,1.1);`);
  a.push(`pop("#s5-hp",.5);`, `fade("#s5-hp-t",.7);`);
  a.push(`draw("#s5-r",1.3,1.9,1500);`, `pop("#s5-lb",3.1);`, `fade("#s5-lb-t",3.3);`);
  const c = col("s5-c", 120, 110, [
    { t: "h", text: "NĂM 42, [[MÃ VIỆN]] XUẤT QUÂN", size: 58, at: 3.7 },
    { t: "K", text: "PHỤC BA TƯỚNG QUÂN · 58 TUỔI", at: 4.3 },
  ], true);
  p.push(...c.p);
  return { p, a, cues: c.cues, dark: true };
}

function s6() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(cutout("s6-cut", "cut-ma-vien.png", 150, 330, 600));
  a.push(`stick("#s6-cut",0.3,-1.2);`);
  p.push(`<div id="s6-cl" class="cap2" style="left:166px;top:900px">tượng Mã Viện ở núi Phục Ba, Quế Lâm</div>`);
  a.push(`fade("#s6-cl",1.1);`);
  const c = col("s6-c", 790, 230, [
    { t: "h", text: "ÔNG TA KHÔNG ĐÁNH NGAY", size: 56, at: 0.8 },
    { t: "h", text: "ÔNG TA [[LÀM ĐƯỜNG]]", size: 56, at: 1.5 },
    { t: "W", text: "ĐÀO SÔNG, MỞ ĐƯỜNG, DỰNG KHO LƯƠNG", at: 2.4 },
    { t: "R", text: "ĐÁNH MỘT NĂM, CHUẨN BỊ CŨNG MỘT NĂM", at: 3.3 },
  ]);
  p.push(...c.p);
  return { p, a, cues: c.cues };
}

function s7() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  const c = col("s7-c", 120, 420, [
    { t: "h", text: "[[BA NĂM]] LÀM VUA", size: 128, at: 0.3 },
    { t: "K", text: "PHẦN 3 · NĂM 40 ĐẾN NĂM 43", at: 1.4 },
  ]);
  p.push(...c.p);
  return { p, a, cues: c.cues };
}

const B = { s0, s1, s2, s3, s4, s5, s6, s7 };

function sceneFile(s) {
  const { p, a, cues, dark } = B[s.id]();
  const anims = [...a, ...cues.map((c) =>
    c.kind === "bar" ? `bar("${c.sel}",${c.at});` : `fade("${c.sel}",${c.at});`)];
  return `<!doctype html>
<html><head><meta charset="UTF-8"><title>${s.id}</title></head>
<body>
<template>
<style>${BASE}
  #root{background:${dark ? "#0d1014" : C.paper}}
</style>
<div id="root" data-composition-id="${s.id}" data-width="${W}" data-height="${H}">
  <div id="${s.id}-w" class="abs" style="position:absolute;inset:0" data-layout-allow-overflow>
    ${p.join("\n    ")}
  </div>
</div>
<script>
(function(){
  const DUR = ${s.dur};
  const tl = gsap.timeline({ paused: true });
  function push(el,t,from,to){tl.fromTo(el,{scale:from},{scale:to,duration:Math.max(.1,DUR-t),ease:"none"},t)}
  function fade(el,t,d){tl.fromTo(el,{opacity:0,y:10},{opacity:1,y:0,duration:d||.26,ease:"power2.out"},t)}
  // Vạch vàng quét từ trái sang, đo từ video gốc: 0,33 giây, power2.inOut.
  function bar(el,t){tl.fromTo(el+" .bar",{scaleX:0},{scaleX:1,duration:.33,ease:"power2.inOut"},t)}
  function pop(el,t){tl.fromTo(el,{opacity:0,scale:.5},{opacity:1,scale:1,duration:.26,ease:"back.out(2)"},t)}
  function stick(el,t,rot){tl.fromTo(el,{opacity:0,y:60,rotation:(rot||0)*2.2,scale:.95},{opacity:1,y:0,rotation:rot||0,scale:1,duration:.55,ease:"back.out(1.4)"},t)}
  function draw(el,t,d,len){tl.fromTo(el,{strokeDashoffset:len},{strokeDashoffset:0,duration:d,ease:"power1.inOut"},t)}
  ${anims.join("\n  ")}
  window.__timelines["${s.id}"] = tl;
})();
<\/script>
</template>
</body></html>
`;
}

function indexFile() {
  const hosts = SCENES.map((s) =>
    `      <div id="host-${s.id}" class="clip" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.start}" data-duration="${s.dur}" data-track-index="0" data-track-kind="graphics" data-width="${W}" data-height="${H}"></div>`
  ).join("\n");
  return `<!doctype html>
<html lang="vi" data-resolution="landscape">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=${W}, height=${H}">
    <title>Hai Bà Trưng · bản dài</title>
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

/** Font nhúng base64. Mở preview bằng file:// thì Chrome chặn @font-face đọc từ đĩa,
 *  chữ sẽ rơi về font hệ thống và sai hết bố cục. */
function fontB64(file) {
  return fs.readFileSync(path.join(DIR, "assets", "fonts", file)).toString("base64");
}

/** Trang xem thử: mọi cảnh nằm chung một trang, chạy bằng một đồng hồ, có thanh tua.
 *  Dùng để soi nhịp trước khi render, không phải bản giao. */
function previewFile() {
  const stages = SCENES.map((s) => {
    const { p, dark } = B[s.id]();
    return `<div class="stage" id="st-${s.id}" style="background:${dark ? "#0d1014" : C.paper}">\n      ${p.join("\n      ")}\n    </div>`;
  }).join("\n");
  const tls = SCENES.map((s) => {
    const { a, cues } = B[s.id]();
    const anims = [...a, ...cues.map((c) =>
      c.kind === "bar" ? `bar("${c.sel}",${c.at});` : `fade("${c.sel}",${c.at});`)];
    return `mk("${s.id}", ${s.dur}, function(tl, DUR, push, fade, bar, pop, stick, draw){\n    ${anims.join("\n    ")}\n  });`;
  }).join("\n  ");
  const marks = JSON.stringify(SCENES.map((s) => ({ id: s.id, start: s.start, dur: s.dur })));
  const css = BASE.replace(/@font-face\{[^}]*\}/g, "");
  return `<!doctype html>
<html lang="vi">
<head>
<meta charset="UTF-8">
<title>Hai Bà Trưng · xem nhịp</title>
<style>
  @font-face{font-family:"OS";src:url(data:font/ttf;base64,${fontB64("Oswald.ttf")}) format("truetype");font-weight:200 700}
  @font-face{font-family:"MO";src:url(data:font/ttf;base64,${fontB64("RobotoMono.ttf")}) format("truetype");font-weight:400 700}
  @font-face{font-family:"PFI";src:url(data:font/ttf;base64,${fontB64("PlayfairDisplay-Italic.ttf")}) format("truetype");font-style:italic}
${css}
  html,body{margin:0;height:100%;background:#15161a;overflow:hidden;font-family:"MO",monospace}
  #wrap{position:absolute;left:0;right:0;top:0;bottom:92px;overflow:hidden}
  #world{position:absolute;left:0;top:0;width:${W}px;height:${H}px;transform-origin:top left;box-shadow:0 0 0 1px #333}
  .stage{position:absolute;inset:0;overflow:hidden;font-family:"OS",sans-serif;display:none}
  #bar{position:absolute;left:0;right:0;bottom:0;height:92px;background:#1d1f24;color:#e8e6e0;
       display:flex;align-items:center;gap:16px;padding:0 18px;border-top:1px solid #33363d}
  button{font-family:"MO",monospace;font-size:13px;letter-spacing:.1em;text-transform:uppercase;
         background:#2b2e36;color:#e8e6e0;border:1px solid #434751;padding:10px 16px;cursor:pointer}
  button:hover{background:#363a44}
  button.on{background:#F5D20C;color:#131312;border-color:#F5D20C}
  #seek{flex:1;accent-color:#CE2B1F;height:26px}
  .ro{font-size:13px;letter-spacing:.08em;white-space:nowrap;color:#a8acb5}
  .ro b{color:#F5D20C;font-weight:500}
  #chips{display:flex;gap:6px}
  #chips button{padding:8px 10px;font-size:12px}
</style>
</head>
<body>
<div id="wrap"><div id="world">
${stages}
</div></div>
<div id="bar">
  <button id="play">dừng</button>
  <input id="seek" type="range" min="0" max="${TOTAL}" step="0.01" value="0">
  <div class="ro"><b id="tnow">0.0</b> / ${TOTAL}s</div>
  <div class="ro">cảnh <b id="snow">-</b></div>
  <div id="chips"></div>
  <button id="sp">1x</button>
</div>
<script src="assets/js/gsap.min.js"><\/script>
<script>
const SC = ${marks}, TOTAL = ${TOTAL}, TL = {};
function mk(id, DUR, body){
  const tl = gsap.timeline({paused:true});
  function push(el,t,from,to){tl.fromTo(el,{scale:from},{scale:to,duration:Math.max(.1,DUR-t),ease:"none"},t)}
  function fade(el,t,d){tl.fromTo(el,{opacity:0,y:10},{opacity:1,y:0,duration:d||.26,ease:"power2.out"},t)}
  function bar(el,t){tl.fromTo(el+" .bar",{scaleX:0},{scaleX:1,duration:.33,ease:"power2.inOut"},t)}
  function pop(el,t){tl.fromTo(el,{opacity:0,scale:.5},{opacity:1,scale:1,duration:.26,ease:"back.out(2)"},t)}
  function stick(el,t,rot){tl.fromTo(el,{opacity:0,y:60,rotation:(rot||0)*2.2,scale:.95},{opacity:1,y:0,rotation:rot||0,scale:1,duration:.55,ease:"back.out(1.4)"},t)}
  function draw(el,t,d,len){tl.fromTo(el,{strokeDashoffset:len},{strokeDashoffset:0,duration:d,ease:"power1.inOut"},t)}
  body(tl, DUR, push, fade, bar, pop, stick, draw);
  TL[id] = tl;
}
  ${tls}

const world = document.getElementById("world"), wrap = document.getElementById("wrap");
function fit(){
  const k = Math.min(wrap.clientWidth / ${W}, wrap.clientHeight / ${H});
  world.style.transform = "scale(" + k + ") translate(" + ((wrap.clientWidth / k - ${W}) / 2) + "px,"
    + ((wrap.clientHeight / k - ${H}) / 2) + "px)";
}
addEventListener("resize", fit); fit();

let t = 0, playing = true, speed = 1, last = performance.now();
const seek = document.getElementById("seek"), tnow = document.getElementById("tnow"),
      snow = document.getElementById("snow"), playBtn = document.getElementById("play"),
      spBtn = document.getElementById("sp");
const chips = document.getElementById("chips");
SC.forEach((s) => {
  const b = document.createElement("button");
  b.textContent = s.id;
  b.onclick = () => { t = s.start + 0.001; render(); };
  chips.appendChild(b);
});
function render(){
  SC.forEach((s) => {
    const on = t >= s.start && t < s.start + s.dur;
    const el = document.getElementById("st-" + s.id);
    el.style.display = on ? "block" : "none";
    if (on) { TL[s.id].time(Math.min(t - s.start, s.dur)); snow.textContent = s.id; }
  });
  seek.value = t; tnow.textContent = t.toFixed(1);
}
function loop(now){
  const dt = (now - last) / 1000; last = now;
  if (playing) { t += dt * speed; if (t >= TOTAL) t = 0; render(); }
  requestAnimationFrame(loop);
}
seek.oninput = () => { t = +seek.value; render(); };
playBtn.onclick = () => { playing = !playing; playBtn.textContent = playing ? "dừng" : "phát"; playBtn.classList.toggle("on", !playing); };
spBtn.onclick = () => { speed = speed === 1 ? 0.5 : speed === 0.5 ? 0.25 : 1; spBtn.textContent = speed + "x"; };
addEventListener("keydown", (e) => {
  if (e.code === "Space") { e.preventDefault(); playBtn.click(); }
  if (e.code === "ArrowRight") { playing = false; playBtn.textContent = "phát"; t = Math.min(TOTAL, t + 0.1); render(); }
  if (e.code === "ArrowLeft") { playing = false; playBtn.textContent = "phát"; t = Math.max(0, t - 0.1); render(); }
});
render(); requestAnimationFrame(loop);
<\/script>
</body>
</html>
`;
}

SCENES.forEach((s) => fs.writeFileSync(path.join(OUT, `${s.id}.html`), sceneFile(s)));
fs.writeFileSync(path.join(DIR, "index.html"), indexFile());
fs.writeFileSync(path.join(DIR, "preview.html"), previewFile());
console.log(`xong: ${SCENES.length} khung, tong ${TOTAL}s`);
console.log("moc chup:", SCENES.map((s) => (s.start + s.dur - 0.25).toFixed(2)).join(" "));
