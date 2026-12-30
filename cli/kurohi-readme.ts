#!/usr/bin/env bun
import { existsSync, mkdirSync, readFileSync, writeFileSync, copyFileSync, cpSync } from "node:fs";
import os from "node:os";
import path from "node:path";

const VERSION = "0.1.0";
const REPO_ROOT = path.resolve(import.meta.dir, "..");
const TEMPLATE_PATH = path.join(REPO_ROOT, "TEMPLATE_README.md");
const SKILL_SRC_DIR = path.join(REPO_ROOT, "skill", "kurohi-readme");
const ASSETS_DIR = path.join(REPO_ROOT, "assets");

const FOOTER_FILES = [
  "footer-kurohi-sumie-waves-dark.png",
  "footer-kurohi-sumie-waves-light.png",
];

interface ProjectMeta {
  title: string;
  repoName: string;
  githubUser: string;
  version: string;
  tagline: string;
  license: string;
  packageManager: string;
  primaryStack: string;
  installCmd: string;
  initCmd: string;
  runCmd: string;
  cliBin: string;
  stacks: Array<{ name: string; logo: string; color: string; url: string }>;
  commands: Array<{ cmd: string; desc: string }>;
  envVars: Array<{ key: string; type: string; def: string; sensitive: boolean; notes: string }>;
}

const KNOWN_STACKS: Record<string, { name: string; logo: string; color: string; url: string }> = {
  rust: { name: "Rust", logo: "rust", color: "ff8c42", url: "https://www.rust-lang.org/" },
  typescript: { name: "TypeScript", logo: "typescript", color: "78dcff", url: "https://www.typescriptlang.org/" },
  bun: { name: "Bun", logo: "bun", color: "ffd07b", url: "https://bun.sh/" },
  node: { name: "Node.js", logo: "nodedotjs", color: "5ee6b0", url: "https://nodejs.org/" },
  react: { name: "React", logo: "react", color: "78dcff", url: "https://react.dev/" },
  next: { name: "Next.js", logo: "nextdotjs", color: "f2ecec", url: "https://nextjs.org/" },
  python: { name: "Python", logo: "python", color: "ffd07b", url: "https://www.python.org/" },
  go: { name: "Go", logo: "go", color: "78dcff", url: "https://go.dev/" },
  sqlite: { name: "SQLite", logo: "sqlite", color: "5ee6b0", url: "https://sqlite.org/" },
  postgres: { name: "PostgreSQL", logo: "postgresql", color: "7aa2ff", url: "https://www.postgresql.org/" },
  tailwind: { name: "Tailwind_CSS", logo: "tailwindcss", color: "78dcff", url: "https://tailwindcss.com/" },
  docker: { name: "Docker", logo: "docker", color: "7aa2ff", url: "https://www.docker.com/" },
};

function readTextIfExists(filePath: string): string | null {
  try {
    return existsSync(filePath) ? readFileSync(filePath, "utf-8") : null;
  } catch {
    return null;
  }
}

function readJsonIfExists(filePath: string): Record<string, any> | null {
  const txt = readTextIfExists(filePath);
  if (!txt) return null;
  try {
    return JSON.parse(txt);
  } catch {
    return null;
  }
}

function parseGitRemote(dir: string): { user: string; repo: string } | null {
  try {
    const proc = Bun.spawnSync(["git", "-C", dir, "remote", "get-url", "origin"], {
      stdout: "pipe",
      stderr: "pipe",
    });
    if (proc.exitCode !== 0) return null;
    const raw = proc.stdout.toString().trim();
    const match = raw.match(/github\.com[:/]([^/]+)\/([^/.]+)(?:\.git)?$/i);
    if (match) return { user: match[1], repo: match[2] };
  } catch {
    // ignore if not a git repo
  }
  return null;
}

function detectLicense(dir: string, fallback?: string): string {
  if (fallback && typeof fallback === "string") return fallback;
  const lic = readTextIfExists(path.join(dir, "LICENSE")) ?? readTextIfExists(path.join(dir, "LICENSE.txt"));
  if (!lic) return "MIT";
  if (/Apache License/i.test(lic)) return "Apache-2.0";
  if (/GNU GENERAL PUBLIC LICENSE/i.test(lic)) return "GPL-3.0";
  if (/Unlicense/i.test(lic)) return "Unlicense";
  if (/MIT License/i.test(lic)) return "MIT";
  return "MIT";
}

function parseEnvExample(dir: string): ProjectMeta["envVars"] {
  const txt =
    readTextIfExists(path.join(dir, ".env.example")) ??
    readTextIfExists(path.join(dir, ".env.sample"));
  if (!txt) {
    return [
      { key: "APP_ENV", type: "Enum", def: "development", sensitive: false, notes: "`development`, `staging`, or `production`" },
      { key: "PORT", type: "u16", def: "3000", sensitive: false, notes: "Local HTTP listen port" },
      { key: "API_SECRET", type: "String", def: "— (required)", sensitive: true, notes: "Inject via secret manager; never commit to Git" },
    ];
  }

  const rows: ProjectMeta["envVars"] = [];
  for (const line of txt.split("\n")) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith("#")) continue;
    const eq = trimmed.indexOf("=");
    if (eq === -1) continue;
    const key = trimmed.slice(0, eq).trim();
    const val = trimmed.slice(eq + 1).trim().replace(/^["']|["']$/g, "");
    const sensitive = /KEY|SECRET|TOKEN|PASS|PWD|AUTH|CREDENTIAL|PRIVATE|DATABASE_URL/i.test(key);
    const type = /^\d+$/.test(val)
      ? "Integer"
      : /^(true|false)$/i.test(val)
        ? "Boolean"
        : /^https?:\/\//i.test(val)
          ? "URL"
          : "String";
    rows.push({
      key,
      type,
      def: sensitive ? "— (required)" : val || "unset",
      sensitive,
      notes: sensitive ? "Redacted from logs; inject at runtime" : "Configured via environment or `.env`",
    });
  }
  return rows.length
    ? rows
    : [{ key: "PORT", type: "u16", def: "3000", sensitive: false, notes: "Local service port" }];
}

function titleCase(str: string): string {
  return str
    .replace(/[-_]+/g, " ")
    .replace(/\b\w/g, (c) => c.toUpperCase());
}

function detectProjectMeta(
  dir: string,
  overrides: { name?: string; repo?: string }
): ProjectMeta {
  const pkg = readJsonIfExists(path.join(dir, "package.json"));
  const onpkg = readJsonIfExists(path.join(dir, "onpkg.json"));
  const cargo = readTextIfExists(path.join(dir, "Cargo.toml"));
  const pyproject = readTextIfExists(path.join(dir, "pyproject.toml"));
  const remote = parseGitRemote(dir);

  let githubUser = remote?.user ?? "aswin402";
  let repoName = remote?.repo ?? path.basename(dir);
  if (overrides.repo && overrides.repo.includes("/")) {
    const [u, r] = overrides.repo.split("/", 2);
    githubUser = u;
    repoName = r;
  }

  let rawName = overrides.name ?? onpkg?.name ?? pkg?.name ?? repoName;
  let version = pkg?.version ?? "0.1.0";
  let tagline = pkg?.description ?? "";

  if (cargo) {
    const cn = cargo.match(/^\s*name\s*=\s*"([^"]+)"/m);
    const cv = cargo.match(/^\s*version\s*=\s*"([^"]+)"/m);
    const cd = cargo.match(/^\s*description\s*=\s*"([^"]+)"/m);
    if (!overrides.name && cn) rawName = cn[1];
    if (cv) version = cv[1];
    if (!tagline && cd) tagline = cd[1];
  } else if (pyproject) {
    const pn = pyproject.match(/^\s*name\s*=\s*"([^"]+)"/m);
    const pv = pyproject.match(/^\s*version\s*=\s*"([^"]+)"/m);
    const pd = pyproject.match(/^\s*description\s*=\s*"([^"]+)"/m);
    if (!overrides.name && pn) rawName = pn[1];
    if (pv) version = pv[1];
    if (!tagline && pd) tagline = pd[1];
  }

  const title = overrides.name ?? titleCase(rawName.replace(/^@[^/]+\//, ""));
  if (!tagline) {
    tagline = `Fast, focused developer toolkit engineered with Kurohi precision.`;
  }

  const pm: string =
    onpkg?.package_manager ??
    (existsSync(path.join(dir, "bun.lock")) || existsSync(path.join(dir, "bun.lockb"))
      ? "bun"
      : cargo
        ? "cargo"
        : pyproject
          ? "uv"
          : "npm");

  // Detect tech stacks
  const foundKeys = new Set<string>();
  const allDeps = {
    ...(pkg?.dependencies ?? {}),
    ...(pkg?.devDependencies ?? {}),
  };
  if (cargo) foundKeys.add("rust");
  if (pm === "bun") foundKeys.add("bun");
  if (pkg && (allDeps.typescript || existsSync(path.join(dir, "tsconfig.json")))) foundKeys.add("typescript");
  if (allDeps.next) foundKeys.add("next");
  if (allDeps.react) foundKeys.add("react");
  if (allDeps.tailwindcss) foundKeys.add("tailwind");
  if (pyproject) foundKeys.add("python");
  if (existsSync(path.join(dir, "go.mod"))) foundKeys.add("go");
  if (existsSync(path.join(dir, "Dockerfile"))) foundKeys.add("docker");
  if (allDeps.pg || allDeps.postgres || allDeps["@prisma/client"]) foundKeys.add("postgres");
  if (allDeps["better-sqlite3"] || (cargo && cargo.includes("rusqlite"))) foundKeys.add("sqlite");
  if (foundKeys.size === 0) {
    foundKeys.add(pm === "bun" ? "bun" : "typescript");
  }

  const stacks = [...foundKeys]
    .slice(0, 5)
    .map((k) => KNOWN_STACKS[k])
    .filter(Boolean);
  const primaryStack = (stacks[0]?.name ?? pm.toUpperCase()).replace(/\s+/g, "_").toUpperCase();

  // Commands & Quickstart
  let installCmd = `${pm} install`;
  let initCmd = `cp .env.example .env`;
  let runCmd = `${pm} run dev`;
  const commands: ProjectMeta["commands"] = [];

  if (pm === "cargo") {
    installCmd = `cargo build --release --locked`;
    initCmd = `cargo test --workspace`;
    runCmd = `cargo run --release`;
    commands.push(
      { cmd: "cargo build --release", desc: "Compile optimized release binary" },
      { cmd: "cargo test --workspace", desc: "Run unit and integration test suites" },
      { cmd: "cargo clippy --all-targets -- -D warnings", desc: "Run strict Clippy lint gate" }
    );
  } else if (pm === "uv") {
    installCmd = `uv sync`;
    initCmd = `cp .env.example .env`;
    runCmd = `uv run main.py`;
    commands.push(
      { cmd: "uv sync", desc: "Install locked Python dependencies" },
      { cmd: "uv run pytest", desc: "Run test suite" }
    );
  } else {
    installCmd = `${pm} install`;
    const scripts: Record<string, string> = pkg?.scripts ?? {};
    const devScript = scripts.dev ? "dev" : scripts.preview ? "preview" : scripts.start ? "start" : null;
    runCmd = devScript ? `${pm} run ${devScript}` : `${pm} start`;
    if (!existsSync(path.join(dir, ".env.example"))) {
      initCmd = `git status`;
    }
    for (const [k, v] of Object.entries(scripts).slice(0, 6)) {
      commands.push({ cmd: `${pm} run ${k}`, desc: `Execute \`${v}\`` });
    }
    if (commands.length === 0) {
      commands.push(
        { cmd: `${pm} install`, desc: "Install workspace dependencies" },
        { cmd: `${pm} test`, desc: "Run project test suite" },
        { cmd: `${pm} run build`, desc: "Compile production output" }
      );
    }
  }

  return {
    title,
    repoName,
    githubUser,
    version,
    tagline,
    license: detectLicense(dir, pkg?.license),
    packageManager: pm,
    primaryStack,
    installCmd,
    initCmd,
    runCmd,
    cliBin: repoName.toLowerCase().replace(/[^a-z0-9-]/g, "-"),
    stacks,
    commands,
    envVars: parseEnvExample(dir),
  };
}

function renderTemplate(meta: ProjectMeta): string {
  let out = readFileSync(TEMPLATE_PATH, "utf-8").replace(
    /^<!--[\s\S]*?-->\s*<!--[\s\S]*?-->\s*/,
    ""
  );

  const envRows = meta.envVars
    .map(
      (e) =>
        `| \`${e.key}\` | \`${e.type}\` | \`${e.def}\` | ${e.sensitive ? "**Yes**" : "No"} | ${e.notes} |`
    )
    .join("\n");

  const cmdRows = meta.commands
    .map((c) => `| \`${c.cmd}\` | ${c.desc} |`)
    .join("\n");

  const stackBadges = meta.stacks
    .map(
      (s) =>
        `[![${s.name}](https://img.shields.io/badge/${s.name}-0d090a?style=for-the-badge&logo=${s.logo}&logoColor=${s.color})](${s.url})`
    )
    .join("\n");

  const replacements: Record<string, string> = {
    "{{PROJECT_TITLE}}": meta.title,
    "{{REPO_NAME}}": meta.repoName,
    "{{GITHUB_USER}}": meta.githubUser,
    "{{VERSION}}": meta.version,
    "{{TAGLINE}}": meta.tagline,
    "{{LICENSE_NAME}}": meta.license,
    "{{PRIMARY_STACK}}": meta.primaryStack,
    "{{CLI_BIN}}": meta.cliBin,
    "{{THESIS_HEADLINE}}": `${meta.title} brings speed, clarity, and craft to your daily workflow.`,
    "{{PULL_QUOTE}}": meta.tagline,
    "{{OVERVIEW_PARAGRAPH}}": `is built with ${meta.stacks.map((s) => s.name.replace("_", " ")).join(", ")} to solve real engineering friction cleanly and deterministically.`,
    "{{FEATURE_1_TITLE}}": "Fast Local-First Ergonomics",
    "{{FEATURE_1_DESC}}": "Starts instantly with sensible defaults and zero unnecessary configuration overhead.",
    "{{FEATURE_2_TITLE}}": "Deterministic Architecture",
    "{{FEATURE_2_DESC}}": "Typed interfaces, explicit invariants, and predictable behavior across local dev and CI.",
    "{{FEATURE_3_TITLE}}": "Security & Secret Hygiene",
    "{{FEATURE_3_DESC}}": "Strict environment validation with zero hardcoded credentials or silent external egress.",
    "{{FEATURE_4_TITLE}}": "Agent & Automation Friendly",
    "{{FEATURE_4_DESC}}": "Canonical commands and structured docs built for both human engineers and AI coding agents.",
    "{{PREVIEW_CAPTION}}": `${meta.title} live interface preview.`,
    "{{INSTALL_CMD}}": meta.installCmd,
    "{{INIT_CMD}}": meta.initCmd,
    "{{RUN_CMD}}": meta.runCmd,
    "{{QUICKSTART_NOTE}}": `Verify everything is running cleanly before making edits.`,
    "{{QUICKSTART_TIP}}": `Check \`onpkg.json\` or \`package.json\` for the full list of workspace scripts.`,
    "{{AGENT_SETUP_PROMPT}}": `Inspect ${meta.repoName}, install dependencies with \`${meta.installCmd}\`, verify the project runs via \`${meta.runCmd}\`, and ensure all tests pass before opening a PR.`,
    "{{BENCHMARK_CONTEXT}}": `Measured locally on representative workloads (replace with real benchmark data or remove if not applicable).`,
    "{{BENCHMARK_1_TITLE}}": "Throughput (ops / sec — higher is better)",
    "{{BENCH_1_VAL}}": "100,000 /s",
    "{{BENCH_1_ALT_A}}": "32,000 /s",
    "{{BENCH_1_ALT_B}}": "14,000 /s",
    "{{BENCHMARK_2_TITLE}}": "Memory Footprint (MB RSS — lower is better)",
    "{{BENCH_2_VAL}}": "18 MB",
    "{{BENCH_2_ALT_B}}": "240 MB",
    "{{BENCH_2_ALT_A}}": "680 MB",
    "{{STAGE_1_NOTES}}": "Zero-copy parsing and strict schema validation",
    "{{STAGE_2_NOTES}}": "Bounded in-memory processing with explicit limits",
    "{{STAGE_3_NOTES}}": "Indexed persistence and fast deterministic queries",
    "{{ENV_TABLE_ROWS}}": envRows,
    "{{COMMANDS_TABLE_ROWS}}": cmdRows,
    "{{STACK_BADGES}}": stackBadges,
  };

  for (const [token, value] of Object.entries(replacements)) {
    out = out.split(token).join(value);
  }
  return out;
}

function printArtPrompts(meta: ProjectMeta) {
  const upperTitle = meta.title.toUpperCase();
  const upperSub = meta.tagline.toUpperCase().slice(0, 56);
  console.log(`\n=== DARK OBSIDIAN HERO BANNER (save as assets/hero-dark.jpg, crop 1280x488) ===\n`);
  console.log(`Act as a world-class logo designer and professional Japanese neo-traditional illustrator.
Create a wide panoramic hero banner (16:9 with generous top/bottom margin for panoramic crop) for a GitHub README for "${upperTitle}" (${meta.tagline}).
ARTISTIC STYLE: Japanese Neo-Traditional Ink & Watercolor Illustration (Ukiyo-e + Sumi-e + neo-traditional tattoo illustration). Bold hand-drawn black ink outlines, intricate organic shapes, visible brushwork, dramatic contrast, natural watercolor washes. NOT clipart, NOT stock vector.
COMPOSITION: Dark Kurohi Obsidian charcoal-black sumi-e textured background (#0c090a to #000000). LEFT: Original Japanese Neo-Traditional circular emblem uniquely symbolizing "${meta.title}" (no reused foxes/dragons) with bold black ink outlines, burnt orange (#ff8c42), fiery crimson (#ff2414), and molten gold (#ffd07b). CENTER: Crisp, accurately spelled warm washi ivory (#f2ecec) typography reading "${upperTitle}" with subtitle "${upperSub}" in ash grey (#c9bec0). RIGHT: Flowing Sumi-e ink waves and glowing crimson/ember watercolor trails.`);

  console.log(`\n=== LIGHT WASHI HERO BANNER (save as assets/hero-light.jpg, crop 1280x488) ===\n`);
  console.log(`Act as a world-class logo designer and professional Japanese neo-traditional illustrator.
Create the Daylight Washi Light Mode counterpart panoramic hero banner (16:9 with generous top/bottom margin for panoramic crop) for "${upperTitle}" (${meta.tagline}).
COMPOSITION: Vintage warm Japanese washi ivory paper background (#f3ecea to #fcfafa) with subtle fiber texture and refined double charcoal ink border. LEFT: Matching Japanese Neo-Traditional circular emblem symbolizing "${meta.title}" in bold charcoal ink outlines (#141011), vermilion crimson (#c4160c), burnt orange (#a64600), and warm ink grey watercolor washes. CENTER: Crisp charcoal-black (#141011) editorial typography reading "${upperTitle}" with subtitle "${upperSub}" in ink grey (#5a4c4f). RIGHT: Sweeping Sumi-e charcoal brushwork and translucent crimson/burnt-orange watercolor washes.`);
  console.log("");
}

function showHelp() {
  console.log(`
kurohi-readme v${VERSION} — Kurohi Master (Clean Final) README Scaffolder

Usage:
  kurohi-readme init [dir] [options]       Scaffold README.md + transparent-top Sumi-e footer PNGs
  kurohi-readme prompt [dir]               Print tailored Japanese Neo-Traditional hero banner prompts
  kurohi-readme install-skill [--target]   Install the global kurohi-readme AI agent skill
  kurohi-readme --help | --version

Options (init):
  --force            Overwrite existing README.md
  --name <Title>     Override detected project title
  --repo <u/r>       Override detected GitHub user/repo slug
  --no-assets        Skip copying transparent-top footer PNGs into assets/
`);
}

function main() {
  const args = process.argv.slice(2);
  const cmd = args[0];

  if (!cmd || cmd === "-h" || cmd === "--help") {
    showHelp();
    return;
  }
  if (cmd === "-v" || cmd === "--version") {
    console.log(`kurohi-readme ${VERSION}`);
    return;
  }

  let targetArg = ".";
  let force = false;
  let noAssets = false;
  let nameOverride: string | undefined;
  let repoOverride: string | undefined;
  let skillTarget: string | undefined;

  for (let i = 1; i < args.length; i++) {
    const a = args[i];
    if (a === "--force" || a === "-f") force = true;
    else if (a === "--no-assets") noAssets = true;
    else if (a === "--name" && args[i + 1]) nameOverride = args[++i];
    else if (a === "--repo" && args[i + 1]) repoOverride = args[++i];
    else if (a === "--target" && args[i + 1]) skillTarget = args[++i];
    else if (!a.startsWith("-")) targetArg = a;
  }

  if (cmd === "install-skill") {
    const dest = path.resolve(
      skillTarget ?? path.join(os.homedir(), ".gemini", "config", "skills", "kurohi-readme")
    );
    mkdirSync(path.dirname(dest), { recursive: true });
    cpSync(SKILL_SRC_DIR, dest, { recursive: true, force: true });
    console.log(`Installed kurohi-readme skill to: ${dest}`);
    console.log(`Files: SKILL.md, templates/TEMPLATE_README.md, assets/footer-kurohi-sumie-waves-{dark,light}.png`);
    return;
  }

  const targetDir = path.resolve(targetArg);
  if (!existsSync(targetDir)) {
    console.error(`Error: target directory does not exist: ${targetDir}`);
    process.exit(1);
  }

  const meta = detectProjectMeta(targetDir, { name: nameOverride, repo: repoOverride });

  if (cmd === "prompt") {
    printArtPrompts(meta);
    return;
  }

  if (cmd === "init") {
    const readmeDest = path.join(targetDir, "README.md");
    if (existsSync(readmeDest) && !force) {
      console.error(`Refusing to overwrite existing ${readmeDest}. Pass --force to overwrite.`);
      process.exit(1);
    }

    if (!noAssets) {
      const destAssets = path.join(targetDir, "assets");
      mkdirSync(destAssets, { recursive: true });
      for (const fname of FOOTER_FILES) {
        copyFileSync(path.join(ASSETS_DIR, fname), path.join(destAssets, fname));
      }
      console.log(`Copied transparent-top Sumi-e wave footers -> ${destAssets}/`);
    }

    const rendered = renderTemplate(meta);
    writeFileSync(readmeDest, rendered, "utf-8");

    console.log(`\nScaffolded Kurohi Master (Clean Final) README:`);
    console.log(`  File:   ${readmeDest}`);
    console.log(`  Repo:   ${meta.githubUser}/${meta.repoName} (v${meta.version}, ${meta.license})`);
    console.log(`  Stack:  ${meta.stacks.map((s) => s.name).join(", ")}`);
    console.log(`\nNext steps:`);
    console.log(`  1. Run \`kurohi-readme prompt\` to get custom Japanese Neo-Traditional Dark & Light hero banner prompts.`);
    console.log(`  2. Save your generated banners to assets/hero-dark.jpg and assets/hero-light.jpg (1280x488).`);
    console.log(`  3. Refine Highlights, Benchmarks, and Accordion sections to match your repo.\n`);
    return;
  }

  console.error(`Unknown command: ${cmd}`);
  showHelp();
  process.exit(1);
}

main();
