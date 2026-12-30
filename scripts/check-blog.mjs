import { readFile } from "node:fs/promises";
import assert from "node:assert/strict";
import { blogPosts } from "../src/blogData.js";
import { editorial, editorialDocuments } from "../src/blogEditorial.js";
import { SEO_BASE_URL } from "../src/seoData.js";

assert.equal(blogPosts.length, 25);
assert.equal(new Set(blogPosts.map((post) => post.slug)).size, 25);
const sitemap = await readFile("dist/sitemap.xml", "utf8");
const index = await readFile("dist/blog/index.html", "utf8");
const baseline = JSON.parse(await readFile("content/blog/baseline.json", "utf8"));
for (const post of blogPosts) {
  const url = `${SEO_BASE_URL}/blog/${post.slug}`;
  const html = await readFile(`dist/blog/${post.slug}/index.html`, "utf8");
  assert.ok(post.investigation && post.source.startsWith("https://www.petlove.com.br/dicas/"));
  assert.ok(sitemap.includes(url) && index.includes(`/blog/${post.slug}`));
  assert.ok(html.includes(`rel="canonical" href="${url}"`));
  assert.ok(html.includes('"@type":"BlogPosting"') && html.includes("Equipe Cuidary") && !html.includes("Carlos Almeida"));
  assert.ok(editorial[post.slug]?.length >= 3);
  const words = editorial[post.slug].map(section => section[1]).join(" ").split(/\s+/).length;
  assert.ok(words >= baseline[post.slug] * 3, `${post.slug}: ${words} não atinge 3x`);
  assert.ok(editorialDocuments[post.slug].references.length > 0);
  assert.ok(html.includes("wa.me/5531999116515") && html.includes("Referências e responsabilidade editorial"));
  console.log(`${post.slug}: ${words} palavras, ${(words / baseline[post.slug]).toFixed(2)}x`);
  assert.ok(html.includes(`/assets/blog/${post.slug}.jpg`));
}
console.log("Blog validado: 25 URLs, conteúdo HTML, canonical, sitemap, autoria e WhatsApp.");
