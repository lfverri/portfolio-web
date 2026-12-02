# Lucas Verri — Portfólio

Portfólio em Next.js App Router, inspirado no HTML e na captura do Stitch. A versão atual inclui painel de telemetria visual com números simulados, stack filtrável e formulário de contato com endpoint de servidor.

## Rodar localmente

Requer Node.js 20.9 ou mais recente.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Abra `http://localhost:3000`. Sem as credenciais do Resend, o site e o formulário carregam normalmente, mas o envio responde que está em configuração.

## Subir para um repositório Git

Depois de criar um repositório vazio no GitHub, GitLab ou serviço equivalente, execute na pasta do projeto:

```bash
git add -A
git commit -m "feat: portfolio v2"
git remote add origin https://github.com/SEU_USUARIO/SEU_REPOSITORIO.git
git push -u origin main
```

Esta cópia já pode ser inicializada na branch `main`. Não adicione `.env.local` ao Git. O `.gitignore` mantém os arquivos `.env*` fora do commit, com exceção deste `.env.example` sem segredos.

## Configurar envio de email

O formulário faz `POST /api/contact` e envia a mensagem pelo Resend. Preencha `.env.local`:

```dotenv
RESEND_API_KEY=re_sua_chave
CONTACT_FROM_EMAIL="Lucas Verri <portfolio@send.seudominio.com>"
CONTACT_TO_EMAIL=lucasf.verri@gmail.com
```

Crie uma API key no Resend e verifique um domínio de envio. Recomenda-se usar um subdomínio, como `send.seudominio.com`, para o remetente. Mantenha a chave apenas em `.env.local` no desenvolvimento e nas variáveis secretas do provedor de hospedagem em produção.

Referências: [integração Resend com Next.js](https://resend.com/docs/send-with-nextjs) · [domínios verificados no Resend](https://resend.com/docs/dashboard/domains/introduction).

## Hospedagem

Como agora existe uma rota de servidor, este projeto não deve ser publicado como exportação estática. Use uma hospedagem com runtime Next.js (por exemplo, Vercel ou servidor Node.js) e cadastre nela as mesmas três variáveis de ambiente. Configure os registros DNS exigidos pelo host e pelo Resend depois de escolher e comprar o domínio.

`npm run build` gera a aplicação de produção. `npm run start` pode ser adicionado conforme o provedor escolhido; hoje o foco é desenvolvimento local e deploy pelo runtime Next.js.

## Mapa de conteúdo antes de publicar

- A captura contém métricas de infraestrutura; os números deste painel são apenas uma animação demonstrativa e não vêm de sistemas reais.
- A stack expandida e os detalhes profissionais vieram do material fornecido e precisam de uma última conferência de precisão.
- Não foi fornecido um arquivo de currículo; por isso não há link de download funcional no cabeçalho.
- Também não vieram estudos de caso ou resultados quantificados de projetos. A seção de impacto descreve áreas de atuação, sem atribuir métricas ou resultados não confirmados.
- Para o email realmente funcionar em produção ainda faltam uma conta/API key do Resend, um domínio verificado para o remetente e a hospedagem com suporte a rotas Next.js.
- O formulário tem validação e campo honeypot simples. Proteção com limite de requisições persistente pode ser acrescentada ao escolher o host.

Revise dados de carreira, formação, tecnologias, email, telefone e links sociais antes de publicar.
