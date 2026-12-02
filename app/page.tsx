import { ContactForm, StackExplorer, TelemetryDashboard } from "./components";

type IconName = "cloud" | "events" | "api" | "layers" | "code" | "database" | "delivery" | "quality" | "mail" | "phone" | "linkedin" | "school";

const iconPaths: Record<IconName, string> = {
  cloud: "M7.5 18a4.5 4.5 0 0 1-.6-8.96A6 6 0 0 1 18.6 8.4 4.8 4.8 0 1 1 18 18H7.5Z",
  events: "M4 7h5l2 3h9M4 17h5l2-3h9M17 7l3 3-3 3M17 11l3 3-3 3",
  api: "M8 5 3 12l5 7M16 5l5 7-5 7M14 4l-4 16",
  layers: "m12 3 9 5-9 5-9-5 9-5ZM3 12l9 5 9-5M3 16l9 5 9-5",
  code: "m8 8-4 4 4 4m8-8 4 4-4 4m-3-10-2 12",
  database: "M4 6c0-1.7 3.6-3 8-3s8 1.3 8 3-3.6 3-8 3-8-1.3-8-3Zm0 0v12c0 1.7 3.6 3 8 3s8-1.3 8-3V6M4 12c0 1.7 3.6 3 8 3s8-1.3 8-3",
  delivery: "M4 7h10v11H4zM14 11h4l3 3v4h-7M8 18a2 2 0 1 0 4 0m5 0a2 2 0 1 0 4 0",
  quality: "m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9L12 3Z",
  mail: "M4 6h16v12H4zM4 7l8 6 8-6",
  phone: "M7 3h10v18H7zM10 6h4m-3 12h2",
  linkedin: "M5 8v11m0-15h.01M10 19v-7a4 4 0 0 1 8 0v7m-8-7v7",
  school: "M3 9 12 4l9 5-9 5-9-5Zm3 3v5c3 3 9 3 12 0v-5m3-3v7",
};

function Icon({ name, className = "" }: { name: IconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      className={className}
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.7"
      strokeLinecap="round"
      strokeLinejoin="round"
    >
      <path d={iconPaths[name]} />
    </svg>
  );
}

const focusAreas = [
  {
    icon: "cloud" as const,
    label: "PLATAFORMAS",
    title: "Cloud & infraestrutura",
    body: "Ambientes automatizados, observáveis e preparados para acompanhar a evolução dos produtos.",
    tags: ["Cloud", "Containers", "GitOps"],
  },
  {
    icon: "events" as const,
    label: "EVENTOS",
    title: "Mensageria & dados",
    body: "Fluxos assíncronos e integrações que ajudam serviços distribuídos a trabalhar em conjunto.",
    tags: ["Kafka", "RabbitMQ", "CDC"],
  },
  {
    icon: "api" as const,
    label: "INTERFACES",
    title: "APIs & microsserviços",
    body: "Interfaces claras, serviços coesos e atenção a desempenho, resiliência e manutenção.",
    tags: ["REST", "Gateway", "Backend"],
  },
  {
    icon: "layers" as const,
    label: "ARQUITETURA",
    title: "Sistemas sustentáveis",
    body: "Decisões de arquitetura que mantêm domínio, infraestrutura e operação em equilíbrio.",
    tags: ["Hexagonal", "CQRS", "Qualidade"],
  },
];

const principles = [
  {
    icon: "layers" as const,
    title: "Mentalidade ágil",
    body: "Ritmo sustentável de entrega, refinamento contínuo e adaptação a partir do que o produto precisa.",
  },
  {
    icon: "quality" as const,
    title: "Resolução de problemas",
    body: "Investigar causas, observar sinais técnicos e transformar desafios em próximos passos claros.",
  },
  {
    icon: "events" as const,
    title: "Adaptabilidade",
    body: "Ajustar a abordagem a diferentes domínios, equipes e restrições sem perder de vista a qualidade.",
  },
  {
    icon: "code" as const,
    title: "Colaboração",
    body: "Construir junto a produto, design, dados e infraestrutura com alinhamento claro entre as áreas.",
  },
  {
    icon: "cloud" as const,
    title: "Gestão de crises",
    body: "Priorizar estabilidade, comunicar riscos com clareza e organizar a resposta a problemas críticos.",
  },
  {
    icon: "api" as const,
    title: "Comunicação técnica",
    body: "Explicar decisões, trade-offs e impactos operacionais para facilitar escolhas bem informadas.",
  },
];

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description?: string;
}) {
  return (
    <div className="sectionHeading">
      <p className="eyebrow"><span className="promptMark">&gt;</span> {eyebrow}</p>
      <div className="sectionHeadingRow">
        <h2>{title}</h2>
        {description ? <p className="sectionDescription">{description}</p> : null}
      </div>
    </div>
  );
}

export default function Home() {
  return (
    <>
      <header className="siteHeader">
        <div className="headerInner">
          <a className="wordmark" href="#sobre" aria-label="Lucas Verri, início">
            <span className="wordmarkPrompt">lucas_verri</span><span className="wordmarkSuffix">:~$</span>
            <span className="cursor" aria-hidden="true" />
          </a>

          <p className="headerContext"><span className="statusDot" /> PORTFÓLIO / ENGENHARIA DE SOFTWARE</p>

          <nav className="desktopNav" aria-label="Navegação principal">
            <a href="#sobre">Sobre</a>
            <a href="#stack">Stack & Arquitetura</a>
            <a href="#experiencia">Experiência</a>
            <a href="#arquitetura">Projetos & Impacto</a>
            <a href="#contato">Contato</a>
          </nav>

          <details className="mobileMenu">
            <summary aria-label="Abrir menu de navegação"><span /> <span /> <span /></summary>
            <nav aria-label="Navegação mobile">
              <a href="#sobre">Sobre</a>
              <a href="#stack">Stack & Arquitetura</a>
              <a href="#experiencia">Experiência</a>
              <a href="#arquitetura">Projetos & Impacto</a>
              <a href="#formacao">Formação</a>
              <a href="#contato">Contato</a>
            </nav>
          </details>

          <a className="headerCta" href="#contato"><span>$</span> contato</a>
        </div>
      </header>

      <main>
        <section className="hero sectionWrap" id="sobre">
          <div className="heroCopy">
            <p className="terminalIntro"><span>lucas@systems:~$</span> whoami <span className="introDivider">//</span> Software Engineer</p>
            <p className="eyebrow heroEyebrow">BACKEND <span>•</span> SISTEMAS DISTRIBUÍDOS <span>•</span> CLOUD</p>
            <h1>Arquitetando sistemas <span>distribuídos</span> resilientes e APIs de alta performance.</h1>
            <p className="heroLead">
              Engenheiro de software na LuizaLabs, com foco em backend, mensageria e infraestrutura cloud-native.
              Construindo soluções para logística e sistemas distribuídos com clareza e atenção aos detalhes.
            </p>

            <div className="heroTags" aria-label="Áreas de atuação">
              <span><i /> LuizaLabs · logística</span>
              <span><i /> GCP & AWS · Kafka</span>
              <span><i /> Hexagonal · CQRS</span>
            </div>

            <div className="heroActions">
              <a className="button buttonPrimary" href="#experiencia"><Icon name="delivery" /> Explorar experiência</a>
              <a className="button buttonSecondary" href="#stack"><Icon name="layers" /> Stack & arquitetura</a>
            </div>

            <div className="heroContactLine">
              <span className="microLabel">CANAIS DIRETOS</span>
              <a href="https://www.linkedin.com/in/lucasverri/" target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>
              <a href="mailto:lucasf.verri@gmail.com"><Icon name="mail" /> Email</a>
              <a href="https://wa.me/5531993434242" target="_blank" rel="noreferrer"><Icon name="phone" /> WhatsApp</a>
            </div>
          </div>

          <TelemetryDashboard />
        </section>

        <section className="focusSection sectionBand" id="arquitetura">
          <div className="sectionWrap">
            <SectionHeading
              eyebrow="ARQUITETURA & IMPACTO"
              title="Sistemas pensados para evoluir"
              description="Frentes de engenharia que orientam o trabalho com plataformas distribuídas, APIs e produtos digitais."
            />
            <div className="focusGrid">
              {focusAreas.map((area) => (
                <article className="focusCard" key={area.label}>
                  <div className="cardTopline"><span className="iconTile"><Icon name={area.icon} /></span><span className="cardCode">{area.label}</span></div>
                  <h3>{area.title}</h3>
                  <p>{area.body}</p>
                  <div className="tagRow">{area.tags.map((tag) => <span key={tag}>{tag}</span>)}</div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <section className="stackSection sectionWrap" id="stack">
          <SectionHeading
            eyebrow="FERRAMENTAS & PRÁTICAS"
            title="Stack tecnológico & componentes"
            description="Linguagens, frameworks, plataforma, dados e práticas técnicas presentes no material de referência."
          />
          <StackExplorer />
            // <p className="contentNote"><span>*</span> A lista expandida veio do material de referência e será revisada antes da publicação.</p>
        </section>

        <section className="experienceSection sectionBand" id="experiencia">
          <div className="sectionWrap">
            <SectionHeading
              eyebrow="TRAJETÓRIA PROFISSIONAL"
              title="Experiência & entregas"
              description="Contextos e tecnologias descritos no material enviado, organizados para leitura rápida."
            />

            <div className="timeline">
              <article className="experienceCard experienceCurrent">
                <div className="experienceRail"><span /></div>
                <div className="experienceBody">
                  <div className="experienceMeta"><span className="currentBadge">ATUAL</span><time dateTime="2025-06">Junho 2025 — presente</time></div>
                  <h3>Software Engineer <span>@ LuizaLabs (Magazine Luiza)</span></h3>
                  <p className="experienceSubtitle">Plataforma de APIs abertas para logística & microsserviços</p>
                  <p className="experienceDescription">Atuação em backend na evolução de serviços do domínio logístico, com atenção a resiliência operacional, integração entre sistemas e processamento de pedidos.</p>
                  <ul className="experienceHighlights">
                    <li><strong>Serviços:</strong> desenvolvimento e evolução de aplicações em Java, Python e TypeScript.</li>
                    <li><strong>Integração:</strong> uso de mensageria e processamento assíncrono com Kafka, RabbitMQ e CDC.</li>
                    <li><strong>Plataforma:</strong> práticas de cloud, containers, observabilidade e automação de entrega.</li>
                  </ul>
                  <div className="experienceTags"><span>Java</span><span>Python</span><span>TypeScript</span><span>Kafka</span><span>Cloud</span><span>Observabilidade</span></div>
                </div>
              </article>

              <article className="experienceCard">
                <div className="experienceRail experienceRailCyan"><span /></div>
                <div className="experienceBody">
                <div className="experienceMeta"><span className="pastBadge">EXPERIÊNCIA ANTERIOR</span><time dateTime="2023-11">Novembro 2023 — Junho 2025</time></div>
                  <h3>Software Developer <span>@ NEXUS+ by Safeduc</span></h3>
                  <p className="experienceSubtitle">Modernização de sistemas de certificação e emissão digital</p>
                  <p className="experienceDescription">Trabalho na transição de sistemas legados para aplicações web, com foco em integridade dos dados, automação de processos e evolução sustentável da plataforma.</p>
                  <ul className="experienceHighlights">
                    <li><strong>Modernização:</strong> migração de sistemas desktop para aplicações web desacopladas.</li>
                    <li><strong>Automação:</strong> fluxos digitais de emissão, assinatura e validação de certificados.</li>
                    <li><strong>Dados:</strong> modelagem relacional e otimização de consultas em PostgreSQL.</li>
                  </ul>
                  <div className="experienceTags"><span>Python</span><span>Flask</span><span>Next.js</span><span>PostgreSQL</span><span>Docker</span></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="principlesSection sectionWrap">
          <SectionHeading
            eyebrow="ENGENHARIA ALÉM DO CÓDIGO"
            title="Como trabalho"
            description="Práticas humanas e técnicas que ajudam a sustentar boas entregas em equipe."
          />
          <div className="principlesGrid">
            {principles.map((item) => (
              <article className="principleCard" key={item.title}>
                <Icon name={item.icon} />
                <h3>{item.title}</h3>
                <p>{item.body}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="educationSection sectionBand" id="formacao">
          <div className="sectionWrap">
            <p className="eyebrow"><span className="promptMark">&gt;</span> FORMAÇÃO</p>
            <article className="educationCard">
              <span className="educationIcon"><Icon name="school" /></span>
              <div className="educationMain">
                <h2>Bacharelado em Análise e Desenvolvimento de Sistemas</h2>
                <p>PUC Minas <span>•</span> Pontifícia Universidade Católica de Minas Gerais</p>
                <small>Ênfase em engenharia de software, algoritmos, arquitetura de computadores e bancos de dados.</small>
              </div>
              <time dateTime="2022-01">Jan 2022 — Jul 2025</time>
            </article>
          </div>
        </section>

        <section className="contactSection sectionWrap" id="contato">
          <div className="contactTerminal">
            <div className="contactTopbar">
              <div className="windowDots" aria-hidden="true"><span /><span /><span /></div>
              <span className="visualAddress">terminal://lucasverri.connect</span>
              <span className="contactStatus"><i /> CONTACT FORM</span>
            </div>
            <div className="contactContent">
              <p className="contactCommand"><span>lucas@terminal:~$</span> ./initiate_contact --topic=engineering</p>
              <h2>Vamos conversar sobre sistemas, arquitetura e bons desafios técnicos.</h2>
              <p className="contactDescription">Aberto a conversas sobre engenharia de software, sistemas distribuídos, mensageria e cloud-native.</p>
              <div className="contactMethods">
                <a href="mailto:lucasf.verri@gmail.com" className="contactMethod"><Icon name="mail" /><span><small>EMAIL</small><strong>lucasf.verri@gmail.com</strong></span></a>
                <a href="https://wa.me/5531993434242" target="_blank" rel="noreferrer" className="contactMethod"><Icon name="phone" /><span><small>WHATSAPP</small><strong>+55 (31) 99343-4242</strong></span></a>
                <a href="https://www.linkedin.com/in/lucasverri/" target="_blank" rel="noreferrer" className="contactMethod"><Icon name="linkedin" /><span><small>LINKEDIN</small><strong>linkedin.com/in/lucasverri</strong></span></a>
              </div>
              <div className="contactFormHeading"><span><b>$</b> POST /api/contact</span><small>mensagem direta para o email de contato</small></div>
              <ContactForm />
            </div>
          </div>
        </section>
      </main>

      <footer className="siteFooter">
        <div className="footerInner">
          <div><p className="footerRuntime"><span>&gt;</span> sys.runtime.status: <strong>NEXT.JS</strong></p><p>© {new Date().getFullYear()} Lucas Verri. Engenharia de software, backend e cloud.</p></div>
          <div className="footerTech"><span>STACK</span><b>Java</b><b>Kafka</b><b>Cloud</b><b>PostgreSQL</b></div>
          <div className="footerLinks"><a href="https://www.linkedin.com/in/lucasverri/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:lucasf.verri@gmail.com">Email</a></div>
          <div className="footerBase"><span>render: server capable</span><span>mode: portfolio v2</span></div>
        </div>
      </footer>
    </>
  );
}
