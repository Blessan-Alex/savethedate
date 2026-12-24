import { copyFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.join(path.dirname(fileURLToPath(import.meta.url)), "..");
const mappings = [
  {
    from: path.join(root, "assets", "Img 6619 2.mp4"),
    to: path.join(root, "public", "media", "save-the-date-1080.mp4"),
  },
  {
    from: path.join(root, "assets", "IMG_6619_4.aac"),
    to: path.join(root, "public", "media", "music.aac"),
  },
];

await mkdir(path.join(root, "public", "media"), { recursive: true });

for (const { from, to } of mappings) {
  await copyFile(from, to);
  console.log(`Synced ${path.basename(from)} → ${path.relative(root, to)}`);
}