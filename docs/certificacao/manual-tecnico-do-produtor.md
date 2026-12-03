# Micate Factura — Manual Técnico do Produtor de Software

> **Fase 9** · Documento de suporte à certificação na AGT (art. 22.º n.º 3 do DP 71/25)
> Requisito legal: documentação técnica disponível para a AGT (funcionalidades, ciclos operativos, controlos, modelo de dados).

---

## 1. Identificação do software

| Campo | Valor |
|---|---|
| Nome do produto | Micate Factura |
| Produtor | [NIF e denominação do produtor — preencher] |
| Versão | 1.0.0 |
| Tecnologia | Node.js 22 · NestJS 12 · PostgreSQL · Prisma 7 |
| `softwareValidationNumber` | [atribuído pela AGT na certificação] |

## 2. Funcionalidades asseguradas

| Módulo | Funcionalidades |
|---|---|
| **billing** (motor fiscal) | Emissão de documentos (FT, FR, TV, RC, RG, NC, ND, FG, FA, AF), numeração sequencial por séries AGT, cálculo de IVA (14%, isenções com norma legal), assinatura JWS RS256 (software/documento/pedido), encadeamento de hash, QR Code (Model 2 v4), submissão ao SIGT, validação posterior (V/I/P), modo contingência, bloqueio aos 60 dias, SAF-T(AO) |
| **sales** (POS) | Vendas com linhas, descontos, métodos de pagamento, cálculo de troco, cancelamento, associação a operadores |
| **catalog** | Produtos (ProductCode SAF-T), categorias, unidade de medida (SAF-T), tipo de produto (M/P/A/S/T/B), códigos de barras, preços |
| **stock** | Entradas/saídas, ajustes por contagem (inventário), stock mínimo com alertas, histórico imutável com `referenceId` |
| **cash** | Abertura/fecho de caixa, despesas, receitas, sangrias, resumo financeiro, lucro bruto estimado |
| **users/profiles** | Autenticação (scrypt timing-safe), RBAC por permissões, recuperação de palavra-passe, trilho de auditoria |
| **reporting** | Dashboard de vendas, produtos mais vendidos, desempenho de operadores, stock, facturação, exportação CSV |

## 3. Ciclos operativos

1. **Venda**: `POST /sales` → validação de stock e preços → `SaleRegistered` (outbox transaccional) → baixa de stock (`SaleStockHandler`) → entrada de caixa (`SaleCashHandler`) → **emissão de factura automática** (`SaleInvoiceHandler` → `IssueDocument`).
2. **Emissão fiscal**: validação do art. 10.º → impostos → alocação de série AGT → assinatura JWS → hash encadeado → persistência imutável.
3. **Comunicação AGT**: `AgtSubmissionProcessor` (cron 1 min) → `registarFactura` (lote ≤ 30) → `obterEstado` (polling) → estados V/I/P → correcções (`documentStatus=C` + `rejectedDocumentNo`).
4. **Contingência**: falha de comunicação → modo CONTINGENCY (reenvio automático) → bloqueio após 60 dias (art. 17.º n.º 5).

## 4. Controlos e auditabilidade (art. 22.º do DP 71/25)

| Requisito | Implementação |
|---|---|
| Gestão de acesso | RBAC (`@nestjs/authorization`), guard global de autenticação |
| Detecção de alterações | Documentos imutáveis + cadeia de hash SHA-256 (anterior + campos canónicos) |
| Cópias de segurança | Backups PostgreSQL (política operacional) |
| Acessibilidade AGT | Exportação SAF-T(AO) e JSON via API |
| Regras de validação | Validação de todos os pedidos (class-validator) + regras do art. 10.º à emissão |
| Histórico | `audit_logs` (eventos de domínio via outbox + acções de autenticação) |

## 5. Modelo de dados (resumo)

`users`, `profiles`, `password_resets`, `companies`, `establishments`, `products`, `categories`, `stock_items`, `stock_movements`, `sales`, `sale_lines`, `fiscal_series`, `fiscal_documents`, `fiscal_document_lines`, `cash_registers`, `cash_movements`, `audit_logs`, `outbox_events` — DDL completo em `prisma/migrations/`.

## 6. Serviços AGT implementados (DE 683/25, Anexo III)

| Serviço | Endpoint | Estado |
|---|---|---|
| `registarFactura` | `POST /sigt/fe/v1/registarFactura` | ✅ implementado |
| `obterEstado` | `POST /sigt/fe/v1/obterEstado` | ✅ |
| `listarFacturas` | `POST /sigt/fe/v1/listarFacturas` | ⬜ (via consulta local; disponível no gateway) |
| `consultarFactura` | `POST /sigt/fe/v1/consultarFactura` | ⬜ (idem) |
| `solicitarSerie` | `POST /sigt/fe/v1/solicitarSerie` | ✅ |
| `listarSeries` | `POST /sigt/fe/v1/listarSeries` | ⬜ (séries locais completas) |
| `validarDocumento` | `POST /sigt/fe/v1/validarDocumento` | ⬜ (fase de compras) |

## 7. Variáveis de ambiente

Ver `.env.example` — inclui `AGT_BASE_URL`, `AGT_USERNAME/PASSWORD`, `AGT_PRODUCER_PRIVATE_KEY`, `AGT_ISSUER_PRIVATE_KEY`, `AGT_SOFTWARE_VALIDATION_NUMBER`.

## 8. Endpoints públicos (API)

Documentação completa por módulo em `docs/arquitectura/` e nos `index.ts` de cada módulo (`src/modules/*/index.ts`).
