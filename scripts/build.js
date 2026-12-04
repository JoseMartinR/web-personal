import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { join } from "node:path";

const SRC = "src";
const OUT = "dist";
const INCLUDE = /<!--\s*include:\s*([a-z0-9-]+)\s*-->/g;

rmSync(OUT, { recursive: true, force: true });
mkdirSync(join(OUT, "styles"), { recursive: true });
mkdirSync(join(OUT, "scripts"), { recursive: true });

cpSync(join(SRC, "styles"), join(OUT, "styles"), { recursive: true });
if (existsSync(join(SRC, "assets"))) {
  cpSync(join(SRC, "assets"), join(OUT, "assets"), { recursive: true });
}

const usedComponents = new Set();

for (const page of readdirSync(join(SRC, "pages")).filter((f) => f.endsWith(".html"))) {
  const html = readFileSync(join(SRC, "pages", page), "utf8").replace(INCLUDE, (_, name) => {
    const file = join(SRC, "components", name, `${name}.html`);
    if (!existsSync(file)) {
      throw new Error(`Missing component "${name}" used in ${page}`);
    }
    usedComponents.add(name);
    return readFileSync(file, "utf8").trimEnd();
  });
  writeFileSync(join(OUT, page), html);
}

const css = [];
const js = [];
for (const name of usedComponents) {
  const dir = join(SRC, "components", name);
  if (existsSync(join(dir, `${name}.css`))) {
    css.push(readFileSync(join(dir, `${name}.css`), "utf8"));
  }
  if (existsSync(join(dir, `${name}.js`))) {
    js.push(readFileSync(join(dir, `${name}.js`), "utf8"));
  }
}

writeFileSync(join(OUT, "styles", "components.css"), css.join("\n"));
writeFileSync(join(OUT, "scripts", "components.js"), js.join("\n"));

console.log(`Built ${usedComponents.size} component(s) into ${OUT}/`);
