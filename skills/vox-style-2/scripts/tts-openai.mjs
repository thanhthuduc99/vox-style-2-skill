// TTS tạm thời bằng OpenAI (khi Vivibe hết credit). Đọc từng đoạn của vo.txt, đo thời lượng
// thật, ghép lại với 0.3s lặng giữa các đoạn rồi sinh vo.srt khớp giọng.
// Usage: node tts-openai.mjs <slug> [--voice onyx] [--speed 1.0]
import fs from "node:fs";
import path from "node:path";
import { execFileSync } from "node:child_process";
import { fileURLToPath } from "node:url";

const ROOT = path.dirname(fileURLToPath(import.meta.url));
import { getEnv } from "./env.mjs";
const KEY = getEnv("OPENAI_API_KEY");
if (!KEY) { console.error("thiếu OPENAI_API_KEY trong biến môi trường hoặc .env"); process.exit(1); }

const slug = process.argv[2];
const arg = (k, d) => { const i = process.argv.indexOf(k); return i === -1 ? d : process.argv[i + 1]; };
const voice = arg("--voice", "onyx");
const speed = Number(arg("--speed", "1.0"));
if (!slug) { console.error("Usage: node tts-openai.mjs <slug> [--voice onyx] [--speed 1.0]"); process.exit(1); }

const dir = path.resolve(process.cwd(), slug);
const audio = path.join(dir, "assets", "audio");
const parts = path.join(audio, "parts-openai");
fs.mkdirSync(parts, { recursive: true });

const segs = fs.readFileSync(path.join(audio, "vo.txt"), "utf8")
  .replace(/\r/g, "").split(/\n\s*\n/).map((s) => s.trim()).filter(Boolean);
console.log(`${slug}: ${segs.length} đoạn, giọng ${voice}`);

const dur = (f) => Number(execFileSync("ffprobe", ["-v", "error", "-show_entries", "format=duration", "-of", "csv=p=0", f]).toString().trim());

const files = [];
for (const [i, text] of segs.entries()) {
  const out = path.join(parts, `p${i + 1}.mp3`);
  if (!fs.existsSync(out)) {
    const r = await fetch("https://api.openai.com/v1/audio/speech", {
      method: "POST",
      headers: { Authorization: `Bearer ${KEY}`, "Content-Type": "application/json" },
      body: JSON.stringify({
        model: "gpt-4o-mini-tts",
        voice,
        input: text,
        speed,
        instructions: "Đọc tiếng Việt giọng kể chuyện lịch sử, trầm, rõ ràng, nhịp vừa phải, dứt khoát ở câu chốt.",
        response_format: "mp3",
      }),
    });
    if (!r.ok) throw new Error(`TTS đoạn ${i + 1} lỗi ${r.status}: ${(await r.text()).slice(0, 200)}`);
    fs.writeFileSync(out, Buffer.from(await r.arrayBuffer()));
  }
  files.push(out);
  console.log(`  đoạn ${i + 1}: ${dur(out).toFixed(2)}s`);
}

// Ghép: đoạn + 0.3s lặng, giống output ttsLongText của Vivibe.
const GAP = 0.3;
const listFile = path.join(parts, "concat.txt");
const silence = path.join(parts, "gap.mp3");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "lavfi", "-i", "anullsrc=r=24000:cl=mono", "-t", String(GAP), silence]);
const lines = [];
for (const [i, f] of files.entries()) {
  lines.push(`file '${f.replace(/\\/g, "/")}'`);
  if (i < files.length - 1) lines.push(`file '${silence.replace(/\\/g, "/")}'`);
}
fs.writeFileSync(listFile, lines.join("\n"));
const outMp3 = path.join(audio, "vo.mp3");
execFileSync("ffmpeg", ["-y", "-loglevel", "error", "-f", "concat", "-safe", "0", "-i", listFile, "-c:a", "libmp3lame", "-b:a", "192k", "-ar", "24000", outMp3]);

const ts = (s) => {
  const h = String(Math.floor(s / 3600)).padStart(2, "0");
  const m = String(Math.floor((s % 3600) / 60)).padStart(2, "0");
  const sec = String(Math.floor(s % 60)).padStart(2, "0");
  const ms = String(Math.round((s % 1) * 1000)).padStart(3, "0");
  return `${h}:${m}:${sec},${ms}`;
};
let t = 0;
const srt = segs.map((text, i) => {
  const d = dur(files[i]);
  const block = `${i + 1}\n${ts(t)} --> ${ts(t + d)}\n${text}\n`;
  t += d + GAP;
  return block;
}).join("\n");
fs.writeFileSync(path.join(audio, "vo.srt"), srt);

const vdir = path.join(dir, "video", "assets", "audio");
fs.mkdirSync(vdir, { recursive: true });
fs.copyFileSync(outMp3, path.join(vdir, "vo.mp3"));
fs.copyFileSync(path.join(audio, "vo.srt"), path.join(vdir, "vo.srt"));
console.log(`xong: ${outMp3} (${dur(outMp3).toFixed(2)}s), vo.srt ${segs.length} entry`);
