import { execFile } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import ffmpeg from "ffmpeg-static";

const execFileAsync = promisify(execFile);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const input = path.join(root, "public", "media", "save-the-date-1080.mp4");
const output = path.join(root, "public", "poster.jpg");

await execFileAsync(ffmpeg, [
  "-y",
  "-ss",
  "2",
  "-i",
  input,
  "-frames:v",
  "1",
  "-q:v",
  "2",
  output,
]);

console.log(`Poster written to ${path.relative(root, output)}`);