"use client";

import { useEffect, useState } from "react";
import { ContactForm, StackExplorer, TelemetryDashboard, type Language } from "./components";

const pageCopy = {
  "pt-BR": {
    pageTitle: "Lucas Verri | Engenharia de Software", metaDescription: "Portfólio de Lucas Verri: engenharia de software, backend, sistemas distribuídos e cloud.", homeLabel: "Lucas Verri, início", portfolio: "PORTFÓLIO / ENGENHARIA DE SOFTWARE", navLabel: "Navegação principal", mobileNavLabel: "Navegação mobile", openMenu: "Abrir menu de navegação", about: "Sobre", stack: "Stack & Arquitetura", experience: "Experiência", projects: "Projetos & Impacto", contact: "Contato", education: "Formação", contactCta: "contato", languageLabel: "Mudar idioma para inglês", languageButton: "EN",
    whoami: "Engenheiro de Software", heroEyebrow: "BACKEND • SISTEMAS DISTRIBUÍDOS • CLOUD", heroTitle: <>Arquitetando sistemas <span>distribuídos</span> resilientes e APIs de alta performance.</>, heroLead: "Engenheiro de software na LuizaLabs, com foco em backend, mensageria e infraestrutura cloud-native. Construindo soluções para logística e sistemas distribuídos com clareza e atenção aos detalhes.", heroAreas: "Áreas de atuação", heroTags: ["LuizaLabs · logística", "GCP & AWS · Kafka", "Hexagonal · CQRS"], exploreExperience: "Explorar experiência", stackArchitecture: "Stack & arquitetura", directChannels: "CANAIS DIRETOS",
    focusEyebrow: "ARQUITETURA & IMPACTO", focusTitle: "Sistemas pensados para evoluir", focusDescription: "Frentes de engenharia que orientam o trabalho com plataformas distribuídas, APIs e produtos digitais.",
    stackEyebrow: "FERRAMENTAS & PRÁTICAS", stackTitle: "Stack tecnológico & componentes", stackDescription: "Linguagens, frameworks, plataforma, dados e práticas técnicas presentes no material de referência.", stackNote: "A lista expandida veio do material de referência e será revisada antes da publicação.",
    experienceEyebrow: "TRAJETÓRIA PROFISSIONAL", experienceTitle: "Experiência & entregas", experienceDescription: "Contextos e tecnologias descritos no material enviado, organizados para leitura rápida.", current: "ATUAL", present: "presente", previous: "EXPERIÊNCIA ANTERIOR", currentRole: "Plataforma de APIs abertas para logística & microsserviços", currentDescription: "Atuação em backend na evolução de serviços do domínio logístico, com atenção a resiliência operacional, integração entre sistemas e processamento de pedidos.", currentHighlights: [<>desenvolvimento e evolução de aplicações em Java, Python e TypeScript.</>, <>uso de mensageria e processamento assíncrono com Kafka, RabbitMQ e CDC.</>, <>práticas de cloud, containers, observabilidade e automação de entrega.</>], highlightTitles: ["Serviços:", "Integração:", "Plataforma:"], previousRole: "Modernização de sistemas de certificação e emissão digital", previousDescription: "Trabalho na transição de sistemas legados para aplicações web, com foco em integridade dos dados, automação de processos e evolução sustentável da plataforma.", previousHighlights: ["migração de sistemas desktop para aplicações web desacopladas.", "fluxos digitais de emissão, assinatura e validação de certificados.", "modelagem relacional e otimização de consultas em PostgreSQL."], previousHighlightTitles: ["Modernização:", "Automação:", "Dados:"],
    principlesEyebrow: "ENGENHARIA ALÉM DO CÓDIGO", principlesTitle: "Como trabalho", principlesDescription: "Práticas humanas e técnicas que ajudam a sustentar boas entregas em equipe.",
    educationEyebrow: "FORMAÇÃO", degree: "Bacharelado em Análise e Desenvolvimento de Sistemas", educationFocus: "Ênfase em engenharia de software, algoritmos, arquitetura de computadores e bancos de dados.",
    contactStatus: "FORMULÁRIO DE CONTATO", contactCommand: "./initiate_contact --topic=engineering", contactTitle: "Vamos conversar sobre sistemas, arquitetura e bons desafios técnicos.", contactDescription: "Aberto a conversas sobre engenharia de software, sistemas distribuídos, mensageria e cloud-native.", email: "EMAIL", whatsapp: "WHATSAPP", linkedIn: "LINKEDIN", directMessage: "mensagem direta para o email de contato", footerRuntime: "sys.runtime.status:", footerDescription: "Engenharia de software, backend e cloud.", footerStack: "STACK", render: "renderização: compatível com servidor", mode: "modo: portfólio v2",
  },
  en: {
    pageTitle: "Lucas Verri | Software Engineering", metaDescription: "Lucas Verri's portfolio: software engineering, backend, distributed systems, and cloud.", homeLabel: "Lucas Verri, home", portfolio: "PORTFOLIO / SOFTWARE ENGINEERING", navLabel: "Main navigation", mobileNavLabel: "Mobile navigation", openMenu: "Open navigation menu", about: "About", stack: "Stack & Architecture", experience: "Experience", projects: "Projects & Impact", contact: "Contact", education: "Education", contactCta: "contact", languageLabel: "Switch language to Brazilian Portuguese", languageButton: "PT-BR",
    whoami: "Software Engineer", heroEyebrow: "BACKEND • DISTRIBUTED SYSTEMS • CLOUD", heroTitle: <>Building resilient <span>distributed</span> systems and high-performance APIs.</>, heroLead: "Software engineer at LuizaLabs, focused on backend, messaging, and cloud-native infrastructure. Building logistics and distributed systems solutions with clarity and attention to detail.", heroAreas: "Areas of focus", heroTags: ["LuizaLabs · logistics", "GCP & AWS · Kafka", "Hexagonal · CQRS"], exploreExperience: "Explore experience", stackArchitecture: "Stack & architecture", directChannels: "DIRECT CHANNELS",
    focusEyebrow: "ARCHITECTURE & IMPACT", focusTitle: "Systems designed to evolve", focusDescription: "Engineering areas that guide work on distributed platforms, APIs, and digital products.",
    stackEyebrow: "TOOLS & PRACTICES", stackTitle: "Technology stack & components", stackDescription: "Languages, frameworks, platform, data, and engineering practices featured in the reference material.", stackNote: "The expanded list comes from the reference material and will be reviewed before publication.",
    experienceEyebrow: "CAREER", experienceTitle: "Experience & delivery", experienceDescription: "Roles and technologies from the supplied material, organized for a quick read.", current: "CURRENT", present: "present", previous: "PREVIOUS EXPERIENCE", currentRole: "Open logistics APIs platform & microservices", currentDescription: "Backend engineering on logistics services, with a focus on operational resilience, system integration, and order processing.", currentHighlights: ["Building and evolving applications in Java, Python, and TypeScript.", "Messaging and asynchronous processing with Kafka, RabbitMQ, and CDC.", "Cloud, containers, observability, and delivery automation practices."], highlightTitles: ["Services:", "Integration:", "Platform:"], previousRole: "Modernizing certification and digital issuance systems", previousDescription: "Transitioning legacy systems to web applications, with a focus on data integrity, process automation, and sustainable platform evolution.", previousHighlights: ["Migrating desktop systems to decoupled web applications.", "Digital workflows for issuing, signing, and validating certificates.", "Relational data modeling and PostgreSQL query optimization."], previousHighlightTitles: ["Modernization:", "Automation:", "Data:"],
    principlesEyebrow: "ENGINEERING BEYOND CODE", principlesTitle: "How I work", principlesDescription: "Human and technical practices that support strong team delivery.",
    educationEyebrow: "EDUCATION", degree: "Bachelor's Degree in Systems Analysis and Development", educationFocus: "Focus on software engineering, algorithms, computer architecture, and databases.",
    contactStatus: "CONTACT FORM", contactCommand: "./initiate_contact --topic=engineering", contactTitle: "Let's talk about systems, architecture, and interesting technical challenges.", contactDescription: "Open to conversations about software engineering, distributed systems, messaging, and cloud-native technologies.", email: "EMAIL", whatsapp: "WHATSAPP", linkedIn: "LINKEDIN", directMessage: "send a message directly to my inbox", footerRuntime: "sys.runtime.status:", footerDescription: "Software engineering, backend, and cloud.", footerStack: "STACK", render: "rendering: server capable", mode: "mode: portfolio v2",
  },
} as const;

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

const focusAreas = {
  "pt-BR": [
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
  ],
  en: [
    { icon: "cloud" as const, label: "PLATFORMS", title: "Cloud & infrastructure", body: "Automated, observable environments ready to grow alongside products.", tags: ["Cloud", "Containers", "GitOps"] },
    { icon: "events" as const, label: "EVENTS", title: "Messaging & data", body: "Asynchronous flows and integrations that help distributed services work together.", tags: ["Kafka", "RabbitMQ", "CDC"] },
    { icon: "api" as const, label: "INTERFACES", title: "APIs & microservices", body: "Clear interfaces and cohesive services built with performance, resilience, and maintainability in mind.", tags: ["REST", "Gateway", "Backend"] },
    { icon: "layers" as const, label: "ARCHITECTURE", title: "Sustainable systems", body: "Architecture decisions that keep domain, infrastructure, and operations in balance.", tags: ["Hexagonal", "CQRS", "Quality"] },
  ],
} as const;

const principles = {
  "pt-BR": [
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
  ],
  en: [
    { icon: "layers" as const, title: "Agile mindset", body: "A sustainable delivery pace, continuous refinement, and adapting to product needs." },
    { icon: "quality" as const, title: "Problem solving", body: "Investigating causes, reading technical signals, and turning challenges into clear next steps." },
    { icon: "events" as const, title: "Adaptability", body: "Adjusting the approach to different domains, teams, and constraints without losing sight of quality." },
    { icon: "code" as const, title: "Collaboration", body: "Working with product, design, data, and infrastructure through clear cross-team alignment." },
    { icon: "cloud" as const, title: "Incident management", body: "Prioritizing stability, communicating risks clearly, and coordinating responses to critical issues." },
    { icon: "api" as const, title: "Technical communication", body: "Explaining decisions, trade-offs, and operational impact so teams can make informed choices." },
  ],
} as const;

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
  const [language, setLanguage] = useState<Language>("pt-BR");
  const t = pageCopy[language];
  const areas = focusAreas[language];
  const workPrinciples = principles[language];

  useEffect(() => {
    try {
      const savedLanguage = window.localStorage.getItem("portfolio-language");
      if (savedLanguage === "en" || savedLanguage === "pt-BR") setLanguage(savedLanguage);
    } catch {
      // The page remains usable if browser storage is unavailable.
    }
  }, []);

  useEffect(() => {
    document.documentElement.lang = language;
    document.title = t.pageTitle;
    document.querySelector('meta[name="description"]')?.setAttribute("content", t.metaDescription);
  }, [language]);

  function toggleLanguage() {
    const nextLanguage: Language = language === "pt-BR" ? "en" : "pt-BR";
    setLanguage(nextLanguage);
    try {
      window.localStorage.setItem("portfolio-language", nextLanguage);
    } catch {
      // Keep the selected language for this visit if storage is unavailable.
    }
  }

  return (
    <>
      <header className="siteHeader">
        <div className="headerInner">
          <a className="wordmark" href="#sobre" aria-label={t.homeLabel}>
            <span className="wordmarkPrompt">lucas_verri</span><span className="wordmarkSuffix">:~$</span>
            <span className="cursor" aria-hidden="true" />
          </a>

          <p className="headerContext"><span className="statusDot" /> {t.portfolio}</p>

          <nav className="desktopNav" aria-label={t.navLabel}>
            <a href="#sobre">{t.about}</a>
            <a href="#stack">{t.stack}</a>
            <a href="#experiencia">{t.experience}</a>
            <a href="#arquitetura">{t.projects}</a>
            <a href="#contato">{t.contact}</a>
          </nav>

          <button className="languageToggle" type="button" onClick={toggleLanguage} aria-label={t.languageLabel} title={t.languageLabel}>{t.languageButton}</button>

          <details className="mobileMenu">
            <summary aria-label={t.openMenu}><span /> <span /> <span /></summary>
            <nav aria-label={t.mobileNavLabel}>
              <a href="#sobre">{t.about}</a>
              <a href="#stack">{t.stack}</a>
              <a href="#experiencia">{t.experience}</a>
              <a href="#arquitetura">{t.projects}</a>
              <a href="#formacao">{t.education}</a>
              <a href="#contato">{t.contact}</a>
            </nav>
          </details>

          <a className="headerCta" href="#contato"><span>$</span> {t.contactCta}</a>
        </div>
      </header>

      <main>
        <section className="hero sectionWrap" id="sobre">
          <div className="heroCopy">
            <p className="terminalIntro"><span>lucas@systems:~$</span> whoami <span className="introDivider">//</span> {t.whoami}</p>
            <p className="eyebrow heroEyebrow">{t.heroEyebrow}</p>
            <h1>{t.heroTitle}</h1>
            <p className="heroLead">{t.heroLead}</p>

            <div className="heroTags" aria-label={t.heroAreas}>
              {t.heroTags.map((tag) => <span key={tag}><i /> {tag}</span>)}
            </div>

            <div className="heroActions">
              <a className="button buttonPrimary" href="#experiencia"><Icon name="delivery" /> {t.exploreExperience}</a>
              <a className="button buttonSecondary" href="#stack"><Icon name="layers" /> {t.stackArchitecture}</a>
            </div>

            <div className="heroContactLine">
              <span className="microLabel">{t.directChannels}</span>
              <a href="https://www.linkedin.com/in/lucasverri/" target="_blank" rel="noreferrer"><Icon name="linkedin" /> LinkedIn</a>
              <a href="mailto:lucasf.verri@gmail.com"><Icon name="mail" /> {t.email}</a>
              <a href="https://wa.me/5531993434242" target="_blank" rel="noreferrer"><Icon name="phone" /> WhatsApp</a>
            </div>
          </div>

          <TelemetryDashboard language={language} />
        </section>

        <section className="focusSection sectionBand" id="arquitetura">
          <div className="sectionWrap">
            <SectionHeading
              eyebrow={t.focusEyebrow}
              title={t.focusTitle}
              description={t.focusDescription}
            />
            <div className="focusGrid">
              {areas.map((area) => (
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
            eyebrow={t.stackEyebrow}
            title={t.stackTitle}
            description={t.stackDescription}
          />
          <StackExplorer language={language} />
          <p className="contentNote"><span>*</span> {t.stackNote}</p>
        </section>

        <section className="experienceSection sectionBand" id="experiencia">
          <div className="sectionWrap">
            <SectionHeading
              eyebrow={t.experienceEyebrow}
              title={t.experienceTitle}
              description={t.experienceDescription}
            />

            <div className="timeline">
              <article className="experienceCard experienceCurrent">
                <div className="experienceRail"><span /></div>
                <div className="experienceBody">
                  <div className="experienceMeta"><span className="currentBadge">{t.current}</span><time dateTime="2025-06">{language === "en" ? "June 2025" : "Junho 2025"} — {t.present}</time></div>
                  <h3>Software Engineer <span>@ LuizaLabs (Magazine Luiza)</span></h3>
                  <p className="experienceSubtitle">{t.currentRole}</p>
                  <p className="experienceDescription">{t.currentDescription}</p>
                  <ul className="experienceHighlights">
                    {t.currentHighlights.map((highlight, index) => <li key={t.highlightTitles[index]}><strong>{t.highlightTitles[index]}</strong> {highlight}</li>)}
                  </ul>
                  <div className="experienceTags"><span>Java</span><span>Python</span><span>TypeScript</span><span>Kafka</span><span>Cloud</span><span>Observabilidade</span></div>
                </div>
              </article>

              <article className="experienceCard">
                <div className="experienceRail experienceRailCyan"><span /></div>
                <div className="experienceBody">
                <div className="experienceMeta"><span className="pastBadge">{t.previous}</span><time dateTime="2023-11">{language === "en" ? "November 2023 — June 2025" : "Novembro 2023 — Junho 2025"}</time></div>
                  <h3>Software Developer <span>@ NEXUS+ by Safeduc</span></h3>
                  <p className="experienceSubtitle">{t.previousRole}</p>
                  <p className="experienceDescription">{t.previousDescription}</p>
                  <ul className="experienceHighlights">
                    {t.previousHighlights.map((highlight, index) => <li key={t.previousHighlightTitles[index]}><strong>{t.previousHighlightTitles[index]}</strong> {highlight}</li>)}
                  </ul>
                  <div className="experienceTags"><span>Python</span><span>Flask</span><span>Next.js</span><span>PostgreSQL</span><span>Docker</span></div>
                </div>
              </article>
            </div>
          </div>
        </section>

        <section className="principlesSection sectionWrap">
          <SectionHeading
            eyebrow={t.principlesEyebrow}
            title={t.principlesTitle}
            description={t.principlesDescription}
          />
          <div className="principlesGrid">
            {workPrinciples.map((item) => (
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
            <p className="eyebrow"><span className="promptMark">&gt;</span> {t.educationEyebrow}</p>
            <article className="educationCard">
              <span className="educationIcon"><Icon name="school" /></span>
              <div className="educationMain">
                <h2>{t.degree}</h2>
                <p>PUC Minas <span>•</span> Pontifícia Universidade Católica de Minas Gerais</p>
                <small>{t.educationFocus}</small>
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
              <span className="contactStatus"><i /> {t.contactStatus}</span>
            </div>
            <div className="contactContent">
              <p className="contactCommand"><span>lucas@terminal:~$</span> {t.contactCommand}</p>
              <h2>{t.contactTitle}</h2>
              <p className="contactDescription">{t.contactDescription}</p>
              <div className="contactMethods">
                <a href="mailto:lucasf.verri@gmail.com" className="contactMethod"><Icon name="mail" /><span><small>{t.email}</small><strong>lucasf.verri@gmail.com</strong></span></a>
                <a href="https://wa.me/5531993434242" target="_blank" rel="noreferrer" className="contactMethod"><Icon name="phone" /><span><small>{t.whatsapp}</small><strong>+55 (31) 99343-4242</strong></span></a>
                <a href="https://www.linkedin.com/in/lucasverri/" target="_blank" rel="noreferrer" className="contactMethod"><Icon name="linkedin" /><span><small>{t.linkedIn}</small><strong>linkedin.com/in/lucasverri</strong></span></a>
              </div>
              <div className="contactFormHeading"><span><b>$</b> POST /api/contact</span><small>{t.directMessage}</small></div>
              <ContactForm language={language} />
            </div>
          </div>
        </section>
      </main>

      <footer className="siteFooter">
        <div className="footerInner">
          <div><p className="footerRuntime"><span>&gt;</span> {t.footerRuntime} <strong>NEXT.JS</strong></p><p>© {new Date().getFullYear()} Lucas Verri. {t.footerDescription}</p></div>
          <div className="footerTech"><span>{t.footerStack}</span><b>Java</b><b>Kafka</b><b>Cloud</b><b>PostgreSQL</b></div>
          <div className="footerLinks"><a href="https://www.linkedin.com/in/lucasverri/" target="_blank" rel="noreferrer">LinkedIn</a><a href="mailto:lucasf.verri@gmail.com">Email</a></div>
          <div className="footerBase"><span>{t.render}</span><span>{t.mode}</span></div>
        </div>
      </footer>
    </>
  );
}
