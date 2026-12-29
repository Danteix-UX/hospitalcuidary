# Referência visual e assets — Cuidary

Inventário prático dos arquivos visuais presentes em `public/assets/`, com orientação para escolher e aplicar os assets sem descaracterizar a marca. O nome de um arquivo ajuda a identificá-lo, mas **não substitui a conferência visual** antes de alterar uma tela.

## Regras rápidas

- Caminho público dos assets: `/assets/nome-do-arquivo.ext` (origem no projeto: `public/assets/`).
- Reutilize o arquivo oficial em vez de redesenhar um logo/ícone ou usar uma captura de tela como substituto.
- Não distorça imagens. Preserve a proporção; em recortes, escolha `object-position` conscientemente e confira desktop e mobile.
- Não troque uma imagem de pessoa, pet, equipe ou ambiente sem conferir a tela e o asset de origem. Evite duplicar ou atribuir identidade errada.
- Logo clara é usada sobre fundos escuros; logo escura sobre fundos claros. Não aplique filtros para alterar as versões oficiais.
- Não incluir assets só porque existem: confira se fazem parte do layout aprovado e se estão realmente referenciados.
- Imagens em carrossel e conteúdo animado precisam continuar utilizáveis com toque, teclado e `prefers-reduced-motion`.

## Identidade e marca

| Arquivo | Papel / orientação |
|---|---|
| `logo.svg` | Logo clara para fundos escuros; usada pelo componente `Logo` na variante clara. |
| `logo-dark.svg` | Logo escura para fundos claros; usada em páginas/seções de fundo claro. |
| `brand-heart.svg` | Coração degradê da marca; ícone decorativo/identificador, não substituir por emoji. |
| `mark.png` | Marca gráfica usada na composição do banner de consultório felino (`CareBanner`). |
| `petclub-logo.svg` | Identificação do Pet Club nas páginas de planos/coberturas. |

## Home e conteúdo institucional

### Hero e destaques

| Arquivo | Uso conhecido |
|---|---|
| `hero.png` | Fundo fotográfico do hero principal da home (`.hero` em `src/styles.css`). Preservar enquadramento desktop/mobile e camada de contraste do texto. |
| `care-banner-cat.png` | Fundo do banner do consultório exclusivo para gatos (`.care-banner`). |
| `care-banner.png` | Asset legado/alternativo de banner. Confirmar referência atual antes de usar ou substituir. |

### Estrutura do hospital

Estes arquivos formam a galeria `gallery` em `src/App.jsx`, nesta ordem atual. Manter legenda e imagem correspondentes:

1. `estrutura-consultorio-01.png` — Consultório 01
2. `estrutura-consultorio-02.png` — Consultório 02
3. `estrutura-recepcao.png` — Recepção
4. `estrutura-recepcao-02.png` — Recepção 02
5. `estrutura-sala-banho.png` — Sala de banho
6. `estrutura-corredor.png` — Corredor
7. `estrutura-internacao-01.png` — Internação 01
8. `estrutura-isolamento.png` — Isolamento
9. `estrutura-bloco-cirurgico.png` — Bloco cirúrgico

### Serviços

Os quatro ícones são associados aos respectivos cards no array `services` em `src/App.jsx`:

| Arquivo | Card atual |
|---|---|
| `service-stethoscope.png` | Hospital 24 Horas |
| `service-lightning.png` | Exames & Raio X |
| `service-care.png` | Cirurgia e Internação |
| `service-cloud.png` | Banho & Tosa |

### Pessoas, equipe e depoimentos

| Arquivos | Papel |
|---|---|
| `staff-magna.png`, `staff-lucas.png`, `staff-isadora.png` | Retratos dos cards de equipe. O mapeamento de pessoa, nome, função e rota fica em `src/App.jsx`. |
| `testimonial-01.png` a `testimonial-05.png` | Cards de depoimentos; manter associação com nome e descrição no array `testimonials` de `src/App.jsx`. |

Não inferir a identidade de alguém apenas pelo número do arquivo. Ao substituir fotos, confirme o retrato e o cadastro correspondente.

## Pet Club e seleção de espécie/porte

| Arquivo | Papel |
|---|---|
| `pet-pill-dog.png` | Recorte ilustrado de cão usado em chamadas inline. |
| `pet-pill-cat.png` | Recorte ilustrado de gato usado em chamadas inline. |
| `pet-pill-two-dogs.png` | Recorte de cães usado na comunicação de planos/benefícios. |
| `pet-size-small.png` | Ilustração de porte pequeno na escolha de porte; mapeamento em `premiumSizeOptions` (`src/coverageData.js`). |
| `pet-size-medium.png` | Ilustração de porte médio. |
| `pet-size-large.png` | Ilustração de porte grande. |
| `pet-size-cat.png` | Ilustração do plano para gatos. |

As ilustrações acompanham a opção de porte; não substituir por fotos aleatórias, não recortar partes importantes e não distorcer. Preços e rótulos são dados dinâmicos do código, não parte da imagem.

## Inauguração e materiais auxiliares

| Arquivo | Papel |
|---|---|
| `headline-save-the-date.svg` | Arte vetorial “Save the Date” usada na landing page de inauguração. |
| `inauguration-pomeranian-figma.png` | Recorte do pet integrado à arte de inauguração. Preservar o recorte/transparência e o posicionamento cuidadosamente ajustado no CSS. |
| `qr-inauguracao.png` | QR code para a página de inauguração. Validar a URL de destino antes de gerar uma nova versão. |

## Pagamentos e arquivo sem função visual identificada

| Arquivo | Papel |
|---|---|
| `payments-row-1.svg`, `payments-row-2.svg` | Faixas de meios de pagamento no rodapé (`Footer`). Usar juntos e manter proporção. |
| `gallery-01.png` a `gallery-08.png` | Imagens de galeria legadas/auxiliares; conferir uso antes de inserir. |
| `gallery-09.png` | Usada como background em um bloco de conteúdo no CSS. Verificar o seletor que a consome antes de alterar. |

## Como adicionar ou substituir um asset

1. Coloque o arquivo aprovado em `public/assets/` com nome descritivo, minúsculo e estável (ex.: `estrutura-consultorio-03.png`).
2. Verifique se o formato e o recorte são adequados ao uso; use SVG para logos/ícones vetoriais e raster para fotografia/ilustração.
3. Atualize o mapeamento no componente/dado correto, não apenas o CSS se houver legenda, nome ou acessibilidade associados.
4. Para logos, escolha a variante de contraste correta. Para fotos, valide recorte, rosto/pet, altura do card e `object-position` nos breakpoints.
5. Confira o arquivo em fundo real, mobile e desktop. Teste carregamento, texto alternativo e ausência de deformação.
6. Remova arquivos antigos somente após confirmar que não são referenciados por nenhuma página ou estilo. Evite apagar assets “aparentemente não usados” sem busca completa.

## Onde confirmar o uso no código

- `src/App.jsx`: `ASSET`, `gallery`, `services`, `team`, `testimonials`, `Logo`, páginas e seletores de porte.
- `src/coverageData.js`: imagens vinculadas às opções de porte e dados de cobertura.
- `src/styles.css`: backgrounds da home/banners e regras de enquadramento/responsividade.
- Busca de referência: `rg -n "nome-do-arquivo" src public`.

Este inventário corresponde aos arquivos presentes no momento em que foi criado. Depois de adicionar, remover ou trocar assets, atualize também este guia.
