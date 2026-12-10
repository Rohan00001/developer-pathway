
import sharp from "sharp";
import path from "node:path";

const input = path.join(
  process.cwd(),
  "public/images/developer/pathway-emblem.webp"
);

const output = path.join(
  process.cwd(),
  "src/app/favicon.ico"
);

await sharp(input)
  .resize(48, 48, {
    fit: "contain",
    background: "#111218",
  })
  .png()
  .toFile(output.replace(".ico", ".png"));

console.log("Favicon PNG created successfully.");
