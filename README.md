# 🟦 Alliance — Aplicativo de Controle Financeiro Inteligente

O **Alliance** é um aplicativo de controle financeiro projetado para ser **completo**, **simples** e **intuitivo**.  
Ele ajuda usuários a registrar entradas e saídas, acompanhar metas financeiras, analisar gastos e até criar objetivos compartilhados com outras pessoas — tudo em um só lugar.

---

## 📚 Índice
- [Visão Geral](#visão-geral)
- [Funcionalidades](#funcionalidades)
- [Integração com Cartões](#integração-com-cartões)
- [Metas Financeiras](#metas-financeiras)
- [Metas Compartilhadas](#metas-compartilhadas)
- [Análises Financeiras](#análises-financeiras)
- [Dependências e segurança](#dependências-e-segurança)


---

## 🔍 Visão Geral
O Alliance tem como objetivo tornar o controle financeiro algo fácil e visual.  
O usuário pode:

- Registrar entradas (salário, freelance, rendimentos etc.)
- Planejar quanto deseja gastar e quanto deseja guardar
- Criar metas financeiras
- Compartilhar metas com outra pessoa
- Acompanhar relatórios simples e diretos

Tudo isso sem burocracia, sem complexidade e com uma experiência agradável.

---

## ✅ Funcionalidades

### 📥 **Entradas de Dinheiro**
- Cadastro de entrada com valor e categoria.
- Categorias personalizáveis (salário, freelance, gorjetas...).
- Definição de planejamento:  
  - % que deseja gastar  
  - % que deseja guardar  
- O app calcula automaticamente o planejamento mensal.

---

### 📤 **Saídas de Dinheiro**
- Registro simples de gastos.
- Categorias personalizáveis (contas de casa, lazer, alimentação etc.)
- Comparação: **planejado vs. realizado**
- Avisos quando o usuário ultrapassa o limite planejado.

---

## 🎯 Metas Financeiras

O usuário pode criar metas como:

- Comprar um carro
- Viagem
- Casamento
- Fundo de emergência
- Comprar equipamentos

Em cada meta é possível:

- Registrar valores que está guardando
- Acompanhar o progresso em tempo real
- Ver valor total, quanto falta e porcentagem completa

Tudo sem movimentar dinheiro real — é um cofrinho virtual.

---

## 🤝 Metas Compartilhadas

Metas podem ser colaborativas!

- Convide outra pessoa (ex.: parceiro(a))
- Cada um registra suas contribuições
- Visualização clara de quanto cada um ajudou
- Transparência total na evolução da meta

Perfeito para metas como **casamento**, **viagem em dupla**, **projetos conjuntos**, etc.

---

## 📊 Análises Financeiras

O Alliance traz um painel de análise simples:

- Entradas totais do mês
- Saídas totais
- Quanto foi guardado
- Planejado vs. realizado
- Gráficos por categoria
- Comparação com meses anteriores
- Evolução das metas

Tudo de forma visual, rápida e fácil de entender.

## 🧩 Diagrama de classes do domínio

O diagrama das classes `User` e `Person` é gerado pela CLI TsUML2 com `cd api && npm run uml:domain`. O pipeline também gera o SVG e o publica como artefato da execução.

![Diagrama UML das classes de domínio](docs/diagrams/domain-classes.svg)

## 🔎 Code smells

A análise de code smells da API usa SonarJS integrado ao ESLint. Execute `cd api && npm run code-smell-check`; o mesmo comando é executado no pipeline. As regras selecionadas verificam strings duplicadas, uso desnecessário de `void`, comparações entre tipos incompatíveis e expressões regulares com risco de backtracking excessivo.

## 🔐 Dependências e segurança

- O Dependabot verifica semanalmente as dependências npm de `api/` e as GitHub Actions. Ele abre pull requests com atualizações, agrupando versões minor e patch.
- O workflow OWASP Dependency-Check verifica vulnerabilidades conhecidas ao abrir pull requests, ao enviar alterações para `main` ou `develop` e toda segunda-feira. O scan falha para achados com CVSS 7 ou superior; o relatório HTML fica disponível como artefato da execução em Actions.
- Para conferir atualizações localmente, execute `cd api && npm outdated`. Para atualizar uma dependência dentro dos limites de versão já definidos, use `npm update nome-do-pacote`, revise `package.json` e `package-lock.json` e rode `npm run lint`, `npm run typecheck`, `npm test` e `npm run build`.
- Para considerar uma nova versão major, atualize explicitamente o pacote com `npm install nome-do-pacote@latest`, revise mudanças incompatíveis e rode as mesmas verificações antes de aceitar o pull request.

## 🔒 API pública com Caddy, DuckDNS e HTTPS

A API pode ser executada atrás do Caddy com Docker Compose. O Caddy encaminha as requisições para a API na rede interna e gerencia automaticamente o certificado Let's Encrypt e os redirecionamentos HTTP para HTTPS. O domínio `alliance-api.duckdns.org` é atualizado manualmente no painel DuckDNS ou pelo atualizador opcional do Compose.

1. Crie `alliance-api.duckdns.org` na sua conta DuckDNS.
2. Copie `.env.example` para `.env`, substitua os valores de exemplo e gere segredos diferentes para senha do banco, `PASSWORD_PEPPER`, `SECRET_KEY_JWT` e `SECRET_REFRESH_KEY_JWT`. Proteja o arquivo com `chmod 600 .env`; não o envie ao Git.
3. No roteador do servidor, encaminhe as portas TCP 80 e 443 (e UDP 443 para HTTP/3) ao host Docker. O firewall do host/provedor também deve permitir essas portas.
4. Execute `docker compose up -d --build` na raiz do repositório. Confira `docker compose logs -f caddy api` e teste `https://alliance-api.duckdns.org/health`.

Para manter o endereço atualizado quando o IPv4 público mudar, copie o token da sua conta DuckDNS para `DUCKDNS_TOKEN` no `.env` e execute `docker compose --profile duckdns up -d duckdns`. O token não é necessário para emitir o primeiro certificado quando o registro DNS já aponta para o servidor.

O Caddy emite e renova o certificado automaticamente quando o domínio resolve para esse host e a validação ACME consegue alcançá-lo. A validação HTTP-01 do Let's Encrypt exige acesso público à porta 80; a porta 443 também precisa estar liberada para servir HTTPS. O atualizador opcional do DuckDNS consulta o IPv4 detectado a cada cinco minutos. Esta configuração usa `NODE_ENV=development` porque o projeto ainda usa a sincronização automática do TypeORM e não tem migrações iniciais versionadas; prepare migrações antes de usar um banco de produção.

## 🧹 Padrão de formatação

- Os arquivos TypeScript da API seguem o Prettier, com indentação por tab e largura visual de 4 colunas.
- Para formatar o código localmente, execute `cd api && npm run format`.
- Para verificar a formatação sem alterar arquivos, execute `cd api && npm run format:check`. Essa verificação também roda no pipeline de CI.

## 🧱 Conformidade das camadas da API

A arquitetura da API, as pastas/classes e as dependências permitidas estão descritas em [`docs/architecture/application-layers.md`](docs/architecture/application-layers.md). Para detectar dependências entre camadas que violam essas regras, execute `cd api && npm run architecture:check`; o mesmo comando roda no pipeline de CI e falha quando encontra uma violação.

---

## 🚧 Status do Projeto
📌 **Em fase de planejamento e documentação.**  
Este repositório será atualizado conforme o desenvolvimento avance.
