import { existsSync, readdirSync, readFileSync } from "node:fs";

const COMPONENTS = "src/components";
const REGISTRY = "docs/agents.md";

const registry = existsSync(REGISTRY) ? readFileSync(REGISTRY, "utf8") : "";
const missing = readdirSync(COMPONENTS).filter(
  (name) => !new RegExp(`\\|\\s*${name}\\s*\\|`).test(registry)
);

if (missing.length > 0) {
  console.error(`Components missing from ${REGISTRY}: ${missing.join(", ")}`);
  process.exit(1);
}
console.log("All components are registered.");
