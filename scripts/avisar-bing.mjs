// Avisa o Bing (IndexNow) quais páginas mudaram. Não faz parte do build.
// Sem --enviar, só mostra a lista. Uso: node scripts/avisar-bing.mjs [--enviar] [/pagina ...]
import { readFile } from "node:fs/promises";

const key = "ece04c659368b8ce5d4e65b0f87dbb1a"; // chave pública: precisa estar no ar em /<chave>.txt
const host = "www.cuidary.com.br";
const chosen = process.argv.slice(2).filter((arg) => arg.startsWith("/"));
const xml = await readFile(new URL("../public/sitemap.xml", import.meta.url), "utf8");
const all = [...xml.matchAll(/<loc>([^<]+)/g)].map((match) => match[1]);
const urlList = chosen.length ? all.filter((url) => chosen.includes(new URL(url).pathname)) : all;
if (!urlList.length) throw new Error("Nenhuma página do sitemap corresponde ao pedido.");
console.log(urlList.join("\n"));
if (!process.argv.includes("--enviar")) {
  console.log(`${urlList.length} páginas. Nada foi enviado.`);
} else {
  const live = await fetch(`https://${host}/${key}.txt`);
  if (!live.ok || (await live.text()).trim() !== key) throw new Error("A chave ainda não está no ar.");
  const answer = await fetch("https://api.indexnow.org/indexnow", {
    method: "POST",
    headers: { "Content-Type": "application/json; charset=utf-8" },
    body: JSON.stringify({ host, key, keyLocation: `https://${host}/${key}.txt`, urlList }),
  });
  console.log(`Resposta: ${answer.status}`);
  if (!answer.ok) process.exit(1);
}
