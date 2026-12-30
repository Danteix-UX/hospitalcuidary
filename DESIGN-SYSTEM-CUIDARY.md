# Design system — Cuidary

Guia de referência para projetar, escrever ou implementar páginas e componentes da Cuidary sem perder consistência com o site existente. Baseado no código atual (`src/App.jsx`, `src/styles.css`, `src/coverageData.js` e `src/seoData.js`) e nos assets do projeto.

> **Regra principal:** antes de adicionar algo, confira o componente e o padrão existente. Preserve o conteúdo, os dados comerciais e a identidade da marca. Não invente benefícios, preços, prazos, títulos de seção ou serviços.

## 1. Marca e linguagem

- Nome: **Cuidary**. É um hospital veterinário em Entre Rios de Minas, MG.
- O programa de planos chama-se **Pet Club** — não “CuidaryClub”.
- Escreva em português brasileiro, com tom acolhedor, claro, direto e confiável. Prefira frases curtas e explicações simples.
- Use “pet”, “tutor” e “cães e gatos” de forma natural. Não prometa resultados clínicos nem faça afirmações que não estejam no conteúdo aprovado.
- Não criar títulos, chamadas ou seções novas por iniciativa própria se isso alterar a estrutura aprovada. Reaproveite a hierarquia e o vocabulário já usados.

## 2. Identidade visual

### Cores

Os tokens globais estão em `src/styles.css` (`:root`). Use-os em vez de criar tons quase iguais:

| Token | Valor atual | Uso típico |
|---|---|---|
| `--brand` | `#916eff` | Roxo principal, botões e destaques |
| `--brand-rich` | `#8462ee` | Variação intensa de roxo |
| `--brand-dark` | `#574299` | Roxo escuro, texto e links sobre fundos claros |
| `--brand-more` | `#7458cc` | Roxo intermediário, estados de hover e texto de apoio |
| `--brand-light` | `#bda8ff` | Roxo claro |
| `--brand-less` | `#a78bff` | Roxo claro de apoio |
| `--brand-lightest` | `#e9e2ff` | Superfícies lilás claras |
| `--paper` | `#fdfdff` | Fundo claro principal |
| `--ink` | `#1a103d` | Texto principal escuro |
| `--muted` | `#6b6281` | Texto secundário |
| `--orange` | `#ffc069` | Contraste quente, selo ou contorno de destaque |
| `--mint` | `#08cdb1` | Acento pontual, especialmente WhatsApp |

O roxo é a cor central da marca; laranja é acento, não uma segunda cor dominante. Fundos claros usam roxos escuros para manter contraste. Não usar texto lavanda claro em fundo branco quando isso prejudicar a leitura. Nos elementos translúcidos/glass, existem os tokens `--glass-clear-fill`, `--glass-tint-fill` e `--glass-regular-fill`.

### Tipografia

- Fonte primária: **Fustat**, pesos 400, 500, 600 e 700.
- Fallback: **Poppins** (400, 500 e 600), conforme import existente.
- Títulos usam escala fluida e peso/entrelinha ajustados por componente; preserve o estilo e a quebra de linha responsiva existentes.
- Serifas aparecem pontualmente como contraste editorial em peças específicas; não substituir a tipografia geral por uma fonte serifada.

### Formas, contornos e efeitos

- Botões principais são cápsulas (raio `999px`), altura mínima aproximada de `54px`, com fundo roxo e texto branco.
- Cards usam cantos generosos (frequentemente 24–36px), bordas finas lilás e fundos limpos. O raio varia conforme a peça: não arredonde indiscriminadamente todos os elementos.
- Use sombra leve e glow com moderação. O visual deve continuar leve, com bastante espaço e sem excesso de decoração.
- Glass/transparência aparece em áreas específicas sobre fotografia. Deve manter legibilidade e não substituir superfícies sólidas quando o conteúdo exigir leitura clara.
- Foco de teclado precisa continuar visível; controles devem ter estados hover/focus coerentes com o roxo da marca.

## 3. Logo, ícones e imagens

- Assets oficiais estão em `public/assets/`. Reutilize os arquivos existentes, em especial `logo.svg`, `logo-dark.svg`, `brand-heart.svg` e os ícones/ilustrações da marca.
- A variante clara (`logo.svg`) é para fundos escuros; a escura (`logo-dark.svg`) é para fundos claros. O componente `Logo` já implementa essa escolha via `variant`.
- Não aplique filtros para “branquear” ou mudar a cor da logo. Não estique, redesenhe ou distorça logos e ícones.
- Prefira as fotografias reais já aprovadas em `public/assets/` (estrutura, equipe, serviços e depoimentos). Preserve proporção; use `object-fit: cover` apenas para enquadrar cards e ajuste `object-position` quando necessário, sem deformar pessoas ou animais.
- Não use prints de referência/Figma como imagem de produção. Use os assets finais exportados.
- Antes de substituir uma imagem, confirme o nome e o destino do asset no componente correspondente.

## 4. Layout e espaçamento

- O container global tem largura máxima `1440px` e margens laterais fluidas (`.container`). Reutilize `.container` para alinhar seções.
- O CSS atual não define uma escala formal completa de espaçamento. Siga os valores dos componentes vizinhos e evite introduzir uma escala paralela sem necessidade.
- Alinhe títulos, conteúdo e cards ao mesmo eixo da seção. Mantenha respiro entre blocos e evite encostar texto em fotos ou controles.
- Priorize hierarquia simples: eyebrow/label pequeno, título principal, descrição breve e ação. Não acrescente camadas de títulos sem validar com a estrutura existente.
- O `body` suporta telas desde 320px e oculta overflow horizontal global; isso não deve mascarar conteúdo cortado. Corrija o componente que transborda.

## 5. Componentes e padrões existentes

### Cabeçalho e navegação

- Componente: `Header` em `src/App.jsx`.
- Navegação atual: **Hospital**, **Estrutura**, **Serviços**, **Especialidades** e **Pet Club**; CTA “Área do cliente”.
- O tema do cabeçalho decide logo e contraste. Em fundos claros use a versão escura da logo e textos escuros; sobre hero/fundo escuro use a versão clara.
- Em telas menores, o menu vira navegação compacta. Preserve `aria-label`, `aria-expanded`, fechamento ao escolher link e alvos de toque confortáveis.

### Botões e links

- O componente `Button` fornece o estilo da marca e, por padrão, uma seta decorativa. Desative a seta (`showArrow={false}`) quando a referência pedir apenas texto/ação simples.
- Diferencie CTA primário (roxo preenchido) de link secundário (texto/contorno). Não transforme todo link em botão.
- Preserve destino, texto e comportamento dos links; links de plano devem apontar ao plano escolhido, não selecionar outro silenciosamente.

### Cards, carrosséis e faixas de conteúdo

- Cards devem seguir as bordas, superfícies, tipografia e espaçamentos do bloco em que aparecem.
- Carrosséis existentes incluem estrutura, equipe, planos, depoimentos e faixas de especialidades. Reutilize os hooks/componentes (`AutoCarousel`, `useMobileCarousel`) em vez de criar mecanismos concorrentes.
- A interação deve permitir avançar/voltar por gesto quando aplicável; não pode bloquear a rolagem vertical da página. Use `touch-action` compatível (`pan-x pan-y`) e preserve acessibilidade por teclado quando houver controles.
- Autoplay é complementar, não deve impedir controle manual. Respeite pausa em interação e `prefers-reduced-motion`.

### Planos e tabela comparativa

- A apresentação usa cards de planos e comparação própria; mantenha alinhamento, leitura rápida e destaque visual do Premium como está no sistema.
- O Premium pode depender do porte do pet; a seleção deve estar clara e o preço deve acompanhar a opção selecionada.
- A tabela de comparação não deve ser comprimida em várias colunas ilegíveis no celular. Em telas menores, use o modo de cartões/linhas adaptado já implementado.
- O plano Basic está oculto no momento, mas seu conteúdo/código está preservado. Não remover dados nem reexibi-lo sem pedido explícito. Planos ativos devem continuar centralizados quando houver menos cards.
- As coberturas detalhadas são agrupadas por categoria, com benefício e carência. Em telas pequenas, cada procedimento deve continuar associado visualmente ao benefício e à carência.

### FAQ, rodapé e WhatsApp

- FAQ usa o padrão nativo expansível (`details`/`summary`); mantenha operação por teclado e foco.
- Rodapé reúne contatos e navegação para páginas úteis/SEO conforme implementado. Em novas páginas do site, preserve o rodapé compartilhado salvo quando for uma landing page deliberadamente independente.
- O botão flutuante do WhatsApp é discreto, fixo no canto inferior direito e não deve cobrir CTAs, campos, avisos de consentimento ou conteúdo no mobile.

### Página de inauguração/captura

- É uma landing page visualmente alinhada à marca, mas com composição própria: arte do evento e formulário.
- Não alterar campos, obrigatoriedade, validação ou integração sem conferir o componente atual e a configuração do endpoint. Não colocar segredos no frontend.

## 6. Páginas e fontes de verdade

O site é majoritariamente implementado em `src/App.jsx`; estilos globais e responsivos estão em `src/styles.css`.

| Conteúdo | Fonte atual |
|---|---|
| Preços, planos, resumo de benefícios e comparação | Arrays `plans`, `planFeatures`, `catPlanFeatures` e `planComparisonRows` em `src/App.jsx` |
| Porte e preço por porte | `premiumSizeOptions` em `src/coverageData.js` |
| Procedimentos, categorias e carências | `coverageCategories` em `src/coverageData.js` e lógica de exibição em `CoverageBenefit`/`CoveragePage` |
| Páginas locais de informação/SEO | `src/seoData.js` e `SeoLandingPage` |
| Equipe | dados e componente em `src/App.jsx`; fotos correspondentes em `public/assets/` |
| Navegação, home e rotas de planos | roteamento/seleção de página em `src/App.jsx` |
| Tokens e adaptação visual | `src/styles.css` |

**Dados comerciais são voláteis.** Antes de escrever ou alterar preço, benefício, desconto, quantidade, espécie elegível ou carência, consulte a fonte atual no código e valide com a instrução mais recente do responsável. Não copie valores deste documento para conteúdo de venda. Se houver conflito, não decida por conta própria: sinalize o conflito e mantenha o dado já aprovado até esclarecimento.

## 7. Responsividade e acessibilidade

- Desktop: use o container e grids atuais; não estique conteúdo textual por toda a largura da tela.
- Tablet: reorganize colunas antes de comprimir cards/controles. Confira orientação retrato e paisagem.
- Mobile: empilhe conteúdo quando necessário; carrosséis horizontais devem mostrar que há mais itens e permitir swipe. Botões e campos ocupam largura disponível sem cortar rótulos.
- Teste pelo menos 320–375px, 390–430px, tablet (~768–1024px) e desktop amplo. Verifique também zoom do navegador e orientação.
- Nunca use largura fixa de desktop para conteúdo principal móvel. Revise títulos longos, português acentuado, preços, tabelas, navegação e imagens.
- Mantenha HTML semântico, labels associados aos campos, nomes acessíveis em botões/ícones, contraste suficiente e navegação por teclado.
- Existe tratamento global para `prefers-reduced-motion` em `src/styles.css`. Novas animações devem respeitá-lo.

## 8. Regras para alterações futuras (checklist para IA)

1. Identifique a página/componente e leia o código e CSS atuais antes de editar.
2. Procure reutilizar componente, token, asset e comportamento já existente.
3. Preserve conteúdo aprovado: não invente seção, título, preço, procedimento, desconto, carência, promessa ou destino de link.
4. Confirme se a mudança vale para home, página de planos, coberturas, páginas SEO e mobile — aplique apenas onde solicitado, sem esquecer instâncias compartilhadas.
5. Use a logo/asset correto para o fundo e preserve proporções das imagens.
6. Faça a alteração responsiva em conjunto com desktop; valide carrossel e rolagem por toque sem travar o scroll vertical.
7. Rode os checks disponíveis (`npm run build` e/ou lint/teste definido no `package.json`) e corrija regressões relacionadas.
8. Informe com clareza o que mudou e o que não foi possível validar. Não diga que publicou/deployou sem confirmar a implantação.

## 9. Referência técnica rápida

- Tokens, estilos e breakpoints: `src/styles.css`.
- Componentes e estrutura da aplicação: `src/App.jsx`.
- Dados de cobertura e porte: `src/coverageData.js`.
- Conteúdo de páginas SEO: `src/seoData.js`.
- Imagens, logos e ícones oficiais: `public/assets/`.
- Importações atuais: Fustat e Poppins pelo Google Fonts.

Este guia descreve o sistema implementado hoje, não substitui aprovação comercial/editorial nem a conferência da fonte de dados atual.
