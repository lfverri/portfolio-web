"use client";

import { useEffect, useState, type FormEvent } from "react";

const initialChart = "M0 58 L40 52 L80 60 L120 32 L160 54 L200 68 L240 38 L280 48 L320 24 L360 42 L400 62 L440 35 L480 50 L520 26 L560 39";

function makeChartPath() {
  return Array.from({ length: 15 }, (_, index) => `${index === 0 ? "M" : "L"}${index * 40} ${(22 + Math.random() * 48).toFixed(1)}`).join(" ");
}

function currentTime() {
  return new Date().toLocaleTimeString("pt-BR", { hour12: false });
}

export function TelemetryDashboard() {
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

  const logLines = [
    "TOPIC [orders-stream]: sample event acknowledged",
    `KONG_GW: simulated request latency ${metrics.latency}ms`,
    `REDIS_CACHE: illustrative hit ratio ${metrics.hitRate}%`,
  ];

  return (
    <aside className="telemetryDashboard" aria-label="Painel demonstrativo de telemetria">
      <div className="telemetryTopbar">
        <div className="windowDots" aria-hidden="true"><span /><span /><span /></div>
        <span className="telemetryAddress">telemetry://systems-demo</span>
        <span className="demoBadge"><i /> DADOS SIMULADOS</span>
      </div>
      <div className="telemetryMetrics" aria-live="off">
        <article className="metricCard"><span className="metricLabel"><b>⌁</b> Kong Gateway p99</span><strong className="metricGreen">{metrics.latency} <small>ms</small></strong><span className="metricHint">latência demonstrativa</span></article>
        <article className="metricCard"><span className="metricLabel"><b>◉</b> Redis Hit Ratio</span><strong className="metricCyan">{metrics.hitRate}<small>%</small></strong><span className="metricHint">cluster em memória · demo</span></article>
        <article className="metricCard"><span className="metricLabel"><b>≋</b> Kafka Throughput</span><strong className="metricBlue">{metrics.throughput}<small>k msg/s</small></strong><span className="metricHint">fluxo ilustrativo</span></article>
        <article className="metricCard"><span className="metricLabel"><b>◈</b> ArgoCD Pipeline</span><strong className="metricGreen metricHealthy">Healthy</strong><span className="metricHint">estado visual · não conectado</span></article>
      </div>
      <div className="telemetryChart">
        <div className="chartHeading"><span>STREAMING EVENT PRESSURE · SIMULAÇÃO</span><span>100% ACK · demo</span></div>
        <svg viewBox="0 0 560 100" role="img" aria-label="Gráfico animado com dados simulados">
          <path className="chartGrid" d="M0 25H560M0 50H560M0 75H560M70 0V100M210 0V100M350 0V100M490 0V100" />
          <path className="telemetryChartLine" d={chartPath} />
        </svg>
      </div>
      <div className="telemetryLogs" aria-live="off">
        {logLines.map((line, index) => <p key={`${logIndex}-${index}`}><time>[{timestamp}.{String((logIndex + index) % 999).padStart(3, "0")}]</time> {line}</p>)}
      </div>
      <p className="telemetryFootnote">Valores animados para fins visuais; não representam métricas de produção.</p>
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

export function StackExplorer() {
  const [activeCategory, setActiveCategory] = useState<(typeof stackCategories)[number]["id"]>("all");
  const visibleGroups = activeCategory === "all" ? stackGroups : stackGroups.filter((group) => group.category === activeCategory);
  return (
    <>
      <div className="stackFilters" role="group" aria-label="Filtrar tecnologias por categoria">
        {stackCategories.map((category) => <button aria-pressed={activeCategory === category.id} className={activeCategory === category.id ? "stackFilter stackFilterActive" : "stackFilter"} key={category.id} onClick={() => setActiveCategory(category.id)} type="button">{category.label}</button>)}
      </div>
      <div className="stackGrid" aria-live="polite">
        {visibleGroups.map((group) => <article className="stackPanel" key={group.code}>
          <div className="stackPanelHeading"><span className="stackPanelPrompt">&gt;</span><h3>{group.title}</h3><span className="stackPanelCode">{group.code}</span></div>
          <ul className="stackItems">{group.items.map((item) => <li className="stackItem" key={item.name}>
            <span className="stackItemGlyph" aria-hidden="true">⌘</span><span className="stackItemCopy"><strong>{item.name}</strong><small>{item.detail}</small></span><span className="stackItemBadge">{item.badge}</span>
          </li>)}</ul>
        </article>)}
      </div>
    </>
  );
}

type ContactState = "idle" | "sending" | "success" | "error";

export function ContactForm() {
  const [state, setState] = useState<ContactState>("idle");
  const [feedback, setFeedback] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setState("sending");
    setFeedback("");
    const form = event.currentTarget;
    const payload = Object.fromEntries(new FormData(form).entries());
    try {
      const response = await fetch("/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(payload) });
      const result = await response.json().catch(() => null) as { message?: string } | null;
      if (!response.ok) {
        setState("error");
        setFeedback(result?.message ?? "Não foi possível enviar agora. Tente novamente mais tarde.");
        return;
      }
      form.reset();
      setState("success");
      setFeedback("Mensagem enviada. Obrigado pelo contato!");
    } catch {
      setState("error");
      setFeedback("Falha de conexão. Verifique sua internet e tente novamente.");
    }
  }

  return <form className="contactForm" onSubmit={handleSubmit}>
    <div className="contactFormFields">
      <label>Seu nome<input autoComplete="name" maxLength={100} name="name" placeholder="Nome" required /></label>
      <label>Seu email<input autoComplete="email" maxLength={254} name="email" placeholder="voce@exemplo.com" required type="email" /></label>
      <label className="contactSubjectField">Assunto<input maxLength={120} name="subject" placeholder="Sobre o que vamos conversar?" required /></label>
      <label className="contactMessageField">Mensagem<textarea maxLength={4000} minLength={10} name="message" placeholder="Conte um pouco sobre o assunto..." required rows={5} /></label>
      <label className="contactHoneypot" aria-hidden="true">Não preencher<input autoComplete="off" name="company_website" tabIndex={-1} /></label>
    </div>
    <div className="contactFormFooter">
      <p className={`formFeedback formFeedback-${state}`} aria-live="polite">{feedback || "Seus dados serão usados apenas para responder a esta mensagem."}</p>
      <button className="button buttonPrimary" disabled={state === "sending"} type="submit"><span aria-hidden="true">{state === "sending" ? "◌" : "➤"}</span>{state === "sending" ? "Enviando..." : "Enviar mensagem"}</button>
    </div>
  </form>;
}
