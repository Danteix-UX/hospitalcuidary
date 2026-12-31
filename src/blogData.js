import { editorial, editorialDocuments } from "./blogEditorial.js";
import { clinicalReference } from "./blogReferences.js";

// Seleção editorial de temas presentes no Dicas Petlove; não é um ranking de audiência.
const investigations = {
  "cinomose-em-caes": "Na consulta, informe o histórico de vacinação e o contato recente com outros cães. A equipe avalia os sinais e pode solicitar testes para investigar a infecção.",
  "parvovirose-canina": "O exame clínico avalia hidratação e estado geral. O veterinário pode solicitar teste específico e exames de sangue para orientar o suporte necessário.",
  "giardiase-em-caes": "A eliminação do parasita nas fezes pode variar. O veterinário pode orientar a coleta de amostras e repetir exames quando necessário.",
  "doenca-do-carrapato": "O histórico de exposição e exames de sangue ajudam a investigar anemia e alterações nas células sanguíneas. Testes específicos dependem da suspeita clínica.",
  "leishmaniose-canina": "A investigação considera a região, a exposição ao vetor e os sinais apresentados. O veterinário interpreta os testes junto com a avaliação clínica.",
  "otite-em-caes": "Com um otoscópio, o veterinário observa o canal auditivo. A análise de material do ouvido pode ajudar a identificar o que está mantendo a inflamação.",
  "dermatite-canina": "A localização das lesões, a rotina de banho e o controle de pulgas ajudam a orientar a investigação. Em alguns casos, a equipe examina amostras da pele.",
  "sarna-em-caes-e-gatos": "O veterinário pode examinar amostras da pele e do pelo. Mesmo quando a primeira amostra não identifica ácaros, o histórico clínico continua importante.",
  "diabetes-em-caes-e-gatos": "O diagnóstico considera os sinais e exames de sangue e urina. A rotina alimentar e as mudanças de peso ajudam a planejar o acompanhamento.",
  "leptospirose-canina": "Exames de sangue, urina e testes específicos podem ser necessários. Informe se houve contato com enchentes, lama ou locais com roedores.",
  "doenca-periodontal-em-caes": "A avaliação da boca pode precisar de exames odontológicos sob anestesia para medir a extensão das lesões, inclusive abaixo da gengiva.",
  "displasia-coxofemoral": "A equipe observa a marcha e examina as articulações. Radiografias podem ajudar a avaliar o quadril e diferenciar outras causas de dor.",
  "catarata-em-caes": "O exame oftálmico avalia o cristalino e outras estruturas do olho. A causa da opacidade e a saúde geral influenciam as opções de cuidado.",
  "piometra-em-cadelas": "Informe a data do último cio, se souber. A avaliação pode incluir ultrassom e exames de sangue para verificar o estado geral.",
  "pancreatite-em-caes": "O veterinário combina histórico, exame físico e, quando indicados, exames de sangue e imagem. Nenhum sinal isolado confirma a doença.",
  "alergia-em-caes": "A equipe pode investigar parasitas e infecções antes de avaliar outras causas. Dietas de investigação, quando indicadas, precisam ser acompanhadas.",
  "vermes-em-caes-e-gatos": "O exame de fezes pode ajudar a identificar o parasita. Informe ao veterinário a idade, o ambiente e o histórico de vermifugação do pet.",
  "tumores-em-caes": "A coleta de células por agulha ou uma biópsia pode esclarecer a natureza do nódulo. O método depende da localização e do exame clínico.",
  "fiv-e-felv-em-gatos": "Os testes têm limites e podem exigir confirmação ou repetição conforme o momento da exposição. A equipe orienta a convivência e os retornos.",
  "pif-em-gatos": "Nenhum sinal isolado confirma PIF. O veterinário pode reunir exames de sangue, imagem e análise de líquidos, quando presentes.",
  "doenca-renal-em-gatos": "A avaliação pode incluir pressão arterial, exames de sangue e urina e acompanhamento do peso. Os resultados ajudam a definir as próximas etapas.",
  "cistite-idiopatica-felina": "A equipe precisa descartar cálculos e outras causas de sinais urinários. O histórico da caixa de areia e da rotina também pode ajudar.",
  "rinotraqueite-felina": "O veterinário avalia olhos, hidratação e respiração. Informe se há outros gatos em casa e quando os sinais começaram.",
  "esporotricose-felina": "A confirmação pode exigir coleta de material das lesões. Até receber orientação, evite contato com secreções e mantenha o gato separado de outros animais.",
  "gengivite-em-gatos": "O exame odontológico ajuda a distinguir inflamação da gengiva de outras lesões dolorosas. A equipe pode indicar exames complementares.",
};
const petlove = "https://www.petlove.com.br/dicas/";
const entries = [
  ["Cinomose em cães", "cinomose-em-caes", "Cães", "Infecciosas", "cinomose-o-que-e-sintomas-tratamento-e-cura", "A cinomose é uma infecção viral que pode afetar diferentes sistemas do organismo.", "Secreção nos olhos ou nariz, febre, falta de apetite e alterações neurológicas merecem atenção.", "A vacinação orientada pelo veterinário é uma medida importante de prevenção. Evite contato com cães doentes.", "Separe o animal de outros cães e procure avaliação rapidamente se houver suspeita."],
  ["Parvovirose canina", "parvovirose-canina", "Cães", "Infecciosas", "parvovirose-canina", "A parvovirose pode causar uma doença intestinal grave, especialmente em filhotes.", "Vômitos, diarreia, às vezes com sangue, e prostração são sinais de alerta.", "Mantenha as vacinas em dia e evite locais de circulação de cães até a orientação sobre o protocolo vacinal.", "Filhotes com vômitos ou diarreia precisam de atendimento rápido; avise a clínica antes de chegar."],
  ["Giardíase em cães", "giardiase-em-caes", "Cães", "Digestivas", "giardia-em-caes", "A giardíase é causada por um protozoário intestinal e pode ocorrer mesmo sem sinais visíveis.", "Fezes moles recorrentes, muco e desconforto abdominal podem aparecer, mas não confirmam a causa.", "Ofereça água limpa, recolha fezes e higienize os locais de convivência.", "O veterinário pode indicar exames de fezes e orientar o cuidado para evitar reinfecção."],
  ["Doença do carrapato", "doenca-do-carrapato", "Cães", "Parasitas", "doenca-do-carrapato", "O nome reúne infecções transmitidas por carrapatos, como a erliquiose e a babesiose.", "Cansaço, febre, gengivas pálidas e sangramentos podem ser sinais importantes.", "Use controle de carrapatos indicado pelo veterinário e observe o ambiente onde o cão circula.", "Procure atendimento se houver fraqueza ou sangramento; exames ajudam a diferenciar as infecções."],
  ["Leishmaniose canina", "leishmaniose-canina", "Cães", "Infecciosas", "leishmaniose-canina", "A leishmaniose é uma doença parasitária transmitida por insetos vetores em áreas de risco.", "Perda de peso, alterações de pele e crescimento das unhas podem ocorrer; alguns cães não apresentam sinais.", "Converse sobre repelentes veterinários e medidas ambientais adequadas à região.", "A suspeita exige avaliação e testes. Não é possível confirmar a doença apenas pela aparência."],
  ["Otite em cães", "otite-em-caes", "Cães", "Pele e ouvidos", "otite-canina", "A inflamação do ouvido pode estar associada a alergias, parasitas ou infecções.", "Sacudir a cabeça, coçar as orelhas, sentir dor ou apresentar odor são motivos para investigar.", "Observe as orelhas regularmente e evite introduzir objetos ou produtos sem orientação.", "O exame do ouvido ajuda a escolher o cuidado correto; não use gotas por conta própria."],
  ["Dermatite canina", "dermatite-canina", "Cães", "Pele e ouvidos", "dermatite-canina", "Dermatite é um termo para inflamação da pele, com várias causas possíveis.", "Coceira, vermelhidão, lambedura e falhas no pelo podem indicar inflamação.", "Controle de parasitas e acompanhamento de alergias ajudam a reduzir crises em alguns cães.", "Anote quando os sinais começaram e procure avaliação se persistirem ou surgirem feridas."],
  ["Sarna em cães e gatos", "sarna-em-caes-e-gatos", "Cães e gatos", "Pele e ouvidos", "sarna", "Diferentes ácaros podem causar sarna, e nem todos os tipos têm a mesma forma de transmissão.", "Coceira, crostas e perda de pelos são sinais possíveis, também presentes em outras doenças.", "Mantenha o acompanhamento antiparasitário e não compartilhe produtos entre espécies.", "A avaliação veterinária identifica o tipo de problema e orienta o manejo dos animais próximos."],
  ["Diabetes em cães e gatos", "diabetes-em-caes-e-gatos", "Cães e gatos", "Metabólicas", "diabetes-mellitus-em-pets", "O diabetes envolve alterações no controle da glicose e exige acompanhamento veterinário.", "Beber e urinar mais, emagrecer e mudar o apetite são sinais que merecem investigação.", "Acompanhe peso e alimentação e mantenha consultas preventivas regulares.", "Se o pet estiver muito abatido ou vomitando, procure atendimento sem esperar a próxima consulta."],
  ["Leptospirose em cães", "leptospirose-canina", "Cães", "Infecciosas", "leptospirose-canina", "A leptospirose é uma infecção bacteriana que pode afetar animais e pessoas.", "Febre, vômitos, fraqueza e alterações na urina podem ocorrer.", "Converse sobre vacinação, controle de roedores e evitar água parada possivelmente contaminada.", "Procure atendimento rapidamente e evite contato direto com urina até receber orientação."],
  ["Doença periodontal em cães", "doenca-periodontal-em-caes", "Cães", "Saúde bucal", "doenca-periodontal-em-caes", "A placa bacteriana pode inflamar a gengiva e comprometer os tecidos que sustentam os dentes.", "Mau hálito persistente, gengivas inflamadas e dificuldade para mastigar são sinais possíveis.", "A escovação com produto veterinário e avaliações bucais ajudam na prevenção.", "A avaliação odontológica define a extensão do problema e a necessidade de tratamento profissional."],
  ["Displasia coxofemoral em cães", "displasia-coxofemoral", "Cães", "Ortopedia", "displasia-coxofemoral-em-caes", "A displasia coxofemoral altera o desenvolvimento da articulação do quadril.", "Dificuldade para levantar, correr ou subir escadas pode indicar desconforto, mas há outras causas.", "Manter peso adequado e atividade orientada ajuda a proteger as articulações.", "O diagnóstico combina avaliação clínica e, quando indicado, exames de imagem."],
  ["Catarata em cães", "catarata-em-caes", "Cães", "Oftalmologia", "catarata-em-caes", "A catarata é uma opacidade do cristalino que pode prejudicar a visão.", "Olhos com aparência esbranquiçada ou dificuldade para se orientar merecem avaliação.", "Consultas regulares ajudam a identificar alterações oculares e doenças associadas.", "Olho vermelho ou dolorido requer avaliação rápida; nem toda opacidade é catarata."],
  ["Piometra em cadelas", "piometra-em-cadelas", "Cães", "Reprodutivas", "piometra", "A piometra é uma infecção uterina grave que pode ocorrer em cadelas não castradas.", "Apatia, aumento da sede, vômitos ou corrimento podem aparecer. A ausência de corrimento não exclui o problema.", "A castração preventiva pode evitar a doença; discuta o momento adequado com o veterinário.", "É uma suspeita de urgência. Leve a cadela ao hospital veterinário imediatamente."],
  ["Pancreatite em cães", "pancreatite-em-caes", "Cães", "Digestivas", "pancreatite-em-cachorro", "A pancreatite é a inflamação do pâncreas e pode variar de leve a grave.", "Vômitos, falta de apetite e dor abdominal podem ocorrer, mas não são exclusivos da doença.", "Evite oferecer alimentos muito gordurosos e siga um plano alimentar orientado.", "Vômitos repetidos ou dor abdominal precisam de avaliação veterinária."],
  ["Alergia em cães", "alergia-em-caes", "Cães", "Pele e ouvidos", "alergia-em-cachorro", "Alergias podem envolver fatores ambientais, alimentos ou picadas de pulgas.", "Coceira, irritação da pele e inflamações recorrentes nos ouvidos podem acompanhar alergias.", "Controle de pulgas e registro dos episódios ajudam na investigação; não mude a dieta sem orientação.", "O veterinário avalia outras causas antes de definir o plano de controle."],
  ["Vermes em cães e gatos", "vermes-em-caes-e-gatos", "Cães e gatos", "Parasitas", "infeccoes-causadas-por-vermes-em-caes-e-gatos", "Parasitas intestinais podem afetar cães e gatos de diferentes idades.", "Diarreia, perda de peso e barriga distendida podem ocorrer; muitos animais não têm sinais.", "Recolha fezes, evite água contaminada e combine um plano de controle com o veterinário.", "Exames e avaliação orientam a escolha do antiparasitário. Não medique sem orientação."],
  ["Nódulos e tumores em cães", "tumores-em-caes", "Cães", "Prevenção", "tumor-em-cachorro", "Um nódulo pode ter diferentes causas, benignas ou malignas; aparência não define o diagnóstico.", "Crescimento rápido, feridas ou mudanças em um nódulo são sinais importantes para relatar.", "Observe a pele durante a rotina e registre o tamanho de alterações encontradas.", "Marque uma avaliação para investigar o nódulo. A equipe pode recomendar coleta de células ou tecido."],
  ["FIV e FeLV em gatos", "fiv-e-felv-em-gatos", "Gatos", "Infecciosas", "fiv-e-felv-o-que-saber", "FIV e FeLV são infecções virais distintas que podem comprometer a saúde dos gatos.", "Perda de peso, infecções recorrentes e alterações na boca podem ocorrer, mas gatos infectados podem parecer saudáveis.", "Reduza o acesso livre à rua e converse sobre testes e vacinação contra FeLV quando indicada.", "Testes e acompanhamento orientam o manejo; um resultado deve ser interpretado pelo veterinário."],
  ["Peritonite infecciosa felina (PIF)", "pif-em-gatos", "Gatos", "Infecciosas", "gatos-com-pif-o-que-e-e-como-identificar-essa-doenca", "A PIF é uma doença associada a alterações do coronavírus felino no organismo do gato.", "Febre persistente, perda de peso, apatia e aumento do abdômen podem ocorrer.", "Cuidados com higiene e redução de estresse em ambientes com muitos gatos são úteis.", "Procure avaliação se houver suspeita. O diagnóstico exige investigação e pode envolver exames variados."],
  ["Doença renal em gatos", "doenca-renal-em-gatos", "Gatos", "Urinárias e renais", "insuficiencia-renal-em-gatos-como-identificar", "A doença renal pode reduzir a capacidade dos rins de manter o equilíbrio do organismo.", "Aumento da sede e da urina, emagrecimento e redução do apetite são sinais possíveis.", "Disponibilize água fresca e faça avaliações periódicas, especialmente em gatos idosos.", "Exames de sangue e urina ajudam a avaliar os rins e orientar o acompanhamento."],
  ["Cistite idiopática felina", "cistite-idiopatica-felina", "Gatos", "Urinárias e renais", "cuidados-basicos-com-gatos-que-costumam-ter-cistite-idiopatica-felina", "A cistite idiopática é uma causa de sinais urinários em gatos, após exclusão de outras causas.", "Idas frequentes à caixa, esforço, vocalização e sangue na urina exigem atenção.", "Caixas limpas, água disponível e ambiente previsível podem ajudar no manejo orientado.", "Se o gato faz força e não consegue urinar, é uma emergência: procure atendimento imediato."],
  ["Rinotraqueíte felina", "rinotraqueite-felina", "Gatos", "Infecciosas", "descubra-a-rinotraqueite-felina-e-saiba-identificar", "A rinotraqueíte está associada ao herpesvírus felino e pode afetar vias respiratórias e olhos.", "Espirros, secreção nasal e ocular e falta de apetite são sinais possíveis.", "A vacinação ajuda a reduzir a gravidade. Evite contato próximo com gatos doentes.", "Dificuldade respiratória ou recusa de alimento exige avaliação rápida."],
  ["Esporotricose felina", "esporotricose-felina", "Gatos", "Infecciosas", "esporotricose-felina", "A esporotricose é uma infecção causada por fungos que pode ser transmitida a pessoas.", "Feridas que não cicatrizam, nódulos e secreção podem levantar suspeita.", "Mantenha gatos dentro de casa e evite contato desprotegido com animais com lesões.", "Procure o veterinário e evite manipular feridas. Se houver exposição humana, busque orientação de saúde."],
  ["Gengivite em gatos", "gengivite-em-gatos", "Gatos", "Saúde bucal", "gengivite-em-gatos", "A gengivite é uma inflamação da gengiva e pode estar ligada a diferentes problemas bucais.", "Mau hálito, salivação e dificuldade para comer podem indicar dor na boca.", "Avaliações bucais regulares e higiene orientada ajudam a cuidar da saúde oral.", "Não force a abertura da boca dolorida. Procure avaliação para identificar a causa."],
];

export const blogPosts = entries.map(([title, slug, species, category, source, intro, signs, prevention, care]) => ({
  title, slug, species, category, source: petlove + source, intro, signs, prevention, care,
  investigation: investigations[slug],
  author: "Equipe Cuidary", published: "2026-12-16",
  description: `${title}: conheça sinais de atenção, prevenção e quando buscar atendimento veterinário na Cuidary.`,
}));

export function blogSchema(post, baseUrl) {
  const blogUrl = `${baseUrl}/blog`;
  if (!post) return {
    "@context": "https://schema.org", "@type": "Blog", name: "Revista Cuidary",
    url: blogUrl, publisher: { "@type": "Organization", name: "Cuidary", url: baseUrl },
    blogPost: blogPosts.map((item) => ({
      "@type": "BlogPosting", headline: item.title, url: `${blogUrl}/${item.slug}`,
    })),
  };
  const url = `${blogUrl}/${post.slug}`;
  return [
    {
      "@context": "https://schema.org", "@type": "BlogPosting",
      headline: `${post.title}: sinais e cuidados`, description: post.description,
      url, mainEntityOfPage: url, datePublished: post.published, inLanguage: "pt-BR",
      image: `${baseUrl}/assets/blog/${post.slug}.jpg?v=20261231`,
      author: { "@type": "Organization", name: post.author, url: baseUrl },
      publisher: { "@type": "Organization", name: "Cuidary", url: baseUrl },
      dateModified: editorialDocuments[post.slug]?.updated || post.published,
      articleSection: post.category, citation: (editorialDocuments[post.slug]?.references || []).map(source => source.url),
      articleBody: [post.intro, post.signs, ...(editorial[post.slug] || []).map(([heading, body]) => `${heading}. ${body}`)].join("\n\n"),
    },
    {
      "@context": "https://schema.org", "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Início", item: baseUrl },
        { "@type": "ListItem", position: 2, name: "Blog", item: blogUrl },
        { "@type": "ListItem", position: 3, name: post.title, item: url },
      ],
    },
  ];
}
