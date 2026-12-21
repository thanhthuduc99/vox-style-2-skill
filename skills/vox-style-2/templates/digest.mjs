// Rut gon mot reel cu thanh ban tom de viet spec.json moi:
// moi canh in ra cau doc, chu tren man hinh trong STORYBOARD, va anh build.mjs cu dung.
// Dung: node digest.mjs <slug>
import fs from "node:fs";
import path from "node:path";
import { fileURLToPath } from "node:url";
const LICH = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const slug = process.argv[2];
const dir = path.join(LICH, slug);

const srt = fs.readFileSync(path.join(dir, "assets/audio/vo.srt"), "utf8").replace(/\r/g, "");
const blocks = srt.split(/\n\s*\n/).filter((b) => b.includes("-->"));
const vo = blocks.map((b) => b.split("\n").slice(2).join(" ").trim());

let screen = [];
const sbPath = path.join(dir, "STORYBOARD.md");
if (fs.existsSync(sbPath)) {
  const sb = fs.readFileSync(sbPath, "utf8");
  const i = sb.indexOf("Trên màn hình");
  if (i > 0) {
    for (const line of sb.slice(i).split("\n")) {
      const m = /^\|\s*(\d+)\s*\|\s*([^|]+)\|/.exec(line);
      if (m) screen[+m[1] - 1] = m[2].trim();
    }
  }
}

// Anh tung canh: doc thang compositions/sceneN.html, bo file -bg (nen mo cua style cu)
const comp = path.join(dir, "video/compositions");
const imgs = [];
if (fs.existsSync(comp)) {
  for (const f of fs.readdirSync(comp)) {
    const m = /^scene(\d+)\.html$/.exec(f);
    if (!m) continue;
    const body = fs.readFileSync(path.join(comp, f), "utf8");
    imgs[+m[1] - 1] = [...new Set([...body.matchAll(/assets\/img\/([A-Za-z0-9._-]+)/g)].map((x) => x[1]))]
      .filter((n) => !/-bg\./.test(n));
  }
}

console.log(`### ${slug} — ${vo.length} canh`);
for (let i = 0; i < vo.length; i++) {
  const t = blocks[i].split("\n")[1].split(" --> ");
  console.log(`\n[${i + 1}] ${t[0].slice(3, 8)}-${t[1].slice(3, 8)}`);
  console.log(`  VO : ${vo[i]}`);
  if (screen[i]) console.log(`  MH : ${screen[i]}`);
  console.log(`  ANH: ${(imgs[i] || []).join(", ") || "(khong)"}`);
}
