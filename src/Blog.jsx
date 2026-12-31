import { useState } from "react";
import { FaArrowRight, FaSearch, FaWhatsapp, FaArrowDown } from "react-icons/fa";
import { blogPosts } from "./blogData";
import { editorial, editorialDocuments } from "./blogEditorial";

const normalize = (value) => value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLowerCase();
const categories = [...new Set(blogPosts.map((post) => post.category))];
const getPost = (slug) => blogPosts.find((post) => post.slug === slug);
const readingMinutes = (post) => Math.max(1, Math.ceil([post.intro, ...(editorial[post.slug] || []).map((section) => section.join(" "))].join(" ").split(/\s+/).length / 180));
const formatDate = (value) => new Intl.DateTimeFormat("pt-BR", { day: "numeric", month: "long", year: "numeric", timeZone: "UTC" }).format(new Date(value + "T12:00:00Z"));

// Altura do recorte na capa larga do artigo, para não cortar orelhas nem potes de água.
const coverFocus = { "cistite-idiopatica-felina": "0%", "displasia-coxofemoral": "0%", "doenca-renal-em-gatos": "60%", "giardiase-em-caes": "60%" };

export function BlogCover({ post, large = false }) {
  return <div className={`blog-cover${large ? " blog-cover--large" : ""}`}>
    <img src={`/assets/blog/${post.slug}.jpg?v=20261231`} alt="" style={{ "--cover-focus": coverFocus[post.slug] }} loading={large ? "eager" : "lazy"} decoding="async" width="1200" height="800" />
  </div>;
}

function BlogCard({ post }) {
  return <article className="blog-card">
    <a href={`/blog/${post.slug}`} className="blog-card-link">
      <BlogCover post={post} />
      <div className="blog-card-body">
        <div className="blog-tags"><span>{post.category}</span><span>{post.species}</span></div>
        <h3>{post.title}</h3>
        <p>{post.intro}</p>
        <div className="blog-card-bottom"><span>{readingMinutes(post)} min de leitura</span><span className="blog-read">Ler artigo <FaArrowRight aria-hidden="true" /></span></div>
      </div>
    </a>
  </article>;
}

function Spotlight({ post, primary = false, label }) {
  return <a className={`blog-spotlight${primary ? " blog-spotlight--primary" : ""}`} href={`/blog/${post.slug}`}>
    <BlogCover post={post} large={primary} />
    <div className="blog-spotlight-copy">
      <span className="blog-kicker">{label}</span>
      <h2>{post.title}</h2>
      {primary && <p>Entenda os sinais, conheça os cuidados e saiba quando procurar atendimento.</p>}
      <span className="blog-spotlight-bottom">{readingMinutes(post)} min de leitura <FaArrowRight aria-hidden="true" /></span>
    </div>
  </a>;
}

export function BlogIndex() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("Todos");
  const [species, setSpecies] = useState("Todos");
  const eligible = blogPosts.filter((post) => species === "Todos" || post.species.toLowerCase().includes(species.toLowerCase()));
  const filtered = eligible.filter((post) => {
    const aliases = post.species === "Gatos" ? "gato felino gatinho" : post.species === "Cães" ? "cachorro cao canino filhote" : "gato felino cachorro cao canino";
    const haystack = normalize(`${post.title} ${post.category} ${post.species} ${post.signs} ${post.intro} ${post.prevention} ${aliases}`);
    return (category === "Todos" || post.category === category) && normalize(query.trim()).split(/\s+/).every((term) => haystack.includes(term));
  });
  const reset = () => { setQuery(""); setCategory("Todos"); setSpecies("Todos"); };
  const hasFilters = query.trim() || category !== "Todos" || species !== "Todos";
  return <main className="blog-page">
    <section className="blog-opening">
      <div className="container">
        <div className="blog-opening-top">
          <div>
            <p className="blog-kicker"><img src="/assets/brand-heart.svg" alt="" /> Revista Cuidary</p>
            <h1>Informação também<br />é <span className="blog-title-end">cuidado.<img src="/assets/pet-pill-cat.png" alt="" /></span></h1>
          </div>
          <div className="blog-opening-note">
            <p>Para entender os sinais, conhecer os cuidados e acompanhar cada fase da vida do seu pet.</p>
            <a className="blog-text-link" href="#artigos">Encontre o que você precisa <FaArrowDown aria-hidden="true" /></a>
          </div>
        </div>
        <div className="blog-highlights">
          <Spotlight primary post={getPost("parvovirose-canina")} label="Para entender os primeiros sinais" />
          <div className="blog-highlight-stack">
            <Spotlight post={getPost("doenca-renal-em-gatos")} label="Um olhar para os gatos" />
            <Spotlight post={getPost("dermatite-canina")} label="Cuidados com a pele" />
          </div>
        </div>
      </div>
    </section>
    <section className="blog-discover" id="artigos" aria-labelledby="blog-library-title">
      <div className="container">
        <div className="blog-library-heading">
          <div><p className="blog-kicker">Conhecer para cuidar melhor</p><h2 id="blog-library-title">O próximo cuidado<br />começa aqui.</h2></div>
          <form className="blog-search" role="search" onSubmit={(event) => { event.preventDefault(); window.document.getElementById("blog-results")?.focus(); }}>
            <FaSearch aria-hidden="true" /><input aria-label="Buscar artigos por doença, sintoma ou cuidado" type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Busque por doença, sintoma ou cuidado" />
            <button type="submit" aria-label="Ir aos resultados"><FaArrowRight aria-hidden="true" /></button>
          </form>
        </div>
        <div className="blog-species" aria-label="Filtrar por animal">
          {["Todos", "Cães", "Gatos"].map((item) => <button type="button" key={item} aria-pressed={species === item} onClick={() => { setSpecies(item); setCategory("Todos"); }}>{item === "Todos" ? "Todos os pets" : item}</button>)}
        </div>
        <div className="blog-catalog">
          <aside className="blog-categories">
            <h3>Explore por assunto</h3>
            <nav aria-label="Categorias dos artigos">{["Todos", ...categories].map((item) => {
              const count = eligible.filter((post) => item === "Todos" || post.category === item).length;
              return <button key={item} type="button" aria-pressed={category === item} disabled={!count} onClick={() => setCategory(item)}><span>{item === "Todos" ? "Todos os assuntos" : item}</span><span>{count}</span></button>;
            })}</nav>
            <label className="blog-category-select">Assunto<select value={category} onChange={(event) => setCategory(event.target.value)}>{["Todos", ...categories].map((item) => <option key={item}>{item}</option>)}</select></label>
            <div className="blog-note"><img src="/assets/brand-heart.svg" alt="" /><p>Informação acolhe.<br />A consulta individualiza o cuidado.</p></div>
          </aside>
          <div className="blog-results">
            <div className="blog-result-bar"><p id="blog-results" tabIndex="-1" aria-live="polite">{filtered.length} {filtered.length === 1 ? "artigo para explorar" : "artigos para explorar"}</p>{hasFilters && <button type="button" onClick={reset}>Limpar filtros</button>}</div>
            {filtered.length ? <div className="blog-grid">{filtered.map((post) => <BlogCard key={post.slug} post={post} />)}</div> : <div className="blog-empty"><h3>Vamos tentar outro caminho?</h3><p>Não encontramos artigos com esses filtros. Busque um sintoma ou escolha outro assunto.</p><button type="button" onClick={reset}>Ver todos os artigos</button></div>}
          </div>
        </div>
      </div>
    </section>
    <section className="container blog-hospital">
      <img src="/assets/estrutura-consultorio-01.png" alt="Consultório da Cuidary" loading="lazy" />
      <div><p className="blog-kicker">Cuidary · Entre Rios de Minas</p><h2>Da informação<br />ao cuidado de perto.</h2><p>Cada pet tem uma história. Uma consulta ajuda a interpretar os sinais e construir um plano de cuidado para ele.</p><a className="button" href="/consulta-veterinaria-entre-rios-de-minas">Conhecer o atendimento <FaArrowRight aria-hidden="true" /></a></div>
    </section>
  </main>;
}

export function BlogArticle({ post, whatsappUrl }) {
  const sections = editorial[post.slug] || [];
  const articleDocument = editorialDocuments[post.slug];
  const related = blogPosts.filter((item) => item.slug !== post.slug).sort((a, b) => Number(b.category === post.category) - Number(a.category === post.category)).slice(0, 3);
  const contents = sections.map(([heading], index) => <a href={`#conteudo-${index + 1}`} key={heading}>{heading}</a>);
  return <main className="blog-page">
    <article className="container blog-article">
      <nav className="seo-breadcrumb" aria-label="Trilha de navegação"><a href="/">Início</a><span>›</span><a href="/blog">Revista Cuidary</a><span>›</span><span>{post.title}</span></nav>
      <header className="blog-article-heading">
        <div className="blog-tags"><span>{post.category}</span><span>{post.species}</span></div>
        <h1>{post.title}: sinais e cuidados</h1>
        <p className="blog-byline">Por {post.author} <span>·</span> {readingMinutes(post)} min de leitura <span>·</span> Atualizado em <time dateTime={articleDocument?.updated || post.published}>{formatDate(articleDocument?.updated || post.published)}</time></p>
      </header>
      <figure className="blog-article-image"><BlogCover post={post} large /><figcaption>Imagem ilustrativa gerada por IA.</figcaption></figure>
      <div className="blog-reading-layout">
        <aside className="blog-reading-sidebar">
          <nav className="blog-toc blog-toc--desktop" aria-label="Neste artigo"><strong>Neste artigo</strong>{contents}</nav>
          <a className="blog-sidebar-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /><span>Fale com a Cuidary</span><FaArrowRight aria-hidden="true" /></a>
        </aside>
        <div className="blog-article-content">
          <p className="blog-intro">{post.intro}</p>
          <aside className="blog-takeaway"><p className="blog-kicker">O que merece atenção</p><p>{post.signs}</p><small>Os sinais não confirmam um diagnóstico. A avaliação veterinária identifica a causa.</small></aside>
          <details className="blog-toc-mobile"><summary>Navegue pelo artigo</summary><nav className="blog-toc" aria-label="Índice do artigo">{contents}</nav></details>
          {sections.map(([heading, body], index) => <section id={`conteudo-${index + 1}`} key={heading}><h2>{heading}</h2>{body.split(/\n\n+/).map((paragraph, p) => <p key={p}>{paragraph}</p>)}</section>)}
          <aside className="blog-care-cta"><img src="/assets/brand-heart.svg" alt="" /><p className="blog-kicker">Seu pet é único. O cuidado também.</p><h2>Vamos olhar para ele de perto?</h2><p>Converse com a equipe sobre uma avaliação. Em caso de falta de ar, convulsão ou incapacidade de urinar, procure atendimento imediatamente, sem esperar resposta no WhatsApp.</p><a className="button whatsapp" href={whatsappUrl} target="_blank" rel="noreferrer"><FaWhatsapp aria-hidden="true" /> Conversar com a Cuidary</a></aside>
          <div className="blog-author"><span aria-hidden="true">EC</span><div><strong>{post.author}</strong><p>Redação Cuidary · Conteúdo educativo sobre saúde pet.</p></div></div>
          <section className="blog-sources"><h2>Referências e responsabilidade editorial</h2><p>Este conteúdo é educativo e não substitui consulta, diagnóstico ou tratamento individualizado. Não use medicamentos por conta própria.</p><ul>{(articleDocument?.references || []).map((source) => <li key={source.url}><a href={source.url} target="_blank" rel="noreferrer">{source.title} ↗</a></li>)}</ul></section>
          <a className="blog-text-link" href="/blog">← Voltar à Revista Cuidary</a>
        </div>
      </div>
    </article>
    <section className="container blog-related"><p className="blog-kicker">O cuidado continua</p><h2>Para aprofundar a leitura</h2><div className="blog-grid">{related.map((item) => <BlogCard key={item.slug} post={item} />)}</div></section>
  </main>;
}
