import {
  cpSync,
  existsSync,
  mkdirSync,
  readdirSync,
  readFileSync,
  rmSync,
  writeFileSync,
} from "node:fs";
import { basename, join } from "node:path";

const SRC = "src";
const OUT = "dist";
const INCLUDE = /<!--\s*include:\s*([a-z0-9-]+)\s*-->/g;
const ANALYTICS_SRC = "/scripts/analytics.js";

rmSync(OUT, { recursive: true, force: true });
const ANALYTICS_FILE = join(SRC, "scripts", "analytics.js");
if (!existsSync(ANALYTICS_FILE)) {
  throw new Error(`Missing global module: ${ANALYTICS_FILE}`);
}
cpSync(ANALYTICS_FILE, join(OUT, "scripts", "analytics.js"));
if (existsSync(join(SRC, "assets"))) {
  cpSync(join(SRC, "assets"), join(OUT, "assets"), { recursive: true });
}
mkdirSync(join(OUT, "styles", "components"), { recursive: true });
mkdirSync(join(OUT, "scripts", "components"), { recursive: true });

// Global analytics module, injected into every page.
cpSync(join(SRC, "scripts", "analytics.js"), join(OUT, "scripts", "analytics.js"));

function collect(names, extension) {
  return [...names]
    .map((name) => join(SRC, "components", name, `${name}${extension}`))
    .filter((file) => existsSync(file))
    .map((file) => readFileSync(file, "utf8").trim())
    .join("\n");
}

const pagesDir = join(SRC, "pages");
const pages = readdirSync(pagesDir).filter((file) => file.endsWith(".html"));

for (const page of pages) {
  const pageName = basename(page, ".html");
  const used = new Set();

  let html = readFileSync(join(pagesDir, page), "utf8").replace(INCLUDE, (_, name) => {
    const file = join(SRC, "components", name, `${name}.html`);
    if (!existsSync(file)) {
      throw new Error(`Missing component "${name}" used in ${page}`);
    }
    used.add(name);
    return readFileSync(file, "utf8").trimEnd();
  });

  html = html.replaceAll("{{year}}", String(new Date().getFullYear()));

  if (!html.includes("</head>")) {
    throw new Error(`${page} has no closing </head> tag`);
  }

  const tags = [];
  const css = collect(used, ".css");
  if (css) {
    writeFileSync(join(OUT, "styles", "components", `${pageName}.css`), css);
    tags.push(`    <link rel="stylesheet" href="/styles/components/${pageName}.css">`);
  }

  const js = collect(used, ".js");
  if (js) {
    writeFileSync(join(OUT, "scripts", "components", `${pageName}.js`), js);
    tags.push(`    <script src="/scripts/components/${pageName}.js" defer></script>`);
  }

  tags.push(`    <script src="${ANALYTICS_SRC}" defer></script>`);

  html = html.replace("</head>", `${tags.join("\n")}\n  </head>`);

  writeFileSync(join(OUT, page), html);
  console.log(`Built ${pageName}: ${used.size} component(s)`);
}
