# Preparar o deploy na Magalu Cloud

## Arquitetura

O site tem um endpoint Next.js em /api/contact, então precisa de um servidor Node em execução. A configuração preparada usa uma VM Linux na MGC, Docker Compose para iniciar o site e Caddy como proxy reverso com HTTPS automático.

Para uma aplicação pessoal com um único serviço, essa VM tende a ser mais simples de operar que um cluster Kubernetes. O Load Balancer da MGC é integrado ao Kubernetes. A configuração mantém a porta do Next.js privada dentro da rede Docker e publica apenas HTTP e HTTPS pelo Caddy.

## 1. Criar a VM

No Portal Magalu Cloud, crie uma VM Linux com uma distribuição Ubuntu LTS disponível no catálogo. Como ponto de partida para fazer o build e executar o site, use 2 vCPUs, 4 GB de memória e um disco de 30 GB; confira o consumo no painel de créditos antes de confirmar. A região br-se1 é uma opção inicial para um site voltado ao Brasil.

Crie ou associe uma chave SSH. Reserve um IPv4 público e associe-o à VM para manter o endereço estável para o DNS. A documentação da MGC permite reservar e associar o IP pela área Network.

No Security Group da VM, configure estas regras de entrada:

| Protocolo/porta | Origem | Uso |
| --- | --- | --- |
| TCP 22 | Seu IP público, com máscara /32 | Administração SSH |
| TCP 80 | 0.0.0.0/0 | HTTP e validação automática do certificado |
| TCP 443 | 0.0.0.0/0 | HTTPS do site |

Não abra a porta 3000 para a Internet: ela fica acessível apenas entre os serviços Docker. Mantenha SSH limitado ao seu IP.

## 2. Instalar Docker e obter o projeto

Instale o Docker Engine e o plugin Docker Compose seguindo as instruções oficiais para Ubuntu. Depois, conecte-se por SSH e clone o repositório em uma pasta como /opt/lucasverri-portfolio. Se o repositório for privado, configure uma chave de deploy no servidor; não coloque um token dentro do comando de clone.

Na raiz clonada, crie o arquivo de produção:

~~~bash
cp .env.production.example .env.production
nano .env.production
~~~

Preencha os valores reais:

~~~dotenv
RESEND_API_KEY=re_sua_chave_real
CONTACT_FROM_EMAIL="Lucas Verri <portfolio@send.lucasverri.dev>"
CONTACT_TO_EMAIL=lucasf.verri@gmail.com
~~~

O .gitignore já exclui arquivos .env*. Não coloque a chave do Resend no repositório, no Dockerfile nem em mensagens.

## 3. Configurar o DNS da GoDaddy

Confirme qual provedor gerencia os nameservers do domínio. Se forem os nameservers padrão da GoDaddy, abra Domínios > lucasverri.dev > DNS. Se você já apontou os nameservers para outro serviço, crie os registros nesse serviço.

Depois que o IPv4 reservado da VM estiver disponível, crie ou ajuste:

| Tipo | Nome | Valor |
| --- | --- | --- |
| A | @ | IPv4 público reservado da VM |
| CNAME | www | lucasverri.dev |

Remova apenas registros conflitantes para @ ou www. Preserve registros de email e outros serviços que você já usa. Não crie um registro AAAA para o site até configurar e testar o acesso IPv6 da VM e do Docker.

O DNS pode levar um tempo para propagar. Antes de iniciar o Caddy, confirme que lucasverri.dev e www.lucasverri.dev resolvem para o IP da VM. O Caddy usa esses nomes para solicitar certificados públicos.

## 4. Verificar o domínio de envio no Resend

No Resend, adicione send.lucasverri.dev como domínio de envio. Copie para a zona DNS da GoDaddy cada registro que o Resend mostrar, incluindo nome, tipo, valor e prioridade. Os valores dependem da configuração apresentada na conta; use os registros exibidos no painel. Depois, espere a verificação ficar concluída.

Usar um subdomínio próprio separa o envio do domínio principal. A variável CONTACT_FROM_EMAIL já está preparada para portfolio@send.lucasverri.dev.

## 5. Subir e conferir

Com o DNS propagado e as três variáveis do Resend preenchidas, execute na raiz do repositório:

~~~bash
sudo docker compose up -d --build
sudo docker compose ps
sudo docker compose logs -f caddy
~~~

O Caddy publica lucasverri.dev em HTTPS, redireciona www.lucasverri.dev para o domínio principal e renova os certificados. O Compose mantém os dados de certificados em volumes persistentes.

Abra https://lucasverri.dev, teste as versões em inglês e português e envie uma mensagem de teste pelo formulário. Se o certificado ainda não for emitido, confira a resolução dos dois nomes e as regras de entrada TCP 80 e 443.

Para publicar uma atualização depois do primeiro deploy:

~~~bash
git pull
sudo docker compose up -d --build
~~~

Para consultar os registros da aplicação:

~~~bash
sudo docker compose logs --tail=100 app
~~~

## Referências

- [Criar uma VM Linux na Magalu Cloud](https://docs.magalu.cloud/docs/computing/virtual-machine/how-to/create-instances/create-instance)
- [Regras de Security Group na Magalu Cloud](https://help.magalu.cloud/hc/pt-br/articles/14734247665819-Como-come%C3%A7ar)
- [Reservar e associar IPv4 público na Magalu Cloud](https://docs.magalu.cloud/docs/network/how-to/reserve-public-ip)
- [Instalar Docker Engine no Ubuntu](https://docs.docker.com/engine/install/ubuntu/)
- [Adicionar um registro A na GoDaddy](https://www.godaddy.com/en-ca/help/add-an-a-record-19238)
- [Domínios verificados no Resend](https://resend.com/docs/dashboard/domains/introduction)
- [HTTPS automático no Caddy](https://caddyserver.com/docs/automatic-https)
- [Deploy e self-hosting no Next.js](https://nextjs.org/docs/app/guides/self-hosting)
