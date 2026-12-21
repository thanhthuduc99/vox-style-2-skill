// Đọc key từ biến môi trường, nếu không có thì từ file .env ở thư mục đang chạy lệnh.
import { readFileSync, existsSync } from 'node:fs';
import { resolve } from 'node:path';

const ENV_PATH = process.env.ENV_FILE || resolve(process.cwd(), '.env');

export function getEnv(name) {
  if (process.env[name]) return process.env[name];
  if (!existsSync(ENV_PATH)) return null;
  const m = readFileSync(ENV_PATH, 'utf8').match(new RegExp(`^${name}=(.*)$`, 'm'));
  return m ? m[1].replace(/["\r]/g, '').trim() : null;
}
