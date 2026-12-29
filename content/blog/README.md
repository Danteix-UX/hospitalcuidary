# Conteúdo editorial Cuidary

Os artigos ficam separados da interface, mas no mesmo repositório e deploy do site. Isso mantém URLs, identidade visual e SEO consistentes sem exigir outro sistema.

- Um arquivo JS por artigo: slug, data de atualização, seções e referências.
- `index.js` registra os documentos. `src/blogData.js` mantém títulos, categorias e descrições.
- `src/Blog.jsx` e `src/blog.css` controlam a apresentação; não inserir layout nos textos.
- Capas: `public/assets/blog/<slug>.jpg`.
- Autor editorial: Carlos Almeida. Não atribuir revisão clínica sem revisão real de profissional identificado.
- Escrever conteúdo original, explicar termos, distinguir suspeita de diagnóstico, indicar sinais de urgência e evitar doses ou automedicação. Conferir fontes clínicas atualizadas.
- Antes de publicar: `npm run build` e `node scripts/check-blog.mjs`, além de testes visuais e de navegação.
- `baseline.json` registra o tamanho anterior para verificar a expansão mínima solicitada; não alterar para fazer o teste passar.

Um CMS pode ser incorporado futuramente se houver editores não técnicos ou fluxo de aprovação. Por enquanto esta estrutura evita duplicar hospedagem e facilita revisão, histórico e colaboração com IA.
