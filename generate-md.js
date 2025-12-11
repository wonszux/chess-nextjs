// generate-md.js
import fs from "fs";
import path from "path";
import readline from "readline";

const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout,
});

const ask = (q) => new Promise((res) => rl.question(q, res));

async function main() {
  const root = process.cwd();
  const appPath = path.join(root, "app");

  if (!fs.existsSync(appPath)) {
    console.error("Nie znaleziono folderu /app – czy to projekt Next.js 13+?");
    process.exit(1);
  }

  const onlyApp = await ask(
    "Listować tylko pliki z /app i /components? (y/n): "
  );
  rl.close();

  const outFile = path.join(root, "project_code_dump.md");
  const allowedExt = [".ts", ".tsx", ".js", ".jsx", ".css", ".json"];

  const results = [];

  function walk(dir) {
    const items = fs.readdirSync(dir, { withFileTypes: true });
    for (const item of items) {
      const fullPath = path.join(dir, item.name);

      // Pomijamy niepotrzebne foldery
      if (item.isDirectory()) {
        if (["node_modules", ".git", ".next", "public"].includes(item.name))
          continue;
        walk(fullPath);
      } else {
        const ext = path.extname(item.name);
        if (allowedExt.includes(ext)) {
          const relative = path.relative(root, fullPath);
          const content = fs.readFileSync(fullPath, "utf8");
          results.push({ relative, content, ext });
        }
      }
    }
  }

  // Zaczynamy tylko od /app i ewentualnie /components, /lib itp.
  walk(root);

  let md = `# Kod projektu – dump z ${new Date().toLocaleDateString(
    "pl-PL"
  )}\n\n`;

  for (const file of results) {
    const langMap = {
      ".ts": "ts",
      ".tsx": "tsx",
      ".js": "js",
      ".jsx": "jsx",
      ".css": "css",
      ".json": "json",
    };
    const lang = langMap[file.ext] || "";

    md += `## ${file.relative}\n\n\`\`\`${lang}\n${file.content}\n\`\`\`\n\n`;
  }

  fs.writeFileSync(outFile, md, "utf8");
  console.log(`Gotowe! Zapisano do: ${outFile}`);
}

main();
