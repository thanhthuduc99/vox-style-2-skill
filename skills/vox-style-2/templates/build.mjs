// Style đo từ chính video dài của kênh "Sử Hiểu - Không Phải Nhớ" (Thế chiến 1, 48 phút).
// Nền giấy nhàu trắng. Bản đồ vệ tinh tối làm dải, có ghim đỏ và tuyến đường vẽ dần.
// Chữ in hoa Oswald đậm màu đen, VẠCH VÀNG highlight sau chữ quan trọng,
// HỘP ĐEN chữ trắng cho dòng phụ, HỘP ĐỎ cho cú mạnh nhất.
// Ảnh tư liệu là sticker viền trắng dày, có bóng đổ.
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";

const DIR = path.dirname(fileURLToPath(import.meta.url));
const OUT = path.join(DIR, "compositions");
fs.mkdirSync(OUT, { recursive: true });

const C = { paper: "#EDEDEA", ink: "#131312", yellow: "#F5D20C", red: "#CE2B1F" };
const GRID = process.env.GRID ? `<div class="grid"></div>` : "";

// Toạ độ thành phố trên ảnh map-toi.jpg (1400x1475), tính từ bản đồ gốc.
const CITY = { thangLong: [184, 1309], namKinh: [1024, 652], bacKinh: [972, 182] };
// Dải bản đồ: hộp 1080 rộng, cao 1200, đặt ở y=340. Ảnh phủ kín (cover).
const BAND = { top: 340, h: 1200 }, MS = 0.814, MX = -30;
const sx = (p) => Math.round(p[0] * MS + MX);
const sy = (p) => Math.round(p[1] * MS + BAND.top);

// Mốc cắt đo từ assets/audio/vo.srt, mỗi scene ăn trọn 1-2 đoạn đọc.
// plan là mốc dự tính lúc viết kịch bản. Cue hiệu ứng bên trong scene viết theo
// plan, nên nhân với dur/plan để giãn theo giọng đọc thật.
const SCENES = [
  { id: "scene1", start: 0,    dur: 10.4, plan: 9.5 },
  { id: "scene2", start: 10.4, dur: 8.2,  plan: 6.9 },
  { id: "scene3", start: 18.6, dur: 16.8, plan: 13.3 },
  { id: "scene4", start: 35.4, dur: 8.9,  plan: 7.7 },
  { id: "scene5", start: 44.3, dur: 7.5,  plan: 7.0 },
  { id: "scene6", start: 51.8, dur: 12.3, plan: 10.8 },
];
const TOTAL = +(SCENES.at(-1).start + SCENES.at(-1).dur).toFixed(2);
const VO = 64.08;

// Phụ đề và SFX dưới đây viết theo mốc plan. Dời sang mốc thật bằng nội suy
// tuyến tính giữa hai dãy mốc cắt.
const OLDB = [0], NEWB = [0];
SCENES.forEach((s) => { OLDB.push(+(OLDB.at(-1) + s.plan).toFixed(2)); NEWB.push(+(s.start + s.dur).toFixed(2)); });
function remap(t) {
  let i = OLDB.findIndex((b, k) => k > 0 && t <= b);
  if (i === -1) i = OLDB.length - 1;
  const f = (t - OLDB[i - 1]) / (OLDB[i] - OLDB[i - 1]);
  return NEWB[i - 1] + f * (NEWB[i] - NEWB[i - 1]);
}

// Phụ đề: mỗi khung đọc riêng vẫn đúng.
const CAPS_PLAN = [
  ["GIỮA NĂM 1407", 0.4, 2.0],
  ["QUÂN MINH BẮT CHA CON HỒ QUÝ LY.", 2.4, 2.8],
  ["NGƯỜI CON CẢ Ở LẠI BA MƯƠI CHÍN NĂM.", 5.4, 4.1],
  ["ÔNG TÊN LÀ HỒ NGUYÊN TRỪNG.", 9.8, 2.6],
  ["CHÍNH ÔNG TỪNG CẦM QUÂN ĐÁNH NHÀ MINH.", 12.6, 2.6],
  ["NĂM TRĂM CHIẾC THUYỀN, RỒI TAN HẾT.", 15.3, 1.6],
  ["VẬY SAO NHÀ MINH LẠI DÙNG ÔNG?", 16.8, 2.4],
  ["VÌ ÔNG LÀ NGƯỜI LÀM SÚNG.", 19.4, 2.4],
  ["ÔNG ĐỔI TÊN THÀNH LÊ TRỪNG.", 22.0, 2.8],
  ["ÔNG CHẾ SÚNG BẮN QUÂN MÔNG CỔ.", 25.0, 2.6],
  ["ÔNG LÊN DẦN, TỚI CHỨC THƯỢNG THƯ.", 27.8, 1.8],
  ["CHÍN NĂM LÀM QUAN, KHÔNG NỘP LÝ LỊCH.", 30.1, 3.4],
  ["VUA MINH CHO LÀ LỖI NHỎ, BỎ QUA.", 33.8, 3.2],
  ["NĂM 1438, Ở NAM KINH, ÔNG NGỒI VIẾT SÁCH.", 37.8, 3.4],
  ["BA MƯƠI MỐT THIÊN, CHÉP CHUYỆN NGƯỜI NƯỚC MÌNH.", 41.4, 2.8],
  ["ÔNG MẤT NĂM 1446, MỘ Ở NGOẠI THÀNH BẮC KINH.", 44.8, 3.6],
  ["ÔNG KHÔNG VỀ. CUỐN SÁCH THÌ CÒN.", 48.6, 2.6],
  ["THIÊN THỨ TÁM TỪNG IN TRONG NGỮ VĂN LỚP SÁU.", 51.4, 3.8],
];
const CAPS = CAPS_PLAN.map(([txt, st, d]) => {
  const a = remap(st), b = remap(st + d);
  return [txt, +a.toFixed(2), +(b - a).toFixed(2)];
});

// SFX: [scene, mốc plan trong scene, file, âm lượng]. Một tiếng cho một cú nhấn,
// không rải đều. Hộp đỏ luôn ăn impact, ghim bản đồ ăn pop.
const SFX = [
  ["scene1", 0.0, "whoosh-cinematic", 0.35],
  ["scene1", 1.0, "pop", 0.4],
  ["scene1", 2.2, "whoosh-short", 0.3],
  ["scene1", 3.4, "pop", 0.4],
  ["scene1", 6.0, "whoosh-short", 0.3],
  ["scene1", 6.8, "pop", 0.4],
  ["scene1", 7.4, "impact-bass-1", 0.75],
  ["scene2", 0.7, "whoosh", 0.3],
  ["scene2", 3.0, "click", 0.45],
  ["scene2", 4.6, "impact-bass-2", 0.9],
  ["scene3", 2.6, "click", 0.45],
  ["scene3", 3.4, "whoosh", 0.3],
  ["scene3", 6.0, "impact-bass-2", 0.85],
  ["scene3", 9.4, "click", 0.5],
  ["scene4", 1.0, "impact-bass-1", 0.8],
  ["scene4", 4.4, "impact-bass-2", 0.85],
  ["scene5", 1.2, "whoosh", 0.3],
  ["scene5", 3.4, "click", 0.45],
  ["scene6", 0.6, "pop", 0.4],
  ["scene6", 4.0, "impact-bass-2", 0.95],
  ["scene6", 6.4, "click", 0.5],
];

const BASE = `
  @font-face{font-family:"OS";src:url(assets/fonts/Oswald.ttf);font-weight:200 700}
  @font-face{font-family:"PFI";src:url(assets/fonts/PlayfairDisplay-Italic.ttf);font-style:italic}
  *{margin:0;padding:0;box-sizing:border-box}
  #root{position:absolute;inset:0;overflow:hidden;background:${C.paper};font-family:"OS",sans-serif;color:${C.ink}}
  .abs{position:absolute}
  .paper{position:absolute;inset:0;background:url(assets/textures/paper.jpg) center/900px;opacity:.9}
  .cam{position:absolute;inset:0}
  .mapbox{position:absolute;left:0;top:${BAND.top}px;width:1080px;height:${BAND.h}px;overflow:hidden}
  .mapbox img{position:absolute;left:${MX}px;top:0;width:${Math.round(1400 * MS)}px}
  /* chữ lớn in hoa, nền vàng kẻ sau chữ quan trọng */
  .h{position:absolute;white-space:nowrap;font-weight:700;letter-spacing:.01em;line-height:1.08;text-transform:uppercase}
  /* Padding theo em, không theo px. Dấu chồng của chữ hoa (Ă, Ồ, Ộ, Ợ) nhô lên quá thân
     chữ và dấu nặng thụt xuống, padding 1px là vạch vàng cắt cụt dấu ở cỡ chữ lớn. */
  .hl{background:${C.yellow};padding:.15em .14em .12em;box-decoration-break:clone}
  /* dòng phụ: hộp đen chữ trắng, giãn chữ, cỡ nhỏ */
  .sub{position:absolute;white-space:nowrap;font-weight:500;letter-spacing:.14em;font-size:28px;color:#fff;background:#131312;padding:6px 16px 8px;text-transform:uppercase}
  .hit{position:absolute;white-space:nowrap;font-weight:600;letter-spacing:.1em;font-size:30px;color:#fff;background:${C.red};padding:6px 18px 9px;text-transform:uppercase}
  /* ảnh tư liệu kiểu sticker viền trắng dày */
  .st{position:absolute;background:#fff;padding:13px;box-shadow:0 18px 34px rgba(19,19,18,.3)}
  .st img{display:block}
  .cap2{position:absolute;white-space:nowrap;font-family:"PFI",serif;font-style:italic;font-size:23px;color:rgba(19,19,18,.74)}
  .pin{position:absolute;width:22px;height:22px;border-radius:50%;background:${C.red};box-shadow:0 0 0 6px rgba(206,43,31,.3),0 2px 6px rgba(0,0,0,.5);margin:-11px 0 0 -11px}
  .city{position:absolute;white-space:nowrap;font-weight:600;letter-spacing:.2em;font-size:26px;color:#fff;text-shadow:0 2px 8px rgba(0,0,0,.9)}
  svg.draw{position:absolute;left:0;top:0;width:1080px;height:1920px;overflow:visible;pointer-events:none}
  svg.draw path{fill:none;stroke:${C.red};stroke-width:6;stroke-linecap:round}
  .grid{position:absolute;inset:0;background-image:repeating-linear-gradient(to right,rgba(255,0,0,.5) 0 2px,transparent 2px 100px),repeating-linear-gradient(to bottom,rgba(255,0,0,.5) 0 2px,transparent 2px 100px);pointer-events:none}
`;

const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

/** Dòng chữ lớn; phần trong [[ ]] được kẻ vàng. Mỗi mảnh một span màu riêng
 *  để phần kiểm tương phản không đo nhầm chữ trắng trên nền giấy. */
function head(id, text, x, y, size) {
  const html = esc(text).split(/(\[\[.+?\]\])/).filter(Boolean).map((p) =>
    p.startsWith("[[") ? `<span class="hl" style="color:${C.ink}">${p.slice(2, -2)}</span>`
                       : `<span style="color:${C.ink}">${p}</span>`).join("");
  return `<div id="${id}" class="h" data-layout-allow-overlap style="left:${x}px;top:${y}px;font-size:${size}px">${html}</div>`;
}
function mapBox(id) {
  return `<div id="${id}" class="mapbox" data-layout-allow-overflow><img src="assets/img/map-toi.jpg"></div>`;
}
function sticker(id, src, x, y, w, h, crop, lbl) {
  return `<div id="${id}" class="st" data-layout-allow-overlap style="left:${x}px;top:${y}px">
      <img src="assets/img/${src}" style="width:${w}px;height:${h}px;object-fit:cover;object-position:${crop}">
    </div>` + (lbl ? `\n    <div id="${id}-l" class="cap2" style="left:${x + 4}px;top:${y + h + 34}px">${esc(lbl)}</div>` : "");
}

const T = CITY.thangLong, N = CITY.namKinh, B = CITY.bacKinh;

function scene1() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(`<div id="s1-cam" class="cam">`);
  p.push(mapBox("s1-map"));
  p.push(`<svg class="draw"><path id="s1-r1" d="M ${sx(T)} ${sy(T)} C ${sx(T) + 260} ${sy(T) - 90}, ${sx(N) - 190} ${sy(N) + 220}, ${sx(N)} ${sy(N)}" stroke-dasharray="1100" stroke-dashoffset="1100"/><path id="s1-r2" d="M ${sx(N)} ${sy(N)} C ${sx(N) + 60} ${sy(N) - 140}, ${sx(B) + 70} ${sy(B) + 150}, ${sx(B)} ${sy(B)}" stroke-dasharray="520" stroke-dashoffset="520"/></svg>`);
  [["s1-pT", T], ["s1-pN", N], ["s1-pB", B]].forEach(([id, c]) =>
    p.push(`<div id="${id}" class="pin" style="left:${sx(c)}px;top:${sy(c)}px"></div>`));
  p.push(`<div id="s1-cT" class="city" style="left:${sx(T) + 24}px;top:${sy(T) - 14}px">THĂNG LONG</div>`);
  p.push(`<div id="s1-cN" class="city" style="left:${sx(N) - 236}px;top:${sy(N) - 14}px">NAM KINH</div>`);
  p.push(`<div id="s1-cB" class="city" style="left:${sx(B) - 238}px;top:${sy(B) - 14}px">BẮC KINH</div>`);
  p.push(`</div>${GRID}`);
  a.push(`push("#s1-cam",0,1.0,1.05);`);
  a.push(`stepIn("#s1-pT",1.0);`, `stepIn("#s1-cT",1.2);`);
  a.push(`drawOn("#s1-r1",2.2,1.3,1100);`, `stepIn("#s1-pN",3.4);`, `stepIn("#s1-cN",3.6);`);
  a.push(`drawOn("#s1-r2",6.0,.9,520);`, `stepIn("#s1-pB",6.8);`, `stepIn("#s1-cB",7.0);`);

  p.push(head("s1-h1", "NĂM [[1407]]", 66, 112, 92));
  p.push(`<div id="s1-s1" class="sub" style="left:68px;top:232px">QUÂN MINH BẮT CẢ NHÀ HỒ</div>`);
  a.push(`fadeIn("#s1-h1",.2);`, `fadeIn("#s1-s1",.7);`);
  p.push(head("s1-h2", "[[39 NĂM]] KHÔNG VỀ", 66, 1624, 76));
  a.push(`stepIn("#s1-h2",7.4,.3);`);
  return { p, a, seed: 13 };
}

function scene2() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(sticker("s2-img", "thanh-ho.jpg", 150, 620, 780, 480, "50% 55%", "Thành nhà Hồ, xây năm 1397, ảnh ngày nay"));
  a.push(`stickIn("#s2-img",.7,-1.6);`, `fadeIn("#s2-img-l",1.5);`);
  p.push(head("s2-h1", "ÔNG TÊN LÀ", 66, 150, 62));
  p.push(head("s2-h2", "[[HỒ NGUYÊN TRỪNG]]", 66, 236, 86));
  a.push(`fadeIn("#s2-h1",.15);`, `fadeIn("#s2-h2",.4);`);
  p.push(head("s2-h3", "[[500 CHIẾC THUYỀN]]", 66, 1240, 76));
  p.push(`<div id="s2-hit" class="hit" style="left:68px;top:1358px">RỒI TAN HẾT</div>`);
  p.push(`<div id="s2-s1" class="sub" style="left:68px;top:1448px">SÔNG THÁI BÌNH · 21/02/1407</div>`);
  a.push(`stepIn("#s2-h3",3.0,.3);`, `stepIn("#s2-hit",4.6,.26);`, `fadeIn("#s2-s1",5.2);`);
  return { p, a, seed: 29 };
}

function scene3() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(head("s3-q", "VẬY SAO NHÀ MINH", 66, 130, 72));
  p.push(head("s3-q2", "LẠI DÙNG ÔNG?", 66, 216, 72));
  a.push(`fadeIn("#s3-q",.15);`, `fadeIn("#s3-q2",.4);`);
  p.push(head("s3-a", "VÌ ÔNG LÀ [[NGƯỜI LÀM SÚNG]]", 66, 352, 64));
  a.push(`stepIn("#s3-a",2.6,.3);`);
  p.push(sticker("s3-img", "sung.jpg", 118, 520, 844, 620, "52% 46%", "tranh khắc Trung Hoa vẽ quân Minh dùng hoả khí"));
  a.push(`stickIn("#s3-img",3.4,1.4);`, `fadeIn("#s3-img-l",4.2);`);
  p.push(`<div id="s3-hit" class="hit" style="left:68px;top:1254px">ĐỔI TÊN THÀNH LÊ TRỪNG</div>`);
  p.push(`<div id="s3-s1" class="sub" style="left:68px;top:1344px">VÀO BỘ CÔNG · BỘ LO VIỆC CHẾ TẠO</div>`);
  a.push(`stepIn("#s3-hit",6.0,.26);`, `fadeIn("#s3-s1",6.6);`);
  p.push(head("s3-up", "LÊN TỚI [[THƯỢNG THƯ]]", 66, 1448, 66));
  p.push(`<div id="s3-s2" class="sub" style="left:68px;top:1556px;font-size:28px">MINH THỰC LỤC CHÉP 1445 · CÓ Ý KIẾN CHO LÀ TRUY PHONG</div>`);
  a.push(`stepIn("#s3-up",9.4,.3);`, `fadeIn("#s3-s2",9.9);`);
  return { p, a, seed: 41 };
}

function scene4() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(head("s4-h1", "MÀ CÓ THỂ CÁC BẠN", 66, 230, 56));
  p.push(head("s4-h2", "CHƯA NGHE CHUYỆN NÀY", 66, 304, 56));
  a.push(`fadeIn("#s4-h1",.15);`, `fadeIn("#s4-h2",.35);`);
  p.push(head("s4-n", "[[9 NĂM]]", 66, 470, 180));
  p.push(head("s4-h3", "LÀM QUAN Ở ĐÓ", 66, 700, 72));
  p.push(head("s4-h4", "MÀ KHÔNG NỘP [[LÝ LỊCH]]", 66, 796, 72));
  a.push(`stepIn("#s4-n",1.0,.34);`, `fadeIn("#s4-h3",1.7);`, `fadeIn("#s4-h4",2.0);`);
  p.push(`<div id="s4-hit" class="hit" style="left:68px;top:1046px">VUA MINH CHO LÀ LỖI NHỎ</div>`);
  p.push(`<div id="s4-s1" class="sub" style="left:68px;top:1136px">MINH THỰC LỤC · NGÀY 24/04/1426</div>`);
  a.push(`stepIn("#s4-hit",4.4,.26);`, `fadeIn("#s4-s1",5.0);`);
  return { p, a, seed: 57 };
}

function scene5() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(head("s5-h1", "NĂM [[1438]], Ở NAM KINH", 66, 150, 64));
  p.push(head("s5-h2", "ÔNG NGỒI VIẾT MỘT CUỐN SÁCH", 66, 240, 58));
  a.push(`fadeIn("#s5-h1",.15);`, `fadeIn("#s5-h2",.45);`);
  p.push(sticker("s5-img", "sach.jpg", 300, 520, 480, 560, "50% 42%", "Nam Ông mộng lục, bản lưu Thư viện Trung ương Đài Bắc"));
  a.push(`stickIn("#s5-img",1.2,2.2);`, `fadeIn("#s5-img-l",2.2);`);
  p.push(head("s5-h3", "[[NAM ÔNG MỘNG LỤC]]", 66, 1276, 72));
  p.push(`<div id="s5-s1" class="sub" style="left:68px;top:1384px">31 THIÊN · CHÉP CHUYỆN NGƯỜI NƯỚC MÌNH</div>`);
  a.push(`stepIn("#s5-h3",3.4,.3);`, `fadeIn("#s5-s1",4.2);`);
  return { p, a, seed: 71 };
}

function scene6() {
  const p = [], a = [];
  p.push(`<div class="paper"></div>`);
  p.push(`<div id="s6-cam" class="cam">`);
  p.push(mapBox("s6-map"));
  p.push(`<div id="s6-pB" class="pin" style="left:${sx(B)}px;top:${sy(B)}px"></div>`);
  p.push(`<div id="s6-cB" class="city" style="left:${sx(B) - 238}px;top:${sy(B) - 14}px">BẮC KINH</div>`);
  p.push(`</div>${GRID}`);
  // Dải bản đồ cao tới y=1540, phóng quanh tâm khung nên đáy dải tụt xuống 960+580*scale.
  // Scale 1.1 đẩy đáy xuống 1598, cắt ngang dấu của dòng chốt ở 1586. Trần 1.06.
  a.push(`push("#s6-cam",0,1.0,1.06);`, `stepIn("#s6-pB",.6);`, `stepIn("#s6-cB",.8);`);

  p.push(head("s6-h1", "MẤT NĂM [[1446]]", 66, 118, 78));
  p.push(`<div id="s6-s1" class="sub" style="left:68px;top:232px">MỘ Ở NGOẠI THÀNH BẮC KINH</div>`);
  a.push(`fadeIn("#s6-h1",.2);`, `fadeIn("#s6-s1",.8);`);
  p.push(`<div id="s6-hit" class="hit" style="left:68px;top:1404px;font-size:44px;padding:10px 24px 14px">ÔNG KHÔNG VỀ</div>`);
  a.push(`stepIn("#s6-hit",4.0,.3);`);
  p.push(head("s6-h2", "CUỐN SÁCH THÌ [[CÒN]]", 66, 1586, 60));
  a.push(`stepIn("#s6-h2",6.4,.3);`);
  p.push(`<div id="s6-s2" class="sub" style="left:68px;top:1690px;font-size:23px">THIÊN THỨ 8 TỪNG IN TRONG NGỮ VĂN 6 · THEO TÀI LIỆU DẠY HỌC</div>`);
  a.push(`fadeIn("#s6-s2",7.6);`);
  return { p, a, seed: 83 };
}

const B_ = { scene1, scene2, scene3, scene4, scene5, scene6 };

function sceneFile(s) {
  const { p, a, seed } = B_[s.id]();
  return `<!doctype html>
<html><head><meta charset="UTF-8"><title>${s.id}</title></head>
<body>
<template>
<style>${BASE}</style>
<div id="root" data-composition-id="${s.id}" data-width="1080" data-height="1920">
  <div id="${s.id}-w" class="abs" style="inset:0" data-layout-allow-overflow>
    ${p.join("\n    ")}
  </div>
</div>
<script>
(function(){
  const DUR = ${s.dur};
  const K = ${+(s.dur / s.plan).toFixed(4)};
  const tl = gsap.timeline({ paused: true });
  function rng(seed){return function(){seed|=0;seed=seed+0x6D2B79F5|0;let t=Math.imul(seed^seed>>>15,1|seed);t=t+Math.imul(t^t>>>7,61|t)^t;return((t^t>>>14)>>>0)/4294967296}}
  function weave(el,seed){const r=rng(seed);tl.fromTo(el,{x:0,y:0},{x:(r()*2-1)*12,y:(r()*2-1)*8,duration:DUR,ease:"sine.inOut"},0)}
  function push(el,t,from,to){t*=K;tl.fromTo(el,{scale:from},{scale:to,duration:Math.max(.1,DUR-t),ease:"none"},t)}
  function fadeIn(el,t){tl.fromTo(el,{opacity:0,y:14},{opacity:1,y:0,duration:.4,ease:"power2.out"},t*K)}
  // Đồ hoạ nảy theo bước, giả cảm giác đồ hoạ 12fps trong timeline 24fps.
  function stepIn(el,t,d){tl.fromTo(el,{opacity:0,scale:.62},{opacity:1,scale:1,duration:d||.24,ease:"steps(4)"},t*K)}
  function stickIn(el,t,rot){tl.fromTo(el,{opacity:0,y:70,rotation:(rot||0)*2.4,scale:.94},{opacity:1,y:0,rotation:rot||0,scale:1,duration:.6,ease:"back.out(1.5)"},t*K)}
  function drawOn(el,t,d,len){tl.fromTo(el,{strokeDashoffset:len},{strokeDashoffset:0,duration:d*K,ease:"power1.inOut"},t*K)}
  weave("#${s.id}-w",${seed});
  ${a.join("\n  ")}
  window.__timelines["${s.id}"] = tl;
})();
<\/script>
</template>
</body></html>
`;
}

function captionsFile() {
  const items = CAPS.map((c, i) => {
    const size = c[0].length > 38 ? 28 : c[0].length > 28 ? 31 : 35;
    return `<div id="cap${i}" class="cw clip" data-start="${c[1]}" data-duration="${c[2]}"><div class="cap" style="font-size:${size}px">${esc(c[0])}</div></div>`;
  }).join("\n    ");
  const anims = CAPS.map((c, i) => `tl.fromTo("#cap${i} .cap",{opacity:0},{opacity:1,duration:.1,ease:"steps(2)"},${c[1]});`).join("\n  ");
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
<div id="root" data-composition-id="captions" data-width="1080" data-height="1920">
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

function sfxTags() {
  return SFX.map(([id, t, file, vol], i) => {
    const S = SCENES.find((x) => x.id === id);
    const at = +(S.start + t * S.dur / S.plan).toFixed(2);
    return `      <audio id="sfx${i}" src="assets/sfx/${file}.mp3" data-start="${at}" data-track-index="${20 + i}" data-volume="${vol}"></audio>`;
  }).join("\n");
}

function indexFile() {
  const hosts = SCENES.map((s) =>
    `      <div id="host-${s.id}" class="clip" data-composition-id="${s.id}" data-composition-src="compositions/${s.id}.html" data-start="${s.start}" data-duration="${s.dur}" data-track-index="0" data-track-kind="graphics" data-width="1080" data-height="1920"></div>`
  ).join("\n");
  return `<!doctype html>
<html lang="vi" data-resolution="portrait">
  <head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=1080, height=1920">
    <title>Hồ Nguyên Trừng</title>
    <script src="assets/js/gsap.min.js"><\/script>
    <style>
      * { margin: 0; padding: 0; box-sizing: border-box; }
      html, body { margin: 0; width: 1080px; height: 1920px; overflow: hidden; background: ${C.paper}; }
      #root { position: relative; width: 100%; height: 100%; overflow: hidden; background: ${C.paper}; }
      .clip { position: absolute; inset: 0; }
    </style>
  </head>
  <body>
    <div id="root" data-composition-id="main" data-start="0" data-duration="${TOTAL}" data-width="1080" data-height="1920">
${hosts}
      <div id="host-captions" class="clip" style="z-index:5" data-composition-id="captions" data-composition-src="compositions/captions.html" data-start="0" data-duration="${TOTAL}" data-track-index="1" data-track-kind="captions" data-width="1080" data-height="1920"></div>
      <audio id="vo" src="assets/audio/vo.mp3" data-start="0" data-duration="${VO}" data-track-index="10" data-volume="1"></audio>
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

SCENES.forEach((s) => fs.writeFileSync(path.join(OUT, `${s.id}.html`), sceneFile(s)));
fs.writeFileSync(path.join(OUT, "captions.html"), captionsFile());
fs.writeFileSync(path.join(DIR, "index.html"), indexFile());
console.log(`xong: ${SCENES.length} scene, ${CAPS.length} khung phu de, ${SFX.length} sfx, tong ${TOTAL}s, vo ${VO}s`);
console.log(`ghim: Thang Long(${sx(T)},${sy(T)}) Nam Kinh(${sx(N)},${sy(N)}) Bac Kinh(${sx(B)},${sy(B)})`);
