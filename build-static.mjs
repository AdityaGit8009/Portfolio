import { copyFile, lstat, mkdir, realpath, rm } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const root = await realpath(fileURLToPath(new URL(".", import.meta.url)));
const output = join(root, "dist");

// Keep the published file list explicit. Add new public assets here.
const publicFiles = [
  "1-removebg-preview.png",
  "1.jpg",
  "1.png",
  "2-removebg-preview.png",
  "2.jpeg",
  "2.jpg",
  "3.jpg",
  "3.png",
  "4-removebg-preview.png",
  "4.jpeg",
  "4.jpg",
  "5-removebg-preview.png",
  "5.jpg",
  "5.png",
  "6.png",
  "MyResume.pdf",
  "Screen1.png",
  "Screen2.png",
  "Screen3.png",
  "Screen4.png",
  "assets/css/portfolio.css",
  "assets/js/portfolio.js",
  "assets/projects/calculator.webp",
  "assets/projects/enterpriseos.webp",
  "assets/projects/furniture.webp",
  "assets/projects/launchpad.webp",
  "assets/projects/music-library.webp",
  "bootstrap.bundle.min.js",
  "bootstrap.css",
  "download.jpeg",
  "download.png",
  "images.png",
  "index.html",
  "style.css"
];

const existingOutput = await lstat(output).catch((error) => {
  if (error.code === "ENOENT") return null;
  throw error;
});
if (existingOutput && (!existingOutput.isDirectory() || (await realpath(output)) !== output)) {
  throw new Error("Expected dist to be a regular build directory");
}
await rm(output, { recursive: true, force: true });
for (const file of publicFiles) {
  const source = join(root, file);
  if ((await realpath(source)) !== source || !(await lstat(source)).isFile()) {
    throw new Error(`Expected a regular file in the repository: ${file}`);
  }
  const target = join(output, file);
  await mkdir(dirname(target), { recursive: true });
  await copyFile(source, target);
}
