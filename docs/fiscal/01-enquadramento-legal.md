# Micate Factura — Enquadramento Legal (AGT)

> **Fase 1 — Análise e preparação fiscal** · Documento técnico de requisitos legais
> Fontes: Diário da República, AGT (agt.minfin.gov.ao), Portal do Parceiro (portaldoparceiro.minfin.gov.ao)
> Última actualização: 2 de Dezembro de 2026

---

## 1. Diplomas legais aplicáveis

| Diploma | Data | Objecto | Relevância para o Micate Factura |
|---|---|---|---|
| **Decreto Presidencial n.º 71/25** (Regime Jurídico das Facturas — RJF) | 20/03/2025 | Regras de emissão, rectificação, anulação, conservação e arquivamento de facturas e documentos fiscalmente relevantes; cria o sorteio «Factura Premiada» | **Diploma-base**. Define obrigações, requisitos das facturas, facturação electrónica e sanções |
| **Decreto Executivo n.º 683/25** | 22/08/2025 | Estrutura de dados do software, modelo de facturação electrónica e especificações técnicas e procedimentais (Anexos I, II e III) | **Especificação técnica vinculativa** — JSON, serviços REST, assinaturas JWS, QR Code, séries |
| **Decreto Presidencial n.º 312/18** (parcialmente revogado pelo 71/25) | 21/12/2018 | Submissão electrónica de elementos contabilísticos (SAF-T AO); validação prévia de software (art. 6.º) | Base da **certificação de software** e do **SAF-T (AO)** |
| **Decreto Executivo n.º 74/19** | 06/03/2019 | Regras e requisitos de validação de sistemas de processamento electrónico de facturação | Requisitos de **certificação do software** |
| **Decreto Executivo n.º 317/20** | 14/12/2020 | Alteração à estrutura do SAF-T (AO) | Estrutura do ficheiro SAF-T |
| **Circular AGT (SAF-T Inventário)** | 13/02/2026 | Estrutura e características do ficheiro de comunicação de inventários | Formato do **SAF-T de inventário** |
| **Comunicados AGT** (23/09/2025, 05/01/2026, 24/03/2026, 02/10/2026, 31/10/2026, 05/11/2026) | — | Calendário de obrigatoriedade, dispensa de SAF-T de facturação, regularizações | Calendário operacional e dispensas |

> **Nota**: o DP 71/25 revoga o DP 292/18 (facturas e documentos equivalentes) e o DP 144/23 (auto-facturação), e derroga os n.os 1 e 5 do art. 2.º do DP 312/18.

---

## 2. Calendário de obrigatoriedade (facturação electrónica)

| Data | Obrigação | Abrangidos | Estado |
|---|---|---|---|
| 01/10/2025 | Início (período transitório, sem coimas) | Grandes contribuintes e fornecedores do Estado | Concluído |
| 31/12/2025 | Fim do período transitório | — | Concluído |
| **01/01/2026** | **Facturação electrónica obrigatória e exclusiva** | Contribuintes da 1.ª e 2.ª Repartição Fiscal dos Grandes Contribuintes + fornecedores do Estado (qualquer regime de IVA) | **Em vigor** |
| **01/01/2027** | **Extensão a todos os contribuintes** | Regime Geral e Regime Simplificado do IVA | **Em vigor a partir de Jan/2027** ⚠️ |
| Qualquer data | Adesão voluntária | Regime de Exclusão do IVA (mediante pedido à AGT) | Aberto |

**Implicação crítica para o Micate Factura**: o mercado-alvo (lojas, regime geral/simplificado) fica obrigado à facturação electrónica a partir de **1 de Janeiro de 2027**. O produto tem de estar certificado e operacional até essa data.

**Operações de valor ≥ Kz 25.000.000,00** (art. 38.º do DP 71/25): independentemente do regime ou fase, devem ser documentadas por factura electrónica ou emitidas via Portal do Contribuinte.

---

## 3. Obrigações principais do contribuinte (e do software)

### 3.1 Emissão (art. 4.º–8.º)
- Factura obrigatória em todas as transmissões de bens/prestações de serviços localizadas em território nacional.
- Prazo de emissão: **até ao 5.º dia útil** seguinte ao da operação (art. 8.º n.º 1).
- Factura Global: permitida com periodicidade máxima mensal (art. 8.º n.º 2–3).
- Recibo obrigatório sempre que haja pagamento total/parcial (art. 6.º).
- Reimpressões: menção «2.ª via, em conformidade com a original»; 1.ª impressão: «original» (art. 7.º n.os 4–5).

### 3.2 Requisitos obrigatórios da factura (art. 10.º)
a) Nome/denominação, NIF e sede/domicílio do fornecedor e do adquirente (quando actua em actividade);
b) **Numeração sequencial e cronológica** por tipo de documento e ano económico, com uma ou mais séries identificadas;
c) Discriminação de bens/serviços, quantidades;
d) Preço unitário e total em moeda nacional (Kz), estipulação por extenso;
e) Taxas de imposto e montantes;
f) Motivo da não liquidação de imposto, com norma legal;
g) Data, hora e local da disponibilização dos bens/prestação dos serviços;
h) Redacção em **língua portuguesa**;
i) Data de emissão;
j) Identificação do **software validado pela AGT**, o **código hash**, e o número de certificação.

### 3.3 Rectificação e anulação (art. 8.º n.os 4–10)
- Anulação/rectificação por **nota de crédito** (NC) com indicação do motivo, expressão «anulação» ou «rectificação», identificação do documento e prova de conhecimento do adquirente.
- Manifestação de conhecimento do adquirente (art. 21.º): electronicamente (no caso de documentos electrónicos).
- Excepção: rectificação de identificação do adquirente (al. a) n.º 1 do art. 10.º) pode ser feita por funcionalidade de anulação do software, sem NC.

### 3.4 Facturação electrónica (art. 16.º–25.º)
- Emissão exclusiva via **software de facturação validado/certificado pela AGT**, com transmissão **em tempo real** ao SIGT (art. 17.º n.º 1–2).
- **Falha de comunicação > 60 dias ⇒ o software deve bloquear a emissão de novas facturas** (art. 17.º n.º 5).
- Produtores devem reportar actividade e valor global de vendas **a cada 2 meses** (art. 17.º n.º 4).
- **Contingência** (art. 18.º): emissão offline com menção «emitido em contingência, pendente de autorização»; submissão posterior à AGT; comunicação imediata à AGT. Blocos impressos (com autorização) por período ≤ 45 dias em caso de avaria/energia (art. 7.º n.º 6).
- **Autenticidade, integridade e não-repúdio** garantidos por código digital definido pela AGT (art. 19.º) — na prática, assinaturas JWS + hash (ver documento 02).
- Comunicação electrónica de facturas/recibos em formato **SAF-T** (art. 25.º) — *nota: dispensa do SAF-T de facturação para quem factura electronicamente (comunicado AGT de 24/03/2026)*.

### 3.5 Estabelecimentos e séries (art. 24.º)
Comunicar à AGT, por via electrónica:
a) Identificação e localização dos estabelecimentos emitem documentos;
b) Softwares utilizados em cada estabelecimento;
c) **Cada série usada e não usada**;
d) **SAF-T de inventário** (a 31/12 do exercício anterior) **até 15 de Fevereiro**;
e) **SAF-T de contabilidade** do exercício anterior **até 10 de Abril**.
Alterações devem ser actualizadas **previamente** à emissão.

### 3.6 Integridade operacional dos sistemas (art. 22.º)
O software deve garantir:
- Controlo de integridade/exactidão/fiabilidade via **gestão de acesso**;
- **Detecção de alterações não autorizadas** e preservação de dados para reconstituição;
- Cópias de segurança por utilizadores autorizados;
- **Bloqueio do sistema** perante alterações suspeitas, até relato técnico do produtor;
- Acessibilidade e legibilidade pela AGT (acesso controlado, exportação para suportes externos);
- Cumprimento das regras de validação da AGT;
- Documentação técnica disponível (funcionalidades, ciclos operativos, controlos, modelo de dados).

### 3.7 Arquivamento (art. 26.º–27.º)
- Conservação pelos prazos do **Código Geral Tributário**;
- Cópias de segurança disponíveis para consulta imediata pela AGT;
- Garantias: controlos de integridade, prevenção/detecção de alterações, recuperação de dados e cópias legíveis.

### 3.8 Verificação/fiscalização (art. 23.º)
A AGT pode:
- Aceder **directamente ao software** (por via electrónica, a partir do território nacional);
- Solicitar dados em **suporte digital em formato normalizado** (SAF-T).

---

## 4. Regime sancionatório (art. 34.º–35.º) — requisitos de design

| Infra-ordenação | Coima | Consequência de design |
|---|---|---|
| Venda sem factura (incl. electrónica) | 7% do valor | Emitir documento em **todas** as vendas; sem "venda sem documento" |
| Incumprimento reiterado (>5 operações) | 15% do valor | Alertas e bloqueios operacionais |
| Software não validado / séries não comunicadas | Documento **considerado não emitido** (7%/15%) | Só emitir com série AGT activa e software certificado |
| Omissão de preço, NIF, endereço, nome do emitente ou do software validado | 5% de cada factura | Validação **obrigatória** destes campos à emissão |
| Omissão de outros requisitos (art. 10.º) | 1% de cada factura | Validação completa dos requisitos formais |
| Falta de recibo / arquivamento | 1% de cada factura | Emissão de recibos e arquivo garantido |
| Emissão fora do prazo (5.º dia útil) | 0,2% de cada factura | Controlo de prazos no software |
| SAF-T com omissões / >3 períodos sem submissão | 7%/15% | Gerador de SAF-T fiável e calendário |
| Erro do produtor em SAF-T | Kz 600.000/período (ao produtor) | Qualidade do gerador SAF-T |
| 1.ª violação | Atenuação de 50% | — |

> **Facturas emitidas por software não certificado, ou em séries não comunicadas, são consideradas não emitidas** — este é o requisito mais severo e condiciona toda a arquitectura fiscal.

---

## 5. Certificação do software e do produtor

- Base legal: art. 6.º do DP 312/18 e DE 74/19; processo conduzido pela AGT (Departamento de Facturação Electrónica — DCRR).
- **Produtor de software**: registo via **Portal do Parceiro** (pedido a `produtores.dfe.dcrr.agt@minfin.gov.ao` com nome e NIF da empresa) → credenciais de acesso (ambiente de homologação e produção).
- **Software**: validação técnica junto da AGT; atribuição de **número de certificação** (formatos: `NNN/AGT/AAAA` para o regime antigo; `FE/n/AGT/2025` para facturação electrónica) e `softwareValidationNumber` usado nas chamadas à API.
- A lista de softwares certificados é publicada pela AGT; **licenças podem ser suspensas/revogadas** (precedente: AGT de 29/08/2025 suspendeu 2 programas; utilizadores migraram em 30 dias).
- O produtor deve informar a AGT das vendas de software e activações (art. 22.º n.º 7).

## 6. Modelos de emissão admitidos

| Modelo | Quando | Limite |
|---|---|---|
| Software certificado → serviços REST SIGT | Regra geral (regimes Geral/Simplificado) | — |
| Portal do Contribuinte | Regime de Exclusão, pessoas singulares; Geral/Simplificado só com autorização prévia | Máx. **300 documentos/ano** |
| Contingência offline (software) | Falha de comunicação | Documento com menção de contingência; submissão posterior |
| Blocos impressos tipograficamente | Avaria/energia, com autorização AGT | Máx. **45 dias corridos** |

---

## 7. SAF-T (AO) — obrigações remanescentes

| Ficheiro | Conteúdo | Prazo | Nota |
|---|---|---|---|
| SAF-T de Inventário | Stock a 31/12 (StockHeader + Stock; XML/JSON/Excel) | **15 de Fevereiro** | Circular AGT 13/02/2026; inclui método de custeio (FIFO/LIFO/CMP) e tipo de produto |
| SAF-T de Contabilidade | Contabilidade do exercício anterior | **10 de Abril** | XSD `SAFTAO1.01_01` |
| SAF-T de Facturação | Documentos emitidos | Dispensado para quem factura electronicamente (comunicado 24/03/2026) | Manter capacidade de geração por segurança |

---

## 8. Sorteio «Factura Premiada» (art. 28.º–33.º)

- Facturas electrónicas com NIF de pessoa singular e comunicadas à AGT geram **cupões** de participação.
- O software deve captar o **NIF do adquirente pessoa singular** (para B2C, NIF genérico `999999999` quando não identificado).
- Sem impacto directo de backend além do armazenamento correcto do NIF do cliente.

---

## 9. Riscos e pontos de atenção

1. **Prazo 01/01/2027** — o produto tem de estar certificado antes desta data para o mercado de lojas.
2. **Actualizações de especificações** — a AGT pode publicar actualizações técnicas a qualquer momento (art. 3.º do DE 683/25); o motor de facturação deve ser **versionado e configurável** (`schemaVersion`).
3. **Validação a posteriori** — a factura é entregue ao cliente antes da validação da AGT; se rejeitada, **não existe para efeitos fiscais** ⇒ obriga a monitorização contínua de `obterEstado` e reemissão/correção (`documentStatus = C` + `rejectedDocumentNo`).
4. **Estado "P"** — factura válida com penalização (envio > 24h sem contingência) ⇒ controlo rigoroso de latência de submissão.
5. **Bloqueio aos 60 dias** de falha de comunicação (art. 17.º n.º 5) — requisito funcional obrigatório.
6. **Séries geradas pela AGT** — o software não pode inventar séries; tem de as solicitar (`solicitarSerie`) e comunicar usadas/não usadas.
