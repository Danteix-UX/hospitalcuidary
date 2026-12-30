import { readFile, writeFile, mkdir } from "node:fs/promises";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";
import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { SEO_BASE_URL, homeSeo, seoPages, planSeo, hiddenPlanSlugs, teamPages } from "../src/seoData.js";
import { hospitalSchema, landingSchema, planSchema, teamSchema } from "../src/schema.js";

// Roda depois de prerender-blog.mjs, que precisa do modelo com a raiz vazia.
const distPath = fileURLToPath(new URL("../dist/", import.meta.url));
const template = await readFile(join(distPath, "index.html"), "utf8");
const EMPTY_ROOT = '<div id="root"></div>';
if (!template.includes(EMPTY_ROOT)) throw new Error("dist/index.html sem a raiz vazia: rode o vite build antes.");

const escapeAttr = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const json = (value) => JSON.stringify(value).replaceAll("<", "\\u003c");
const entries = [
  ...seoPages.map((page) => ({ path: `/${page.slug}`, ...page, schema: landingSchema(page) })),
  ...Object.entries(planSeo).filter(([slug]) => !hiddenPlanSlugs.has(slug))
    .map(([slug, page]) => ({ path: `/planos/${slug}`, ...page, schema: planSchema(slug, page) })),
  ...teamPages.map((page) => ({ path: `/${page.slug}`, ...page, schema: teamSchema(page) })),
  { path: "/", ...homeSeo, schema: [hospitalSchema] },
];

const fillPage = (entry, markup) => {
  const canonical = `${SEO_BASE_URL}${entry.path === "/" ? "/" : entry.path}`;
  const html = template
    .replace(/<title>.*?<\/title>/s, () => `<title>${escapeAttr(entry.title)}</title>`)
    .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, () => `<link rel="canonical" href="${canonical}" />`)
    .replace(/<meta name="description" content="[^"]*"\s*\/>/, () => `<meta name="description" content="${escapeAttr(entry.description)}" />`)
    .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, () => `<meta property="og:title" content="${escapeAttr(entry.title)}" />`)
    .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, () => `<meta property="og:description" content="${escapeAttr(entry.description)}" />`)
    .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, () => `<meta property="og:url" content="${canonical}" />`)
    .replace(/<script id="seo-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/, () => `<script id="seo-jsonld" type="application/ld+json">${json(entry.schema)}</script>`)
    .replace(EMPTY_ROOT, () => `<div id="root">${markup}</div>`);
  return entry.path === "/" ? html : html.replace(/\s*<script id="website-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/, "");
};
const save = async (path, html) => {
  const output = join(distPath, path.replace(/^\//, ""), "index.html");
  await mkdir(dirname(output), { recursive: true });
  await writeFile(output, html, "utf8");
};

const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { default: App } = await server.ssrLoadModule("/src/App.jsx");
  // A Vercel entrega a inicial a endereço sem arquivo: estes dois ficam com a raiz vazia para não mostrar a inicial antes da página certa.
  for (const path of ["/inauguracao", "/planos/basic"]) await save(path, template);
  for (const entry of entries) {
    await save(entry.path, fillPage(entry, renderToString(React.createElement(App, { serverPath: entry.path }))));
  }
} finally {
  await server.close();
}
console.log(`${entries.length} páginas geradas com texto completo no HTML.`);
