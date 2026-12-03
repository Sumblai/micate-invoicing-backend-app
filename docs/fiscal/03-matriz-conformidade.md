# Micate Factura — Matriz de Conformidade AGT

> **Fase 1** · Matriz de conformidade legal → requisitos do sistema
> Como ler: cada linha é um requisito legal, o módulo do backend que o implementa, a fase do plano onde é construído e o estado de implementação.
> Estado: ⬜ Por fazer · 🟡 Em análise · ✅ Implementado

---

## A. Emissão de documentos

| ID | Requisito legal | Fonte | Requisito de sistema | Módulo | Fase | Estado |
|---|---|---|---|---|---|---|
| A-01 | Emissão obrigatória em todas as transmissões/prestações | DP 71/25, art. 4.º | Toda a venda no POS gera documento fiscal; não existe fluxo de venda sem documento | Vendas/POS + Fiscal | 5–6 | ⬜ |
| A-02 | Prazo de emissão: 5.º dia útil após a operação | DP 71/25, art. 8.º n.º 1 | Registo de data/hora da operação; alertas de documentos pendentes de emissão | Fiscal | 6 | ⬜ |
| A-03 | Factura Global (mensal) com documentos de suporte associados | DP 71/25, art. 8.º n.º 2–3 | Suporte a `FG` com referências a guias/notas de remessa | Fiscal | 6 | ⬜ |
| A-04 | Recibo obrigatório em pagamentos (parciais/totais) | DP 71/25, art. 6.º | Emissão de `RC`/`RG` com impostos retidos/repercutidos | Fiscal + Caixa | 6–7 | ⬜ |
| A-05 | Talões de venda com elementos obrigatórios (B2C) | DP 71/25, art. 5.º n.º 3 | Tipo `TV` com dados obrigatórios e numeração sequencial | Fiscal | 6 | ⬜ |
| A-06 | Menções «original» e «2.ª via, em conformidade com a original» | DP 71/25, art. 7.º n.os 4–5 | Marcação automática em impressão/reimpressão | Fiscal (impressão) | 6 | ⬜ |
| A-07 | Redacção em língua portuguesa | DP 71/25, art. 10.º n.º 1 h) | Templates de documento em PT | Fiscal (impressão) | 6 | ⬜ |
| A-08 | Preço em Kz com estipulação por extenso | DP 71/25, art. 10.º n.º 1 d) | Utilitário de valor por extenso no template | Fiscal (impressão) | 6 | ⬜ |
| A-09 | Menção «Auto-Facturação» e numeração própria | DP 71/25, art. 12.º | Suporte a `AF` com série distinta | Fiscal | 6 | ⬜ |
| A-10 | Menção «Repasse de Despesas» | DP 71/25, art. 4.º n.º 8 | Campo de menção no documento | Fiscal | 6 | ⬜ |

## B. Conteúdo obrigatório da factura (art. 10.º)

| ID | Requisito legal | Fonte | Requisito de sistema | Módulo | Fase | Estado |
|---|---|---|---|---|---|---|
| B-01 | Nome/NIF/sede do fornecedor e adquirente | art. 10.º a) | Dados fiscais da empresa + cadastro de clientes com NIF (validação de formato 10–15 dígitos) | Admin + Clientes | 3 | ⬜ |
| B-02 | Numeração sequencial e cronológica por tipo/ano, séries identificadas | art. 10.º b) | Gerador de numeração com séries AGT, sem saltos, sem zeros à esquerda | Fiscal (séries) | 6 | ⬜ |
| B-03 | Discriminação de bens/serviços e quantidades | art. 10.º c) | Linhas de documento com produto, quantidade, unidade | Produtos + Fiscal | 4–6 | ⬜ |
| B-04 | Preço unitário e total em moeda nacional | art. 10.º d) | Cálculo decimal (sem float); moeda AOA | Fiscal | 6 | ⬜ |
| B-05 | Taxas de imposto e montantes (IVA, IS, IEC…) | art. 10.º e) | Motor de impostos com taxas configuráveis e resumo fiscal por documento | Fiscal (impostos) | 6 | ⬜ |
| B-06 | Motivo + norma legal de não liquidação (isenções) | art. 10.º f) | `taxExemptionCode` + `taxExemptionReason` obrigatórios em isenções | Fiscal | 6 | ⬜ |
| B-07 | Data, hora e local da disponibilização dos bens | art. 10.º g) | `taxPointDate` + hora + estabelecimento | Fiscal | 6 | ⬜ |
| B-08 | Data de emissão | art. 10.º i) | `documentDate` | Fiscal | 6 | ⬜ |
| B-09 | Identificação do software validado, código hash e nº de certificação | art. 10.º j) | `softwareValidationNumber` + hash/JWS do documento impresso | Fiscal (integridade) | 6 | ⬜ |
| B-10 | Separação de linhas com taxas de imposto diferentes | art. 10.º n.º 2 | Agrupamento de linhas por taxa no resumo | Fiscal | 6 | ⬜ |

## C. Rectificação, anulação e manifestação do destinatário

| ID | Requisito legal | Fonte | Requisito de sistema | Módulo | Fase | Estado |
|---|---|---|---|---|---|---|
| C-01 | Anulação/rectificação por nota de crédito com motivo | art. 8.º n.os 4–5 | Emissão de `NC` com motivo, expressão «anulação»/«rectificação» e referência ao documento | Fiscal | 6 | ⬜ |
| C-02 | Prova de conhecimento do adquirente | art. 8.º n.º 6; art. 21.º | Registo da manifestação (electrónica/carimbo/assinatura); `validarDocumento` como adquirente | Fiscal | 6 | ⬜ |
| C-03 | Anulação sem NC (correcção de identificação do adquirente) | art. 8.º n.os 8–9 | Funcionalidade de anulação/correção no software com trilho de auditoria | Fiscal | 6 | ⬜ |
| C-04 | Correcção de documento rejeitado pela AGT | DE 683/25 Anexo I | `documentStatus = "C"` + `rejectedDocumentNo`; verificação de rejeição no histórico | Fiscal + AGT | 6 | ⬜ |
| C-05 | Regularização de facturas de adiantamento por NC | art. 8.º n.º 10 | Fluxo `FA` → `NC` | Fiscal | 6 | ⬜ |

## D. Facturação electrónica e comunicação com a AGT

| ID | Requisito legal | Fonte | Requisito de sistema | Módulo | Fase | Estado |
|---|---|---|---|---|---|---|
| D-01 | Software certificado pela AGT | art. 17.º n.os 2–3 | Processo de certificação do produtor + `softwareValidationNumber` | Fiscal (certificação) | 6/9 | ⬜ |
| D-02 | Transmissão em tempo real ao SIGT | art. 17.º n.º 1 | Cliente REST `registarFactura` imediato após emissão (lotes ≤ 30) | Fiscal (AGT client) | 6 | ⬜ |
| D-03 | Assinatura JWS RS256 — software (chave do produtor) | DE 683/25 Anexo I | Módulo de assinatura com gestão segura de chaves | Fiscal (assinaturas) | 6 | ⬜ |
| D-04 | Assinatura JWS RS256 — documento (chave do emissor) | DE 683/25 Anexo I | Assinatura sobre os 8 campos canónicos do documento | Fiscal (assinaturas) | 6 | ⬜ |
| D-05 | Assinatura JWS dos pedidos de serviço (`jwsSignature`) | DE 683/25 Anexo I/III | Assinatura por tipo de pedido | Fiscal (AGT client) | 6 | ⬜ |
| D-06 | Séries geradas pela AGT (`solicitarSerie`/`listarSeries`) | DE 683/25 art. 4.º | Gestão de séries sincronizada com a AGT; bloqueio de emissão sem série válida | Fiscal (séries) | 6 | ⬜ |
| D-07 | Comunicar séries usadas e não usadas | DP 71/25 art. 24.º c) | Relatório/comunicação de séries | Fiscal | 6 | ⬜ |
| D-08 | Registo de estabelecimentos e softwares por estabelecimento | art. 24.º a)–b) | Multi-estabelecimento com `establishmentNumber` | Admin | 3 | ⬜ |
| D-09 | Monitorização de validação (`obterEstado`) até estado final | DE 683/25 Anexo II | Polling/worker assíncrono; estados `V`/`I`/`P`; alertas | Fiscal (eventos) | 6 | ⬜ |
| D-10 | Documento inválido ⇒ não existe fiscalmente; corrigir | DE 683/25 Anexo II | Fluxo de correcção + notificação ao operador | Fiscal | 6 | ⬜ |
| D-11 | `listarFacturas` / `consultarFactura` | DE 683/25 Anexo III | Reconciliação de documentos emitidos com a AGT | Fiscal (AGT client) | 6 | ⬜ |
| D-12 | `validarDocumento` + `deductibleVATPercentage` (2 meses) | DE 683/25 Anexo III | Fluxo de validação como adquirente (compras) | Compras/Fiscal | 7+ | ⬜ |
| D-13 | Reporte de actividade e vendas globais a cada 2 meses (produtor) | art. 17.º n.º 4 | Canal de reporte do produtor de software | Fiscal (certificação) | 9 | ⬜ |
| D-14 | Operações ≥ Kz 25.000.000 exigem factura electrónica | art. 38.º | Validação de valor e registo especial | Fiscal | 6 | ⬜ |

## E. Contingência e disponibilidade

| ID | Requisito legal | Fonte | Requisito de sistema | Módulo | Fase | Estado |
|---|---|---|---|---|---|---|
| E-01 | Emissão offline em falha de comunicação | art. 18.º n.º 1 a) | Modo contingência: fila local persistente + reenvio automático | Fiscal (contingência) | 6 | ⬜ |
| E-02 | Menção «emitido em contingência, pendente de autorização» | art. 18.º n.º 2 | Marcação no documento impresso/digital | Fiscal | 6 | ⬜ |
| E-03 | Comunicação imediata à AGT de operação em contingência | art. 18.º n.º 4 | Notificação automática à AGT | Fiscal (AGT client) | 6 | ⬜ |
| E-04 | Submissão posterior dos documentos em contingência | art. 18.º n.º 3 | Reenvio e reconciliação | Fiscal | 6 | ⬜ |
| E-05 | Bloqueio de novas facturas após 60 dias de falha de comunicação | art. 17.º n.º 5 | Monitorização de conectividade + bloqueio forçado do módulo de emissão | Fiscal | 6 | ⬜ |
| E-06 | Blocos impressos (autorização AGT, ≤ 45 dias) | art. 7.º n.º 6 | Registo de documentos em contingência tipográfica (entrada manual) | Fiscal | 6 | ⬜ |

## F. Integridade, segurança e auditabilidade (art. 22.º)

| ID | Requisito legal | Fonte | Requisito de sistema | Módulo | Fase | Estado |
|---|---|---|---|---|---|---|
| F-01 | Gestão de acesso às funcionalidades | art. 22.º n.º 2 a) | Autenticação + RBAC (perfis e permissões) | Auth/Admin | 3 | ⬜ |
| F-02 | Detecção de alterações não autorizadas | art. 22.º n.º 2 b) | Imutabilidade de documentos fiscais + hash encadeado + auditoria | Fiscal + Auditoria | 6 | ⬜ |
| F-03 | Cópias de segurança por utilizadores autorizados | art. 22.º n.º 2 c) | Política de backups + permissões | Infra/Admin | 2/3 | ⬜ |
| F-04 | Bloqueio do sistema perante alterações suspeitas | art. 22.º n.º 2 d) | Mecanismo de quarentena + relato técnico do produtor | Fiscal/Admin | 6 | ⬜ |
| F-05 | Acessibilidade/legibilidade pela AGT + exportação para suportes externos | art. 22.º n.º 2 e) | Exportação de dados em formato normalizado (SAF-T, JSON) | Fiscal/Reports | 6–8 | ⬜ |
| F-06 | Cumprimento das regras de validação da AGT | art. 22.º n.º 2 f) | Validação prévia (Zod/Standard Schema) antes de submeter | Fiscal | 6 | ⬜ |
| F-07 | Documentação técnica (funcionalidades, ciclos, controlos, modelo de dados) | art. 22.º n.º 3 | Documentação viva do produto (esta pasta `docs/`) | Documentação | 9 | 🟡 |
| F-08 | Histórico de operações (quem, o quê, quando) | art. 22.º + boas práticas | Audit log imutável de todas as acções relevantes | Auditoria | 3 | ⬜ |
| F-09 | Disponibilidade de cópias de segurança | art. 22.º n.º 6 | Backups automáticos testados | Infra | 2 | ⬜ |

## G. Arquivamento e conservação

| ID | Requisito legal | Fonte | Requisito de sistema | Módulo | Fase | Estado |
|---|---|---|---|---|---|---|
| G-01 | Conservação pelos prazos do Código Geral Tributário | art. 26.º | Retenção de documentos ≥ prazo legal (10 anos regra geral — confirmar com contabilidade) | Fiscal/Storage | 6 | ⬜ |
| G-02 | Cópias de segurança disponíveis para consulta imediata | art. 26.º n.º 2 | Arquivo digital com pesquisa e exportação | Fiscal/Storage | 6 | ⬜ |
| G-03 | Integridade do arquivo (controlos, prevenção de alteração, recuperação) | art. 27.º | Armazenamento imutável + hashes de verificação | Fiscal/Storage | 6 | ⬜ |

## H. SAF-T (AO) e inventário

| ID | Requisito legal | Fonte | Requisito de sistema | Módulo | Fase | Estado |
|---|---|---|---|---|---|---|
| H-01 | Comunicação electrónica em formato SAF-T | art. 25.º | Gerador SAF-T (XSD `SAFTAO1.01_01`) | Fiscal (SAF-T) | 6 | ⬜ |
| H-02 | SAF-T de inventário até 15/02 (a 31/12) | art. 24.º d); Circular 13/02/2026 | Geração de inventário (StockHeader + Stock; FIFO/LIFO/CMP; tipos M/P/A/S/T/B) | Stock + SAF-T | 4–6 | ⬜ |
| H-03 | SAF-T de contabilidade até 10/04 | art. 24.º e) | Geração do SAF-T de contabilidade | Fiscal (SAF-T) | 6+ | ⬜ |
| H-04 | Sem inventário ⇒ ficheiro «sem operações» até 15/02 | Circular 13/02/2026 | Suporte a ficheiro vazio declarativo | Stock + SAF-T | 4–6 | ⬜ |
| H-05 | Ficheiro sem omissão de documentos (coimas) | art. 35.º n.os 11–12 | Validação de completude do SAF-T | Fiscal (SAF-T) | 6 | ⬜ |
| H-06 | Dispensa do SAF-T de facturação para emissores de FE | Comunicado AGT 24/03/2026 | Manter geração opcional; não exigir submissão | Fiscal (SAF-T) | 6 | ⬜ |

## I. Regime sancionatório como requisitos de prevenção

| ID | Coima (art. 35.º) | Requisito preventivo no sistema | Módulo | Estado |
|---|---|---|---|---|
| I-01 | 7% / 15% — venda sem factura | Impossibilidade de concluir venda sem documento fiscal | Vendas/POS | ⬜ |
| I-02 | Consideradas não emitidas (software/série não conformes) | Bloqueio de emissão sem software certificado válido e série AGT activa | Fiscal | ⬜ |
| I-03 | 5% — omissão de preço/NIF/endereço/nome/software | Validação obrigatória destes campos, com bloqueio | Fiscal | ⬜ |
| I-04 | 1% — omissão de outros requisitos | Validação integral do art. 10.º à emissão | Fiscal | ⬜ |
| I-05 | 1% — falta de recibo/arquivamento | Emissão sistemática de recibos + arquivo | Fiscal/Caixa | ⬜ |
| I-06 | 0,2% — emissão fora de prazo | Controlo de prazos e alertas | Fiscal | ⬜ |
| I-07 | SAF-T com omissões / >3 períodos em falta | Calendário de submissões + validação de completude | SAF-T | ⬜ |
| I-08 | Kz 600.000 — erros imputáveis ao produtor | Qualidade do gerador de ficheiros; trilhos de erro | Fiscal (SAF-T) | ⬜ |

---

## Resumo por módulo do backend

| Módulo | Requisitos | Fases |
|---|---|---|
| **Admin** (empresa, estabelecimentos, configuração) | B-01, D-08, F-03, F-04, F-08 | 3 |
| **Auth/Users** (perfis, permissões, auditoria) | F-01, F-08 | 3 |
| **Produtos/Stock** | B-03, H-02, H-04 | 4 |
| **Vendas/POS** | A-01, I-01 | 5 |
| **Motor Fiscal** (documentos, séries, impostos, assinaturas, AGT, contingência, SAF-T) | A-*, B-*, C-*, D-*, E-*, F-02/04/05/06, G-*, H-01/03/05, I-02..I-08 | **6 (crítica)** |
| **Caixa/Financeiro** | A-04, I-05 | 7 |
| **Relatórios/Dashboard** | F-05 | 8 |
| **Certificação/Documentação** | D-01, D-13, F-07 | 9 |
