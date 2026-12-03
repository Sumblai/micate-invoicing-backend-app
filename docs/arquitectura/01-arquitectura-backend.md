# Micate Factura — Arquitectura do Backend

> **Fase 2** · Arquitectura técnica do backend (NestJS + PostgreSQL + Prisma)
> Princípios: **Clean Architecture** · **Orientação a Eventos** · **SOLID** · Sem testes unitários/integração (decisão do projecto)

---

## 1. Visão geral

```
┌────────────────────────────────────────────────────────────────────┐
│  PRESENTATION   │  Controllers HTTP · DTOs · Guards · Interceptors │
├─────────────────┼──────────────────────────────────────────────────┤
│  APPLICATION    │  Use Cases (Commands/Queries) · Ports · DTOs     │
│                 │  Orquestração de transacções · Publicação de     │
│                 │  eventos de domínio                              │
├─────────────────┼──────────────────────────────────────────────────┤
│  DOMAIN         │  Entidades · Value Objects · Regras de negócio   │
│                 │  Domain Events · Interfaces de repositórios      │
├─────────────────┼──────────────────────────────────────────────────┤
│  INFRASTRUCTURE │  Prisma (repositórios) · Cliente AGT · JWS/QR    │
│                 │  Event Bus · Outbox · SAF-T · Ficheiros · Auth   │
└────────────────────────────────────────────────────────────────────┘
         ▲  dependências apontam para dentro (Dependency Rule)
```

**Regra de dependência**: `domain` não depende de nada; `application` depende só de `domain`; `infrastructure` e `presentation` implementam portas definidas em `application`/`domain`. Nunca o contrário.

## 2. Estrutura de pastas (padrão por módulo)

```
src/
├── core/                          # Núcleo partilhado (sem lógica de negócio)
│   ├── domain/
│   │   ├── entity.base.ts         # Entity, AggregateRoot, DomainEvent
│   │   ├── value-object.base.ts
│   │   └── identifiers.ts         # Tipos-branded (Id, Nif, DocumentNo…)
│   ├── application/
│   │   ├── use-case.ts            # Interface UseCase<TRequest, TResult>
│   │   └── ports/                 # Clock, IdGenerator, EventBus, UnitOfWork…
│   └── infrastructure/
│       ├── event-bus/             # Adaptação @nestjs/event-emitter
│       ├── outbox/                # Transactional Outbox (padrão)
│       └── persistence/           # PrismaService, transacções
│
├── modules/
│   ├── admin/                     # Empresa, estabelecimentos, configuração
│   │   ├── domain/
│   │   ├── application/           # use-cases/, dto/, ports/
│   │   ├── infrastructure/        # prisma/, adapters/
│   │   └── presentation/          # controllers/, http-dto/
│   ├── identity/                  # Auth, utilizadores, perfis, RBAC, auditoria
│   ├── catalog/                   # Produtos, categorias, unidades, códigos
│   ├── stock/                     # Movimentações, ajustes, inventário
│   ├── sales/                     # Vendas, carrinho/POS, descontos, pagamentos
│   ├── billing/                   # ★ Motor fiscal: documentos, séries, impostos,
│   │                              #   assinaturas JWS, QR, AGT, contingência, SAF-T
│   ├── cash/                      # Caixa, abertura/fecho, despesas, receitas
│   └── reporting/                 # Dashboard, relatórios, exportações
│
└── main.ts
```

Cada módulo segue o mesmo microssistema de camadas — **o domain não importa Prisma nem NestJS HTTP**.

## 3. Orientação a eventos

### 3.1 Eventos de domínio (internos, dentro da transacção)
As agregações publicam eventos ao mudar de estado. Exemplos:

| Evento | Origem | Consumidores |
|---|---|---|
| `VendaRegistrada` | sales | billing (emitir documento), stock (baixar stock), cash (registar pagamento) |
| `DocumentoFiscalEmitido` | billing | sales (associar), reporting |
| `DocumentoSubmetidoAGT` | billing | — (rastreabilidade) |
| `DocumentoValidadoAGT` / `DocumentoRejeitadoAGT` | billing | sales, reporting, alertas |
| `DocumentoEmitidoContingencia` | billing | alertas, fila de reenvio |
| `StockAjustado` / `StockBaixoDetectado` | stock | alertas |
| `CaixaFechado` | cash | reporting |
| `SerieExaurida` | billing | bloqueio de emissão, alertas |

### 3.2 Padrão Transactional Outbox
- Os eventos são gravados na tabela `outbox_events` **na mesma transacção** do agregado (garantia de consistência).
- Um dispatcher (poller) publica-os no event bus interno (`@nestjs/event-emitter`) e marca como publicados.
- Consome-se com handlers idempotentes (tabela `processed_events` ou chave natural).

### 3.3 Porquê eventos
- Desacoplamento entre venda → facturação → stock → caixa (S — SRP, D — DIP);
- Auditoria natural (histórico de eventos = trilho fiscal, requisito art. 22.º);
- Base para workers assíncronos: polling `obterEstado`, reenvio em contingência, geração de SAF-T.

## 4. Módulo `billing` — núcleo fiscal (Fase 6)

Componentes internos (Clean Architecture):

| Componente | Papel | Requisitos da matriz |
|---|---|---|
| `DocumentoFiscal` (aggregate) | Ciclo de vida do documento (rascunho → emitido → submetido → validado/rejeitado; contingência; anulado/rectificado). **Imutável após emissão** | A-*, B-*, C-*, F-02, G-03 |
| `SerieDocumental` (entity) | Séries geradas pela AGT (`solicitarSerie`), contadores sequenciais, `establishmentNumber`, estado (activa/usada/fechada) | B-02, D-06, D-07, I-02 |
| `MotorImpostos` (domain service) | IVA/IS/IEC/retenções; isenções com código + norma legal | B-05, B-06, B-10 |
| `AssinadorJws` (port → infra) | 3 assinaturas RS256: software (chave produtor), documento (chave emissor), pedido | D-03..D-05 |
| `AgtsClient` (port → infra) | 7 serviços REST (HML/PROD), Basic Auth, lotes ≤ 30, `schemaVersion`, catálogo de erros | D-02, D-09, D-11, E-03 |
| `ValidadorEstadoAGT` (worker) | Polling `obterEstado` até `V`/`I`/`P`; dispara `DocumentoValidadoAGT`/`DocumentoRejeitadoAGT`; fluxo de correcção (`documentStatus=C`) | D-09, D-10, C-04 |
| `ModoContingencia` (domain service) | Detecção de falha, fila offline persistente, menção de contingência, reenvio, **bloqueio aos 60 dias** | E-01..E-06 |
| `GeradorQr` (infra) | QR Model 2 v4, EC M, PNG 350×350, URL `portaldocontribuinte.../consultar-fe?documentNo` | B-09 |
| `GeradorSaft` (infra) | SAF-T (AO) XSD 1.01_01: facturação (opcional), inventário (15/02), contabilidade (10/04) | H-01..H-06 |
| `ValidadorRequisitos` (domain) | Validação do art. 10.º antes de emitir (bloqueia emissão se faltar preço/NIF/endereço/nome/software) | B-*, I-03, I-04 |
| `ControladorPrazos` (domain) | 5.º dia útil; alertas; valor ≥ Kz 25M | A-02, D-14, I-06 |

**Fluxo de emissão (venda no POS):**
```
POS → VendaRegistrada (evento)
  → billing: monta DocumentoFiscal (valida art. 10.º, calcula impostos,
     atribui nº da série AGT, assina JWS, gera hash/QR)
  → regista + outbox (1 transacção)
  → worker: registarFactura (lote ≤ 30) → requestID
  → worker: obterEstado → V | I | P
       V → DocumentoValidadoAGT
       I → DocumentoRejeitadoAGT → correcção (documentStatus=C)
       P → alerta (atraso > 24h)
  → (em falha de comunicação) fila de contingência + reenvio
```

## 5. Aplicação de SOLID — decisões concretas

| Princípio | Como se aplica |
|---|---|
| **S**ingle Responsibility | 1 agregado = 1 responsabilidade; workers separados por preocupação (validação, reenvio, SAF-T) |
| **O**pen/Closed | Impostos, tipos de documento e validadores por **estratégia/registry** (novo tipo de documento = novo handler, sem alterar o core) |
| **L**iskov Substitution | Portas (`AgtsClient`, `AssinadorJws`, `Clock`) com implementações substituíveis (HML/PROD, mock) |
| **I**nterface Segregation | Portas pequenas: `SerieRepository`, `DocumentoFiscalRepository`, `EstadoAgtReader` em vez de "God repository" |
| **D**ependency Inversion | Domain/application definem interfaces; infra injeta implementações via Nest DI (tokens de injeção) |

Outras regras de qualidade:
- **Sem lógica em controllers** — apenas tradução HTTP ↔ use cases.
- **Value Objects** para `Nif`, `Money` (decimal, sem floats), `DocumentNo`, `TaxRegistrationNumber`.
- **Imutabilidade de documentos fiscais**: nenhum `UPDATE` de conteúdo após emissão — apenas novos documentos (NC/ND/correcções) — requisito legal F-02/G-03.
- **Trilho de auditoria**: todos os use cases alteradores gravam `audit_log` (quem, o quê, quando, antes/depois).

## 6. Stack técnica

| Camada | Tecnologia | Justificação |
|---|---|---|
| Framework | NestJS 12 (ESM) | Projecto já inicializado |
| Persistência | PostgreSQL + Prisma 7 (`@prisma/adapter-pg`) | Definido no plano |
| Validação | Standard Schema (Zod) via `@Body({ schema })` | Validar tudo antes de chegar ao domínio |
| Eventos | `@nestjs/event-emitter` + Outbox (custom) | Orientação a eventos com garantias |
| Assinaturas | Node `crypto` (RS256 JWS) ou `jose` | Requisito AGT |
| Jobs | `@nestjs/schedule` + fila própria (ou BullMQ se necessário) | Polling AGT, reenvios, SAF-T |
| Config | `@nestjs/config` + validação de env | Endpoints HML/PROD, chaves |
| Auditoria/Logs | `@nestjs/observe` (já instalado) + audit_log em BD | Observabilidade + art. 22.º |

## 7. Mapa de fases → módulos do backend

| Fase do plano | Módulos a construir | Entrega |
|---|---|---|
| 2 — Arquitectura | `core/` + estrutura + outbox + Prisma schema base | Base técnica |
| 3 — Administração | `admin`, `identity` | Auth, RBAC, empresa/estabelecimentos, auditoria |
| 4 — Produtos e stock | `catalog`, `stock` | Produtos, preços, movimentações, inventário |
| 5 — Vendas/POS | `sales` | Vendas, carrinho, descontos, pagamentos |
| 6 — Motor fiscal ★ | `billing` | Documentos, séries, JWS, AGT, contingência, SAF-T, QR |
| 7 — Caixa/financeiro | `cash` | Abertura/fecho, despesas, receitas, lucro bruto |
| 8 — Dashboard/relatórios | ` reporting` | KPIs, relatórios, exportação PDF/Excel |
| 9 — Certificação | `billing` (certificação) + docs | Homologação AGT, manuais, documentação do produtor |

## 8. Convenções

- Imports relativos terminam em `.js` (projecto ESM); testes Jest (`npm test`) — **sem testes unitários/integração por decisão do projecto**; validação via lint (`npm run lint`) e typecheck.
- Nomenclatura em **Português** no domínio (entidades, eventos, use cases) — alinhada com o negócio e a lei; infra técnica pode ser em inglês.
- Migrations Prisma versionadas (`pnpm exec prisma migrate dev`); nunca alterar migrations aplicadas.
