// Confere o que foi montado em dist (SEO-001). Falha com código 1.
import { readFile } from "node:fs/promises";
import { SEO_BASE_URL, seoPages, planSeo, hiddenPlanSlugs, teamPages } from "../src/seoData.js";

const ORPHANS = ["castracao-gato-entre-rios-de-minas", "veterinario-perto-de-mim-entre-rios-de-minas", "emergencia-veterinaria-quando-procurar", "clinica-ou-hospital-veterinario", "plano-veterinario-vale-a-pena", "quanto-custa-consulta-veterinaria-entre-rios-de-minas", "vacinas-para-caes-entre-rios-de-minas", "vacinas-para-gatos-entre-rios-de-minas", "meu-cachorro-esta-vomitando-quando-ir-ao-veterinario", "gato-sem-comer-quando-procurar-veterinario"];
const paths = ["/", ...seoPages.map((p) => `/${p.slug}`), ...Object.keys(planSeo).filter((s) => !hiddenPlanSlugs.has(s)).map((s) => `/planos/${s}`), ...teamPages.map((p) => `/${p.slug}`)];
const read = (path) => readFile(new URL(`../dist${path === "/" ? "" : path}/index.html`, import.meta.url), "utf8");
const sitemap = new Set([...(await readFile(new URL("../dist/sitemap.xml", import.meta.url), "utf8")).matchAll(/<loc>([^<]+)/g)].map((m) => m[1].replace(SEO_BASE_URL, "") || "/"));
const errors = [], seen = { título: new Map(), descrição: new Map() }, inbound = new Map(), hospitals = new Set(), words = [];
const check = (ok, message) => { if (!ok) errors.push(message); };

for (const path of paths) {
  const html = await read(path);
  const body = html.split('<div id="root">')[1] || "";
  const count = body.replace(/<script[\s\S]*?<\/script>/g, "").replace(/<footer[\s\S]*?<\/footer>/g, "").replace(/<[^>]+>/g, " ").split(/\s+/).filter(Boolean).length;
  words.push(count);
  check(count >= (path.startsWith("/equipe/") ? 40 : 100), `${path}: só ${count} palavras`);
  check((body.match(/<h1[\s>]/g) || []).length === 1, `${path}: H1 não é único`);
  const canonical = html.match(/<link rel="canonical" href="([^"]*)/)?.[1];
  check(canonical === `${SEO_BASE_URL}${path}`, `${path}: canonical ${canonical}`);
  for (const [name, regex] of [["título", /<title>([^<]*)/], ["descrição", /<meta name="description" content="([^"]*)/]]) {
    const value = html.match(regex)?.[1];
    check(value && !seen[name].has(value), `${path}: ${name} vazio ou repetido em ${seen[name].get(value)}`);
    seen[name].set(value, path);
  }
  check(sitemap.has(path), `${path}: fora do sitemap`);
  check(!/noindex/i.test(html), `${path}: noindex`);
  const nodes = [...html.matchAll(/<script id="[^"]*" type="application\/ld\+json">([\s\S]*?)<\/script>/g)].flatMap((m) => [JSON.parse(m[1])].flat());
  const hospital = nodes.filter((n) => n["@type"] === "VeterinaryCare");
  check(hospital.length === 1, `${path}: ${hospital.length} descrições do hospital`);
  hospital.forEach((n) => hospitals.add(JSON.stringify(n)));
  check(!nodes.some((n) => n["@type"] === "FAQPage"), `${path}: FAQPage`);
  check(path === "/" || nodes.find((n) => n["@type"] === "BreadcrumbList")?.itemListElement.at(-1).item === canonical, `${path}: trilha`);
  for (const [, href] of body.replace(/<footer[\s\S]*?<\/footer>/g, "").matchAll(/<a [^>]*href="(\/[^"]*)"/g)) {
    const target = href.split("#")[0] || "/";
    check(sitemap.has(target), `${path}: link para ${href}, que não existe`);
    if (target !== path) inbound.set(target, (inbound.get(target) || new Set()).add(path));
  }
}
check(hospitals.size === 1, `${hospitals.size} versões da descrição do hospital`);
for (const slug of ORPHANS) check((inbound.get(`/${slug}`)?.size || 0) >= 2, `/${slug}: menos de dois links`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`SEO: ${paths.length} páginas conferidas, de ${Math.min(...words)} a ${Math.max(...words)} palavras, sem erro.`);
