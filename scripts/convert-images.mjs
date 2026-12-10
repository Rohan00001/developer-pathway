
import fs from "node:fs/promises";
import path from "node:path";
import sharp from "sharp";

const imageDirectory = path.join(
  process.cwd(),
  "public",
  "images",
  "developer"
);

async function convertImages() {
  const files = await fs.readdir(imageDirectory);

  const pngFiles = files.filter((file) =>
    file.toLowerCase().endsWith(".png")
  );

  if (pngFiles.length === 0) {
    console.log("No PNG images found.");
    return;
  }

  for (const file of pngFiles) {
    const inputPath = path.join(imageDirectory, file);
    const outputPath = path.join(
      imageDirectory,
      `${path.parse(file).name}.webp`
    );

    await sharp(inputPath)
      .webp({ quality: 82, effort: 6 })
      .toFile(outputPath);

    const originalSize = (await fs.stat(inputPath)).size;
    const convertedSize = (await fs.stat(outputPath)).size;

    const savedPercentage = (
      ((originalSize - convertedSize) / originalSize) *
      100
    ).toFixed(1);

    console.log(
      `${file} → ${path.basename(outputPath)} | ` +
      `${(originalSize / 1024 / 1024).toFixed(2)} MB → ` +
      `${(convertedSize / 1024 / 1024).toFixed(2)} MB | ` +
      `${savedPercentage}% smaller`
    );
  }

  console.log("\nImage conversion completed!");
}

convertImages().catch((error) => {
  console.error("Image conversion failed:", error);
  process.exitCode = 1;
});
