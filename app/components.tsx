"use client";

import { useEffect, useState, type FormEvent } from "react";

export type Language = "pt-BR" | "en";

const initialChart = "M0 58 L40 52 L80 60 L120 32 L160 54 L200 68 L240 38 L280 48 L320 24 L360 42 L400 62 L440 35 L480 50 L520 26 L560 39";

function makeChartPath() {
  return Array.from({ length: 15 }, (_, index) => `${index === 0 ? "M" : "L"}${index * 40} ${(22 + Math.random() * 48).toFixed(1)}`).join(" ");
}

function currentTime() {
  return new Date().toLocaleTimeString("pt-BR", { hour12: false });
}

export function TelemetryDashboard({ language }: { language: Language }) {
  const isEnglish = language === "en";
  const [metrics, setMetrics] = useState({ latency: "11.3", hitRate: "98.3", throughput: "42.8" });
  const [chartPath, setChartPath] = useState(initialChart);
  const [timestamp, setTimestamp] = useState("15:42:01");
  const [logIndex, setLogIndex] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const update = () => {
      setMetrics({
        latency: (10.6 + Math.random() * 2.4).toFixed(1),
        hitRate: (98.1 + Math.random() * 0.7).toFixed(1),
        throughput: (41.2 + Math.random() * 3.2).toFixed(1),
      });
      setChartPath(makeChartPath());
      setTimestamp(currentTime());
      setLogIndex((value) => value + 1);
    };
    const timer = window.setInterval(update, 2800);
    return () => window.clearInterval(timer);
  }, []);

  const logLines = isEnglish ? [
    "TOPIC [orders-stream]: sample event acknowledged",
    `KONG_GW: simulated request latency ${metrics.latency}ms`,
    `REDIS_CACHE: illustrative hit ratio ${metrics.hitRate}%`,
  ] : [
    "TOPIC [orders-stream]: evento de demonstração confirmado",
    `KONG_GW: latência simulada ${metrics.latency}ms`,
    `REDIS_CACHE: taxa ilustrativa de acerto ${metrics.hitRate}%`,
  ];

  return (
    <aside className="telemetryDashboard" aria-label={isEnglish ? "Telemetry demo dashboard" : "Painel demonstrativo de telemetria"}>
      <div className="telemetryTopbar">
        <div className="windowDots" aria-hidden="true"><span /><span /><span /></div>
        <span className="telemetryAddress">telemetry://systems-demo</span>
        <span className="demoBadge"><i /> {isEnglish ? "SIMULATED DATA" : "DADOS SIMULADOS"}</span>
      </div>
      <div className="telemetryMetrics" aria-live="off">
          <article className="metricCard"><span className="metricLabel"><b>⌁</b> Kong Gateway p99</span><strong className="metricGreen">{metrics.latency} <small>ms</small></strong><span className="metricHint">{isEnglish ? "illustrative latency" : "latência demonstrativa"}</span></article>
          <article className="metricCard"><span className="metricLabel"><b>◉</b> Redis Hit Ratio</span><strong className="metricCyan">{metrics.hitRate}<small>%</small></strong><span className="metricHint">{isEnglish ? "in-memory cluster · demo" : "cluster em memória · demo"}</span></article>
          <article className="metricCard"><span className="metricLabel"><b>≋</b> Kafka Throughput</span><strong className="metricBlue">{metrics.throughput}<small>k msg/s</small></strong><span className="metricHint">{isEnglish ? "illustrative throughput" : "fluxo ilustrativo"}</span></article>
          <article className="metricCard"><span className="metricLabel"><b>◈</b> ArgoCD Pipeline</span><strong className="metricGreen metricHealthy">Healthy</strong><span className="metricHint">{isEnglish ? "visual state · not connected" : "estado visual · não conectado"}</span></article>
      </div>
      <div className="telemetryChart">
        <div className="chartHeading"><span>{isEnglish ? "STREAMING EVENT PRESSURE · SIMULATION" : "STREAMING EVENT PRESSURE · SIMULAÇÃO"}</span><span>100% ACK · demo</span></div>
        <svg viewBox="0 0 560 100" role="img" aria-label={isEnglish ? "Animated chart with simulated data" : "Gráfico animado com dados simulados"}>
          <path className="chartGrid" d="M0 25H560M0 50H560M0 75H560M70 0V100M210 0V100M350 0V100M490 0V100" />
          <path className="telemetryChartLine" d={chartPath} />
        </svg>
      </div>
      <div className="telemetryLogs" aria-live="off">
        {logLines.map((line, index) => <p key={`${logIndex}-${index}`}><time>[{timestamp}.{String((logIndex + index) % 999).padStart(3, "0")}]</time> {line}</p>)}
      </div>
      <p className="telemetryFootnote">{isEnglish ? "Animated values are for visual purposes and do not represent production metrics." : "Valores animados para fins visuais; não representam métricas de produção."}</p>
    </aside>
  );
}

type StackCategory = "languages" | "cloud_devops" | "messaging_data" | "observability_telemetry" | "architecture_quality";
const stackCategories: { id: "all" | StackCategory; label: string }[] = [
  { id: "all", label: "Todas" },
  { id: "languages", label: "Linguagens & frameworks" },
  { id: "cloud_devops", label: "Cloud & DevOps" },
  { id: "messaging_data", label: "Mensageria & dados" },
  { id: "observability_telemetry", label: "Observabilidade" },
  { id: "architecture_quality", label: "Arquitetura & qualidade" },
];

const stackGroups: { category: StackCategory; code: string; title: string; items: { name: string; detail: string; badge: string }[] }[] = [
  { category: "languages", code: "CORE · 01", title: "Linguagens & runtimes", items: [
    { name: "Java (11, 17, 21)", detail: "LTS, Virtual Threads, Records", badge: "High-volume" },
    { name: "Python", detail: "FastAPI, Flask, AsyncIO", badge: "Async core" },
    { name: "TypeScript", detail: "NestJS, Next.js, Node.js", badge: "Strict type" },
    { name: "SQL & relacional", detail: "PostgreSQL, tuning, índices", badge: "Optimized" },
  ] },
  { category: "languages", code: "FRAMEWORKS · 02", title: "Frameworks & aplicações web", items: [
    { name: "Spring Boot", detail: "Security, Cloud, Data JPA, MVC", badge: "Enterprise" },
    { name: "Quarkus", detail: "Java nativo e baixo consumo", badge: "Low memory" },
    { name: "FastAPI", detail: "Pydantic, Uvicorn, ASGI, REST", badge: "Microservices" },
    { name: "NestJS", detail: "Arquitetura modular, Express", badge: "Scalable TS" },
  ] },
  { category: "cloud_devops", code: "INFRA · 03", title: "Cloud & pipeline de entrega", items: [
    { name: "GCP & AWS", detail: "Compute, Cloud Run, S3, IAM", badge: "Multi-cloud" },
    { name: "Kubernetes & Helm", detail: "Deployments, ingress, ConfigMaps", badge: "Clustering" },
    { name: "ArgoCD & GitOps", detail: "Entrega declarativa e sincronização", badge: "Automated" },
    { name: "Docker & CI/CD", detail: "Imagens, builds e GitHub Actions", badge: "Immutable" },
  ] },
  { category: "messaging_data", code: "STREAMING · 04", title: "Mensageria & dados", items: [
    { name: "Apache Kafka", detail: "Partições, consumer groups, offsets", badge: "Distributed" },
    { name: "RabbitMQ", detail: "Exchanges, filas e dead-letter queues", badge: "AMQP" },
    { name: "Debezium CDC", detail: "Captura de alterações via log", badge: "Low-latency" },
    { name: "Redis", detail: "Cache, locks e pub/sub", badge: "In-memory" },
  ] },
  { category: "cloud_devops", code: "GATEWAY · 05", title: "Edge, roteamento & APIs", items: [
    { name: "Kong API Gateway", detail: "Rate limiting, plugins, roteamento", badge: "Reverse proxy" },
    { name: "APIs REST", detail: "OpenAPI, idempotência e contratos", badge: "HTTP" },
    { name: "PostgreSQL", detail: "ACID, consultas e JSONB", badge: "Relational" },
  ] },
  { category: "architecture_quality", code: "PATTERNS · 06", title: "Padrões & qualidade", items: [
    { name: "Arquitetura hexagonal", detail: "Ports & Adapters, domínio isolado", badge: "Clean code" },
    { name: "CQRS", detail: "Separação de comandos e consultas", badge: "Resilience" },
    { name: "Testes automatizados", detail: "JUnit, Mockito e testes de integração", badge: "CI guard" },
  ] },
  { category: "observability_telemetry", code: "TELEMETRY · 07", title: "Observabilidade & telemetria", items: [
    { name: "OpenTelemetry", detail: "Traces, métricas e contexto distribuído", badge: "O11y core" },
    { name: "Grafana", detail: "Dashboards, SLOs e alertas", badge: "Real-time" },
    { name: "Datadog", detail: "APM, infraestrutura e logs", badge: "APM" },
    { name: "Kibana", detail: "Busca e análise de logs", badge: "Analytics" },
  ] },
];

const englishStackGroups: Record<string, { title: string; items: { detail: string; badge: string }[] }> = {
  "CORE · 01": { title: "Languages & runtimes", items: [
    { detail: "LTS, Virtual Threads, Records", badge: "High volume" }, { detail: "FastAPI, Flask, AsyncIO", badge: "Async core" }, { detail: "NestJS, Next.js, Node.js", badge: "Strict types" }, { detail: "PostgreSQL, query tuning, indexes", badge: "Optimized" },
  ] },
  "FRAMEWORKS · 02": { title: "Frameworks & web applications", items: [
    { detail: "Security, Cloud, Data JPA, MVC", badge: "Enterprise" }, { detail: "Native Java and low memory use", badge: "Low memory" }, { detail: "Pydantic, Uvicorn, ASGI, REST", badge: "Microservices" }, { detail: "Modular architecture, Express", badge: "Scalable TS" },
  ] },
  "INFRA · 03": { title: "Cloud & delivery pipeline", items: [
    { detail: "Compute, Cloud Run, S3, IAM", badge: "Multi-cloud" }, { detail: "Deployments, ingress, ConfigMaps", badge: "Clustering" }, { detail: "Declarative delivery and sync", badge: "Automated" }, { detail: "Images, builds, GitHub Actions", badge: "Immutable" },
  ] },
  "STREAMING · 04": { title: "Messaging & data", items: [
    { detail: "Partitions, consumer groups, offsets", badge: "Distributed" }, { detail: "Exchanges, queues, dead-letter queues", badge: "AMQP" }, { detail: "Change data capture from logs", badge: "Low latency" }, { detail: "Cache, locks, pub/sub", badge: "In-memory" },
  ] },
  "GATEWAY · 05": { title: "Edge, routing & APIs", items: [
    { detail: "Rate limiting, plugins, routing", badge: "Reverse proxy" }, { detail: "OpenAPI, idempotency, contracts", badge: "HTTP" }, { detail: "ACID, queries, and JSONB", badge: "Relational" },
  ] },
  "PATTERNS · 06": { title: "Patterns & quality", items: [
    { detail: "Ports & Adapters, isolated domain", badge: "Clean code" }, { detail: "Command and query separation", badge: "Resilience" }, { detail: "JUnit, Mockito, integration tests", badge: "CI guard" },
  ] },
  "TELEMETRY · 07": { title: "Observability & telemetry", items: [
    { detail: "Traces, metrics, distributed context", badge: "O11y core" }, { detail: "Dashboards, SLOs, and alerts", badge: "Real-time" }, { detail: "APM, infrastructure, and logs", badge: "APM" }, { detail: "Log search and analysis", badge: "Analytics" },
  ] },
};

export function StackExplorer({ language }: { language: Language }) {
  const [activeCategory, setActiveCategory] = useState<(typeof stackCategories)[number]["id"]>("all");
  const visibleGroups = activeCategory === "all" ? stackGroups : stackGroups.filter((group) => group.category === activeCategory);
  const categoryLabels: Record<(typeof stackCategories)[number]["id"], string> = language === "en" ? {
    all: "All", languages: "Languages & frameworks", cloud_devops: "Cloud & DevOps", messaging_data: "Messaging & data", observability_telemetry: "Observability", architecture_quality: "Architecture & quality",
  } : {
    all: "Todas", languages: "Linguagens & frameworks", cloud_devops: "Cloud & DevOps", messaging_data: "Mensageria & dados", observability_telemetry: "Observabilidade", architecture_quality: "Arquitetura & qualidade",
  };
  const filterLabel = language === "en" ? "Filter technologies by category" : "Filtrar tecnologias por categoria";
  return (
    <>
      <div className="stackFilters" role="group" aria-label={filterLabel}>
        {stackCategories.map((category) => <button aria-pressed={activeCategory === category.id} className={activeCategory === category.id ? "stackFilter stackFilterActive" : "stackFilter"} key={category.id} onClick={() => setActiveCategory(category.id)} type="button">{categoryLabels[category.id]}</button>)}
      </div>
      <div className="stackGrid" aria-live="polite">
        {visibleGroups.map((group) => <article className="stackPanel" key={group.code}>
          <div className="stackPanelHeading"><span className="stackPanelPrompt">&gt;</span><h3>{language === "en" ? englishStackGroups[group.code].title : group.title}</h3><span className="stackPanelCode">{group.code}</span></div>
          <ul className="stackItems">{group.items.map((item, index) => <li className="stackItem" key={item.name}>
            <span className="stackItemGlyph" aria-hidden="true">⌘</span><span className="stackItemCopy"><strong>{item.name}</strong><small>{language === "en" ? englishStackGroups[group.code].items[index].detail : item.detail}</small></span><span className="stackItemBadge">{language === "en" ? englishStackGroups[group.code].items[index].badge : item.badge}</span>
          </li>)}</ul>
        </article>)}
      </div>
    </>
  );
}

type ContactState = "idle" | "sending" | "success" | "error";

export function ContactForm({ language }: { language: Language }) {
  const isEnglish = language === "en";
  const copy = isEnglish ? {
    name: "Your name", email: "Your email", subject: "Subject", message: "Message", honeypot: "Leave this empty", namePlaceholder: "Name", emailPlaceholder: "you@example.com", subjectPlaceholder: "What would you like to discuss?", messagePlaceholder: "Tell me a little about it...", privacy: "Your details will only be used to reply to this message.", sending: "Sending...", send: "Send message", success: "Message sent. Thanks for reaching out!", connectionError: "Connection failed. Check your internet connection and try again.", fallbackError: "Unable to send right now. Please try again later.",
  } : {
    name: "Seu nome", email: "Seu email", subject: "Assunto", message: "Mensagem", honeypot: "Não preencher", namePlaceholder: "Nome", emailPlaceholder: "voce@exemplo.com", subjectPlaceholder: "Sobre o que vamos conversar?", messagePlaceholder: "Conte um pouco sobre o assunto...", privacy: "Seus dados serão usados apenas para responder a esta mensagem.", sending: "Enviando...", send: "Enviar mensagem", success: "Mensagem enviada. Obrigado pelo contato!", connectionError: "Falha de conexão. Verifique sua internet e tente novamente.", fallbackError: "Não foi possível enviar agora. Tente novamente mais tarde.",
  };
  const [state, setState] = useState<ContactState>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setFeedback("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ ...payload, locale: language }) });
      const result = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) {
        setState("error");
        setFeedback(result?.message ?? copy.fallbackError);
        return;
      }
      form.reset();
      setState("success");
      setFeedback(copy.success);
    } catch {
      setState("error");
      setFeedback(copy.connectionError);
    }
  }

  return <form className="contactForm" lang={language} onSubmit={handleSubmit}>
    <div className="contactFormFields">
      <label>{copy.name}<input autoComplete="name" maxLength={100} name="name" placeholder={copy.namePlaceholder} required /></label>
      <label>{copy.email}<input autoComplete="email" maxLength={254} name="email" placeholder={copy.emailPlaceholder} required type="email" /></label>
      <label className="contactSubjectField">{copy.subject}<input maxLength={120} name="subject" placeholder={copy.subjectPlaceholder} required /></label>
      <label className="contactMessageField">{copy.message}<textarea maxLength={4000} minLength={10} name="message" placeholder={copy.messagePlaceholder} required rows={5} /></label>
      <label className="contactHoneypot" aria-hidden="true">{copy.honeypot}<input autoComplete="off" name="company_website" tabIndex={-1} /></label>
    </div>
    <div className="contactFormFooter">
      <p className={`formFeedback formFeedback-${state}`} aria-live="polite">{feedback || copy.privacy}</p>
      <button className="button buttonPrimary" disabled={state === "sending"} type="submit"><span aria-hidden="true">{state === "sending" ? "◌" : "➤"}</span>{state === "sending" ? copy.sending : copy.send}</button>
    </div>
  </form>;
}
