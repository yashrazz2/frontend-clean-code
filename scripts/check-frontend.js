#!/usr/bin/env node
const { readdirSync, readFileSync, statSync } = require("node:fs");
const { extname, join } = require("node:path");

const TARGET_DIR = process.argv[2] || ".";
const EXTENSIONS = new Set([".html", ".js", ".mjs", ".ts", ".tsx", ".jsx"]);
const IGNORE_DIRS = new Set(["node_modules", ".git", "dist", "build", ".next"]);

const RULES = [
  {
    name: "Legacy var declaration (use const or let)",
    regex: /\bvar\s+[a-zA-Z_$]/g,
    exts: new Set([".js", ".mjs", ".ts", ".tsx", ".jsx"]),
  },
  {
    name: "Leftover console.log() debug call",
    regex: /\bconsole\.log\s*\(/g,
    exts: new Set([".js", ".mjs", ".ts", ".tsx", ".jsx"]),
  },
  {
    name: "TypeScript any, @ts-ignore, or @ts-nocheck suppression",
    regex: /:\s*any\b|@ts-(ignore|nocheck)\b/g,
    exts: new Set([".ts", ".tsx"]),
  },
  {
    name: "Inline onclick/onchange HTML handler (use event delegation)",
    regex: /\son(click|change|submit|input)\s*=/gi,
    exts: new Set([".html"]),
  },
  {
    name: "Empty catch block (swallowing errors silently)",
    regex: /catch\s*(?:\([^)]*\))?\s*\{\s*\}/g,
    exts: new Set([".js", ".mjs", ".ts", ".tsx", ".jsx"]),
  },
];

function walk(dir, files = []) {
  for (const entry of readdirSync(dir)) {
    if (IGNORE_DIRS.has(entry)) continue;
    const fullPath = join(dir, entry);
    if (statSync(fullPath).isDirectory()) {
      walk(fullPath, files);
    } else if (EXTENSIONS.has(extname(entry))) {
      files.push(fullPath);
    }
  }
  return files;
}

let issues = 0;

for (const file of walk(TARGET_DIR)) {
  const ext = extname(file);
  const content = readFileSync(file, "utf8");
  for (const rule of RULES) {
    if (!rule.exts.has(ext)) continue;
    const matches = content.match(rule.regex);
    if (matches) {
      issues += matches.length;
      console.log(
        "[FAIL] " + file + ": " + rule.name + " (" + matches.length + "x)",
      );
    }
  }
}

if (issues === 0) {
  console.log("[PASS] Clean frontend checks passed with zero issues.");
  process.exit(0);
} else {
  console.log("\nTotal frontend code issues flagged: " + issues);
  process.exit(1);
}
