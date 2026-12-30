import { readdirSync, existsSync, statSync } from "node:fs";
import path from "node:path";

const ROOT = path.resolve(import.meta.dir, "..");
const PREVIEW_HTML = path.join(import.meta.dir, "index.html");
const PORT = Number(process.env.PORT ?? 4173);

interface DocEntry {
  id: string;
  group: "Overview" | "Kurohi Fusions" | "Base Templates";
  number?: string;
  title: string;
  subtitle: string;
  path: string;
}

const TEMPLATE_META: Record<string, { title: string; subtitle: string; group?: "Kurohi Fusions" | "Base Templates" }> = {
  "01-best-readme-classic": { title: "Best-README Classic", subtitle: "othneildrew shields & ToC" },
  "02-vercel-linear-minimal": { title: "Vercel / Linear Minimal", subtitle: "Ultra-clean zero clutter" },
  "03-bento-visual-showcase": { title: "Bento Visual Showcase", subtitle: "Hero banner & 2x2 cards" },
  "04-terminal-hacker-cli": { title: "Terminal & Hacker CLI", subtitle: "ASCII banner & Unix recipes" },
  "05-engineering-blueprint": { title: "Engineering Blueprint", subtitle: "Mermaid topology & ADRs" },
  "06-editorial-narrative": { title: "Editorial Narrative", subtitle: "Essay & philosophy prose" },
  "07-docs-hub-navigation": { title: "Docs Hub & Portal", subtitle: "Monorepo nav & packages" },
  "08-benchmark-performance": { title: "Benchmark & Specs Sheet", subtitle: "KPI tables & ASCII bars" },
  "09-api-sdk-reference": { title: "API & SDK Reference", subtitle: "Code-first library sheet" },
  "10-interactive-accordion": { title: "Interactive Accordion", subtitle: "Foldable zero-scroll layout" },
  "11-enterprise-production": { title: "Enterprise Production", subtitle: "SRE, Docker & security" },
  "12-cyberpunk-neon-dark": { title: "Cyberpunk Neon Dark", subtitle: "Bold neon banner & wave" },
  "13-swiss-typographic-grid": { title: "Swiss Typographic Grid", subtitle: "Monochrome precision manual" },
  "14-ai-agent-native": { title: "AI & Agent-Native", subtitle: "Human + MCP & AGENTS.md" },
  "15-universal-hybrid-pro": { title: "Universal Hybrid Pro", subtitle: "Golden-ratio house style" },
  "16-kurohi-master-fusion": { title: "Kurohi Master (Ukiyo-e Waves)", subtitle: "Flagship + Transparent Waves PNG", group: "Kurohi Fusions" },
  "17-kurohi-best-readme-edition": { title: "Kurohi × Best-README", subtitle: "Emblem + ToC + Sumi-e Seal PNG", group: "Kurohi Fusions" },
  "18-kurohi-bento-accordion-pro": { title: "Kurohi Bento + Accordion", subtitle: "Compact + Ukiyo-e Waves PNG", group: "Kurohi Fusions" },
  "19-kurohi-perf-architect": { title: "Kurohi Perf & Systems", subtitle: "Split Emblem + ECG Horizon", group: "Kurohi Fusions" },
  "20-kurohi-editorial-showcase": { title: "Kurohi Editorial Washi", subtitle: "Story + Blood Moon Ridge", group: "Kurohi Fusions" },
  "21-kurohi-universal-signature": { title: "Kurohi Universal Signature", subtitle: "One house style + Spectrum", group: "Kurohi Fusions" },
  "22-kurohi-master-sumie-seal": { title: "Kurohi Master (Sumi-e Seal)", subtitle: "Flagship + Sumi-e 黒火 Seal PNG", group: "Kurohi Fusions" },
  "23-kurohi-master-clean": { title: "Kurohi Master (Clean Final)", subtitle: "Clean Header + Seal-Free Sumi-e PNG", group: "Kurohi Fusions" },
};

function humanizeSlug(slug: string): string {
  return slug
    .replace(/^\d+-/, "")
    .split("-")
    .map((w) => (w ? w[0].toUpperCase() + w.slice(1) : ""))
    .join(" ");
}

function listDocs(): DocEntry[] {
  const docs: DocEntry[] = [];

  if (existsSync(path.join(ROOT, "README.md"))) {
    docs.push({
      id: "README.md",
      group: "Overview",
      title: "Master Gallery",
      subtitle: "Side-by-side matrix & guide",
      path: "README.md",
    });
  }

  if (existsSync(path.join(ROOT, "COMPONENTS.md"))) {
    docs.push({
      id: "COMPONENTS.md",
      group: "Overview",
      title: "Components Kit",
      subtitle: "Mix-and-match GFM blocks",
      path: "COMPONENTS.md",
    });
  }

  if (existsSync(path.join(ROOT, "CHANGELOG.md"))) {
    docs.push({
      id: "CHANGELOG.md",
      group: "Overview",
      title: "Changelog (v0.1.0)",
      subtitle: "Release history & highlights",
      path: "CHANGELOG.md",
    });
  }

  if (existsSync(path.join(ROOT, "TEMPLATE_README.md"))) {
    docs.push({
      id: "TEMPLATE_README.md",
      group: "Overview",
      title: "Blank Master Template",
      subtitle: "Copy-paste #23 starter",
      path: "TEMPLATE_README.md",
    });
  }

  if (existsSync(path.join(ROOT, "PROMPT.md"))) {
    docs.push({
      id: "PROMPT.md",
      group: "Overview",
      title: "Portable AI Prompt",
      subtitle: "Prompt + Neo-Traditional art",
      path: "PROMPT.md",
    });
  }

  const templatesDir = path.join(ROOT, "templates");
  if (existsSync(templatesDir)) {
    const dirs = readdirSync(templatesDir)
      .filter((name) => {
        const full = path.join(templatesDir, name);
        return statSync(full).isDirectory() && existsSync(path.join(full, "README.md"));
      })
      .sort();

    const fusions: DocEntry[] = [];
    const base: DocEntry[] = [];

    for (const dir of dirs) {
      const meta = TEMPLATE_META[dir];
      const numMatch = dir.match(/^(\d+)-/);
      const relPath = `templates/${dir}/README.md`;
      const group = meta?.group ?? "Base Templates";
      const entry: DocEntry = {
        id: relPath,
        group,
        number: numMatch ? numMatch[1] : undefined,
        title: meta?.title ?? humanizeSlug(dir),
        subtitle: meta?.subtitle ?? dir,
        path: relPath,
      };
      if (group === "Kurohi Fusions") fusions.push(entry);
      else base.push(entry);
    }

    docs.push(...fusions, ...base);
  }

  return docs;
}

function safeResolve(relPath: string): string | null {
  const clean = relPath.replace(/^\/+/, "");
  const resolved = path.resolve(ROOT, clean);
  if (resolved !== ROOT && !resolved.startsWith(ROOT + path.sep)) {
    return null;
  }
  return resolved;
}

function contentTypeFor(filePath: string): string {
  const ext = path.extname(filePath).toLowerCase();
  const map: Record<string, string> = {
    ".html": "text/html; charset=utf-8",
    ".css": "text/css; charset=utf-8",
    ".js": "application/javascript; charset=utf-8",
    ".json": "application/json; charset=utf-8",
    ".md": "text/markdown; charset=utf-8",
    ".svg": "image/svg+xml",
    ".png": "image/png",
    ".jpg": "image/jpeg",
    ".jpeg": "image/jpeg",
    ".webp": "image/webp",
    ".gif": "image/gif",
    ".ico": "image/x-icon",
  };
  return map[ext] ?? "application/octet-stream";
}

function startServer(port: number) {
  return Bun.serve({
    hostname: "127.0.0.1",
    port,
    async fetch(req) {
      const url = new URL(req.url);
      const pathname = decodeURIComponent(url.pathname);

      if (pathname === "/" || pathname === "/index.html") {
        return new Response(Bun.file(PREVIEW_HTML), {
          headers: {
            "Content-Type": "text/html; charset=utf-8",
            "Cache-Control": "no-store",
          },
        });
      }

      if (pathname === "/api/docs") {
        return Response.json(
          { docs: listDocs(), root: path.basename(ROOT) },
          { headers: { "Cache-Control": "no-store" } }
        );
      }

      if (pathname === "/api/doc") {
        const requested = url.searchParams.get("path") ?? "README.md";
        const resolved = safeResolve(requested);
        if (!resolved || !existsSync(resolved) || !statSync(resolved).isFile()) {
          return Response.json({ error: "Document not found" }, { status: 404 });
        }
        const markdown = await Bun.file(resolved).text();
        const rel = path.relative(ROOT, resolved).split(path.sep).join("/");
        const dir = path.posix.dirname(rel);
        return Response.json(
          {
            path: rel,
            dir: dir === "." ? "" : dir,
            markdown,
          },
          { headers: { "Cache-Control": "no-store" } }
        );
      }

      const staticPath = safeResolve(pathname);
      if (staticPath && existsSync(staticPath) && statSync(staticPath).isFile()) {
        return new Response(Bun.file(staticPath), {
          headers: {
            "Content-Type": contentTypeFor(staticPath),
            "Cache-Control": "no-store",
          },
        });
      }

      return new Response("Not Found", { status: 404 });
    },
  });
}

let server: ReturnType<typeof startServer>;
try {
  server = startServer(PORT);
} catch {
  server = startServer(0);
}

console.log(`\n  README Style Lab Preview running at:`);
console.log(`  -> http://127.0.0.1:${server.port}\n`);
console.log(`  Shortcuts: [←/→] switch styles · [t] light/dark · [r] raw markdown · [f] shortlist`);
console.log(`  Press Ctrl+C to stop.\n`);
