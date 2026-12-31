import { SEO_BASE_URL } from "./seoData.js";

// Descrição única do hospital, igual em todas as páginas (SEO-001, SA-09).
export const hospitalSchema = {
  "@context": "https://schema.org",
  "@type": "VeterinaryCare",
  "@id": `${SEO_BASE_URL}/#hospital`,
  name: "Hospital Veterinário Cuidary",
  url: `${SEO_BASE_URL}/`,
  telephone: "+55 31 99911-6515",
  taxID: "58.545.751/0001-73",
  hasMap: "https://www.google.com/maps/place/Cuidary+-+Hospital+Veterin%C3%A1rio+24+horas/@-20.6744341,-44.0668394,1384m/data=!3m1!1e3!4m6!3m5!1s0xa16ddd87db6107:0xdc00b321d6ce76b0!8m2!3d-20.672873!4d-44.064612!16s%2Fg%2F11nvvbs1vf",
  sameAs: ["https://www.instagram.com/cuidary.oficial/"],
  address: {
    "@type": "PostalAddress",
    streetAddress: "R. Nossa Sra. das Brotas, 179",
    addressLocality: "Entre Rios de Minas",
    addressRegion: "MG",
    postalCode: "35490-000",
    addressCountry: "BR",
  },
  geo: { "@type": "GeoCoordinates", latitude: -20.672873, longitude: -44.064612 },
  openingHours: "Mo-Su 00:00-23:59",
};

const hospitalRef = { "@id": hospitalSchema["@id"] };
const breadcrumb = (...items) => ({
  "@context": "https://schema.org",
  "@type": "BreadcrumbList",
  itemListElement: [["Início", "/"], ...items].map(([name, path], index) => ({
    "@type": "ListItem", position: index + 1, name, item: `${SEO_BASE_URL}${path}`,
  })),
});

// Só serviços confirmados e visíveis na própria página.
const pageServices = {
  "urgencia-emergencia-veterinaria-entre-rios-de-minas": "Atendimento veterinário de urgência e emergência",
  "internacao-veterinaria-entre-rios-de-minas": "Internação veterinária",
  "cirurgia-veterinaria-entre-rios-de-minas": "Cirurgia veterinária de emergência",
  "raio-x-veterinario-entre-rios-de-minas": "Raio X veterinário com agendamento",
  "exames-veterinarios-entre-rios-de-minas": "Exames laboratoriais veterinários",
  "banho-e-tosa-entre-rios-de-minas": "Banho e tosa para cães e gatos, com agendamento",
};
// Preços do banho informados por Daniel em 31/12/2026 e visíveis na página.
const serviceOffers = {
  "banho-e-tosa-entre-rios-de-minas": [["Banho em cão de porte pequeno", "45.00"], ["Banho em cão de porte médio", "65.00"], ["Banho em cão de porte grande", "95.00"], ["Banho em gato", "65.00"]]
    .map(([name, price]) => ({ "@type": "Offer", name, price, priceCurrency: "BRL" })),
};
// Horário próprio do serviço, quando difere das 24 horas do hospital.
const serviceHours = {
  "banho-e-tosa-entre-rios-de-minas": [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "18:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "09:00", closes: "14:00" },
  ],
};
const pageService = ({ slug, description }) => pageServices[slug] ? [{
  "@context": "https://schema.org", "@type": "Service",
  name: pageServices[slug], description, url: `${SEO_BASE_URL}/${slug}`, provider: hospitalRef,
  ...(serviceOffers[slug] && { offers: serviceOffers[slug] }),
  ...(serviceHours[slug] && { hoursAvailable: serviceHours[slug] }),
}] : [];

export const landingSchema = (page) => [hospitalSchema, ...pageService(page), breadcrumb([page.h1, `/${page.slug}`])];
export const teamSchema = (page) => [
  hospitalSchema,
  {
    "@context": "https://schema.org", "@type": "Person",
    name: page.name, jobTitle: page.role,
    image: `${SEO_BASE_URL}/assets/${page.image}`,
    worksFor: hospitalRef,
  },
  breadcrumb(["Equipe", "/#equipe"], [page.name, `/${page.slug}`]),
];
export const planSchema = (slug, page) => [
  hospitalSchema,
  {
    "@context": "https://schema.org", "@type": "Service",
    name: page.name, url: `${SEO_BASE_URL}/planos/${slug}`,
    provider: hospitalRef,
    areaServed: { "@type": "City", name: "Entre Rios de Minas" },
  },
  breadcrumb(["Planos", "/#planos"], [page.name, `/planos/${slug}`]),
];
