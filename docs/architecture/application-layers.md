# Camadas da API

O código da API fica em `api/src`. As camadas abaixo descrevem a responsabilidade de cada pasta e as dependências entre elas. A direção do fluxo principal é `routes → controllers → services → repositories → configs`.

| Camada | Pastas e exemplos | Responsabilidade | Dependências permitidas |
| --- | --- | --- | --- |
| Inicialização | `server.ts`, `app.ts` | Inicia o Express, configura middleware global e monta as rotas. | `routes`, configurações, erros e mapeadores globais. |
| Entrega HTTP | `routes/`, `controllers/`, `middleware/` | Declara endpoints, autentica requisições e converte entrada/saída HTTP. Exemplos: `user.route.ts`, `UserController`, `AuthMiddleware`. | Rotas usam controllers e middleware; controllers usam services, DTOs e mappers; middleware usa services e erros. |
| Aplicação | `services/` | Executa os casos de uso e coordena validação, domínio e persistência. Exemplos: `UserService`, `RegistrationService`, `SecurityService`. | `repositories`, `models`, `dtos`, `interfaces`, `utils` e `errors`. Não depende de HTTP nem de configuração de banco. |
| Persistência | `repositories/`, `configs/data-base.ts`, `configs/mongo-data-base.ts` | Implementa acesso a PostgreSQL e MongoDB e configura conexões. Exemplos: `UserRepository`, `PersonRepository`, `InviteRepository`. | Repositories usam configurações e modelos/interfaces. Não dependem de services ou da camada HTTP. |
| Domínio | `models/` | Mantém entidades e regras de validação do domínio. Exemplos: `User`, `Person`. | Outros models e erros compartilhados. Não depende de services, repositories, HTTP, configuração ou DTOs. |
| Transporte e conversão | `dtos/`, `interfaces/`, `mappers/` | Define formatos de dados e converte entidades em respostas. Exemplos: `CreateUserDTO`, `UserInterface`, `UserMapper`. | DTOs e interfaces podem se compor; mappers usam models, interfaces e outros mappers. |
| Compartilhados | `errors/`, `utils/` | Erros da aplicação, conversões de erro e validações reutilizáveis. | Bibliotecas externas e tipos/interfaces compartilhados; não dependem de camadas superiores. |
| Ferramentas de manutenção | `configs/scripts/` | Scripts de seed e limpeza executados manualmente. | Podem orquestrar serviços, models e configurações como ponto de entrada de manutenção. |

Os testes em `tests/` são consumidores das camadas da aplicação e ficam fora das regras de dependência de produção. A configuração executável em `api/.dependency-cruiser.cjs` impede dependências de camadas inferiores para camadas superiores. Rode `cd api && npm run architecture:check` para verificar essas regras.
