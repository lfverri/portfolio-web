# DESIGN.md · Portfólio de Lucas Verri

> Se este brief e o código divergirem, o código atual prevalece até Lucas decidir. Registre o conflito em Open questions.

## Product
Portfólio web de Lucas Verri, engenheiro de software. A home apresenta sua experiência e especialidades e ajuda visitantes a decidir se querem entrar em contato. Público principal: recrutadores técnicos e lideranças de engenharia (assumido). Uso em desktop e celular.

## Audience and voice
Leitores com familiaridade técnica, mas com diferentes níveis de profundidade (assumido). Tom profissional, direto e claro. Português brasileiro como idioma inicial e inglês disponível pelo seletor já existente.

## Mood
Words: técnico, confiante, focado (assumido). Never like: um painel SaaS genérico ou métricas de demonstração que possam parecer resultados reais (assumido).

## Brand
Design system source: `app/globals.css` — 15 variáveis CSS e 134 seletores de componentes/estados.
Preservar o fundo azul-marinho escuro, o verde como destaque, o ciano como cor de apoio e as famílias sans/monoespaçada já definidas no código. O projeto usa ícones SVG inline. Não há guia de marca ou logotipo separado no repositório.

## References
- Home atual (`app/page.tsx` e `app/globals.css`) — manter a paleta e a linguagem técnica existentes; reduzir o peso da telemetria simulada e do inventário de tecnologias diante da experiência profissional (direção assumida a partir do pedido).
- Referências externas: nenhuma fornecida. Não introduzir uma nova identidade visual nesta revisão.

## Constraints
Next.js App Router, página única, português/inglês, layout responsivo, formulário de contato e preferências de movimento reduzido já existentes. Manter navegação por teclado e dados biográficos/tecnológicos existentes; não inventar projetos, métricas ou resultados.

## Decisions log
- 2026-12-07 — Preservar os tokens visuais atuais e reorganizar a hierarquia da home para destacar experiência profissional e evidências disponíveis — corresponde ao foco solicitado por Lucas.

## Open questions
- Lucas pode fornecer projetos, estudos de caso ou resultados verificáveis para uma futura seção de evidências.
- Público prioritário e referências externas ainda não foram confirmados; as escolhas atuais estão marcadas como suposições.
