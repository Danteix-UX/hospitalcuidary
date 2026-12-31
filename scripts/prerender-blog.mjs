import { readFile, writeFile, mkdir } from "node:fs/promises";
import { join, dirname } from "node:path";
import { createServer } from "vite";
import React from "react";
import { renderToString } from "react-dom/server";
import { blogPosts, blogSchema } from "../src/blogData.js";
import { SEO_BASE_URL } from "../src/seoData.js";

const template = await readFile(new URL("../dist/index.html", import.meta.url), "utf8");
const escape = (value) => String(value).replaceAll("&", "&amp;").replaceAll('"', "&quot;").replaceAll("<", "&lt;");
const server = await createServer({ server: { middlewareMode: true }, appType: "custom" });
try {
  const { BlogView } = await server.ssrLoadModule("/src/App.jsx");
  for (const post of [null, ...blogPosts]) {
    const path = post ? `/blog/${post.slug}` : "/blog";
    const url = `${SEO_BASE_URL}${path}`;
    const title = post ? `${post.title}: sinais e cuidados | Cuidary` : "Revista Cuidary | Saúde de cães e gatos";
    const description = post?.description || "Explore artigos da Revista Cuidary sobre doenças, prevenção e cuidados com cães e gatos.";
    const schema = JSON.stringify(blogSchema(post, SEO_BASE_URL)).replaceAll("<", "\\u003c");
    const markup = renderToString(React.createElement(BlogView, { post }));
    const html = template
      .replace(/<title>.*?<\/title>/s, `<title>${escape(title)}</title>`)
      .replace(/<link rel="canonical" href="[^"]*"\s*\/>/, `<link rel="canonical" href="${url}" />`)
      .replace(/<meta name="description" content="[^"]*"\s*\/>/, `<meta name="description" content="${escape(description)}" />`)
      .replace(/<meta property="og:title" content="[^"]*"\s*\/>/, `<meta property="og:title" content="${escape(title)}" />`)
      .replace(/<meta property="og:description" content="[^"]*"\s*\/>/, `<meta property="og:description" content="${escape(description)}" />`)
      .replace(/<meta property="og:url" content="[^"]*"\s*\/>/, `<meta property="og:url" content="${url}" />`)
      .replace(/<meta property="og:image" content="[^"]*"\s*\/>/, `<meta property="og:image" content="${post ? `${SEO_BASE_URL}/assets/blog/${post.slug}.jpg?v=20261231` : `${SEO_BASE_URL}/assets/blog/cinomose-em-caes.jpg?v=20261231`}" />`)
      .replace(/<meta property="og:type" content="[^"]*"\s*\/>/, `<meta property="og:type" content="${post ? "article" : "website"}" />`)
      .replace(/\s*<script id="website-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/, "")
      .replace(/<script id="seo-jsonld" type="application\/ld\+json">[\s\S]*?<\/script>/, `<script id="seo-jsonld" type="application/ld+json">${schema}</script>`)
      .replace('<div id="root"></div>', `<div id="root">${markup}</div>`);
    const output = join("dist", path.slice(1), "index.html");
    await mkdir(dirname(output), { recursive: true });
    await writeFile(output, html, "utf8");
  }
  console.log(`Blog: ${blogPosts.length} artigos e índice pré-renderizados.`);
} finally {
  await server.close();
}
