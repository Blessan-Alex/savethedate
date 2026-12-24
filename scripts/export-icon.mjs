import { execFile } from "node:child_process";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { promisify } from "node:util";
import ffmpeg from "ffmpeg-static";

const execFileAsync = promisify(execFile);
const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const input = path.join(root, "public", "poster.jpg");
const output = path.join(root, "app", "icon.jpg");

await execFileAsync(ffmpeg, [
  "-y",
  "-i",
  input,
  "-vf",
  "scale=512:512:force_original_aspect_ratio=increase,crop=512:512",
  "-q:v",
  "2",
  output,
]);

console.log(`App icon written to ${path.relative(root, output)}`);