# Micate Factura — Especificações Técnicas AGT (DE 683/25)

> **Fase 1** · Especificação técnica da Facturação Electrónica (Anexos I, II e III do DE 683/25)
> Fontes: DE 683/25 (DR I Série n.º 159), Portal do Parceiro / quiosqueagt (doc-agt/faturacao-electronica)
> Última actualização: 2 de Dezembro de 2026

---

## 1. Modelo de facturação electrónica (Anexo II)

**Modelo de validação a posteriori** (não é clearance):

1. O software do emissor **assina** o documento e envia ao SIGT (individual ou em lote, **máx. 30 documentos/call**);
2. O serviço `registarFactura` responde de imediato: pedido registado (`requestID`) ou erros estruturais (`errorList`);
3. A AGT **valida o conteúdo posteriormente** (regras pré-estabelecidas de controlo);
4. O emissor consulta o resultado via `obterEstado`;
5. Pedido **rejeitado/inválido ⇒ a factura não existe para efeitos fiscais** — corrigir com novo documento (`documentStatus = "C"` + `rejectedDocumentNo`);
6. O adquirente pode confirmar/rejeitar documentos emitidos em seu nome (`validarDocumento`) num prazo de **2 meses**.

Formato: **JSON sobre serviços REST** (arquitectura REST, síncronos). Sem UBL/CII/Peppol.
Autenticação: **HTTP Basic Auth** (credenciais atribuídas pela AGT).

## 2. Endpoints (SIGT)

| Ambiente | Base URL |
|---|---|
| **Homologação (HML)** | `https://sifphml.minfin.gov.ao/sigt/fe/v1` |
| **Produção (PROD)** | `https://sifp.minfin.gov.ao/sigt/fe/v1` |

> Existe também interface SOAP (`/sigt/fe/ws/v1/...`); o Micate deve usar **REST/JSON**.

### Serviços disponíveis (Anexo III) — todos `POST`, síncronos

| Serviço | Endpoint | Função |
|---|---|---|
| `registarFactura` | `/registarFactura` | Submeter facturas/documentos para registo (validação diferida) → `requestID` |
| `obterEstado` | `/obterEstado` | Estado de validação de uma submissão |
| `listarFacturas` | `/listarFacturas` | Facturas emitidas num período em nome do contribuinte |
| `consultarFactura` | `/consultarFactura` | Dados completos de uma factura emitida |
| `solicitarSerie` | `/solicitarSerie` | Criar nova série de numeração (gerada pela AGT) |
| `listarSeries` | `/listarSeries` | Séries em utilização pelo emissor |
| `validarDocumento` | `/validarDocumento` | Confirmar/rejeitar documento (lado do adquirente) |

---

## 3. Payload `registarFactura` (Anexo I)

```json
{
  "schemaVersion": "1.2",
  "submissionUUID": "550e8400-e29b-41d4-a716-446655440000",
  "taxRegistrationNumber": "5001636863",
  "submissionTimeStamp": "2025-11-04T14:30:00Z",
  "softwareInfo": {
    "softwareInfoDetail": {
      "productId": "Micate Factura",
      "productVersion": "1.0.0",
      "softwareValidationNumber": "C_134"
    },
    "jwsSoftwareSignature": "eyJ0eXAiOiJKT1NFIiwiYWxnIjoiUlMyNTYifQ..."
  },
  "numberOfEntries": 1,
  "documents": [ { "...": "ver 3.1" } ]
}
```

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| `schemaVersion` | string | Sim | Versão do schema do serviço (ex.: `"1.2"`) |
| `submissionGUID`/`submissionUUID` | string (UUID v4) | Sim | Identificador único do pedido, por contribuinte emissor |
| `taxRegistrationNumber` | string (max 15) | Sim | NIF do contribuinte emissor |
| `submissionTimeStamp` | string (ISO 8601) | Sim | Timestamp de submissão (UTC ou com timezone) |
| `softwareInfo` | object | Sim | Dados do software + assinatura |
| `softwareInfoDetail` | object | Sim | `productId`, `productVersion`, `softwareValidationNumber` |
| `jwsSoftwareSignature` | string | Sim | Assinatura JWS RS256 do conteúdo de `softwareInfoDetail`, com a **chave privada do produtor do software** (Base64URL) |
| `numberOfEntries` | integer | Sim | Nº de documentos na chamada |
| `documents` | array | Sim | Máx. **30 documentos** por chamada |

**Resposta**: `200 { "requestID": "..." }` (registo efectuado; validação diferida) ou `400 { "errorList": [ { code, message } ] }`.

## 4. Objecto `document` (Anexo I)

| Campo | Tipo | Obrig. | Descrição |
|---|---|---|---|
| `documentNo` | string (8–60) | Sim | Código interno + espaço + série + `/` + nº sequencial, conforme SAF-T(AO). Ex.: `"FT FT6325S2C/10006"`. Sem zeros à esquerda no sequencial |
| `documentStatus` | string (1) | Sim | `N` = normal; `C` = correcção de documento rejeitado pela AGT |
| `rejectedDocumentNo` | string (8–60) | Não* | *Obrigatório se `documentStatus = C`. Nº do documento rejeitado que este corrige |
| `jwsDocumentSignature` | string (256+) | Sim | Assinatura JWS RS256 (**chave privada do emissor**) sobre: `documentNo`, `taxRegistrationNumber`, `documentType`, `documentDate`, `customerTaxID`, `customerCountry`, `companyName`, `documentTotals` |
| `documentDate` | string (date) | Sim | Data de emissão |
| `documentType` | string (2) | Sim | Ver tabela de tipos |
| `customerTaxID` | string | Condicional | NIF do adquirente (B2C sem identificação: `999999999`) |
| `customerCountry` | string (ISO 3166-1 alpha-2) | Sim | `"AO"` para clientes nacionais |
| `companyName` | string | Sim | Nome/denominação do adquirente |
| `documentTotals` | object | Sim | `taxPayable`, `netTotal`, `grossTotal` (strings decimais, ex. `"1140.00"`) |
| `documentLines` | array | Sim | Linhas do documento (ver 4.1) |
| `currency` | object | Condicional | Apenas quando moeda original ≠ AOA (`currencyCode`, `currencyAmount`) |
| `withholdingTaxList` | array | Não | Retenções na fonte aplicáveis |
| `references` | array | Condicional | **Obrigatório para NC/ND**: referência ao documento base (`referenceCode`, `reason`) |

### 4.1 Linhas do documento (`documentLines`) — campos relevantes
`lineNumber`, `productCode`, `productDescription`, `quantity`, `unitOfMeasure`, `unitPrice`, `taxPointDate`, `description`, `creditAmount`/`debitAmount` (total da linha s/ impostos, líquido de descontos), `taxType` (IVA/IS/IEC/IRT/II/IPU/IAC…), `taxPercentage`, `taxExemptionCode`, `taxExemptionReason` (6–60 chars, obrigatório quando isento), `discount`, `settlementAmount` (NC: indica factura base da devolução).

### 4.2 Tipos de documento (`documentType`)

| Código | Documento | Código | Documento |
|---|---|---|---|
| `FA` | Factura de Adiantamento | `RC` | Recibo Emitido |
| `FT` | Factura | `RG` | Recibo |
| `FR` | Factura/Recibo | `RE` | Estorno / Recibo de Estorno |
| `FG` | Factura Global | `ND` | Nota de Débito |
| `GF` | Factura Genérica | `NC` | Nota de Crédito |
| `AC` | Aviso de Cobrança | `AF` | Factura/Recibo de Autofacturação |
| `AR` | Aviso de Cobrança/Recibo | `RP` | Prémio / Recibo de Prémio |
| `TV` | Talão de Venda | `RA`/`CS`/`LD` | Resseguro / Co-seguro (seguros) |

> Para o Micate (retalho/lojas): `FT`, `FR`, `TV`, `RC`, `RG`, `NC`, `ND`, `FG` são os tipos essenciais.

## 5. Estados de validação (`obterEstado`)

| Estado | Significado |
|---|---|
| `V` | Factura **válida** |
| `I` | Factura **inválida** (ver `errorList`); não existe para efeitos fiscais |
| `P` | **Válida com penalização** — enviada com > 24h de atraso e sem contingência |

## 6. Assinaturas digitais — JWS (RS256)

Três assinaturas distintas, todas **RS256 (RSA + SHA-256)**, resultado em **Base64URL** (RSA ≥ 2048 bits; tamanho varia com a chave):

| Campo | Chave | Conteúdo assinado | Onde |
|---|---|---|---|
| `jwsSoftwareSignature` | **Privada do produtor do software** | Conteúdo de `softwareInfoDetail` (productId, productVersion, softwareValidationNumber) | Todas as chamadas |
| `jwsDocumentSignature` | **Privada do emissor (contribuinte)** | `documentNo`, `taxRegistrationNumber`, `documentType`, `documentDate`, `customerTaxID`, `customerCountry`, `companyName`, `documentTotals` | Cada documento |
| `jwsSignature` | **Privada do emissor** | Parâmetros específicos de cada pedido (ex.: em `solicitarSerie`: `taxRegistrationNumber`, `establishmentNumber`, `seriesYear`, `documentType`) | Pedidos de serviço |

**Gestão de chaves** (Portal do Parceiro / Portal do Contribuinte):
- Par de chaves do **produtor** e par de chaves do **emissor**; AGT guarda as chaves públicas e valida os JWS (códigos de erro `E07`/`E08`/`E10`/`E11`/`E39`/`E40`).
- A API confere: assinatura do software bate certo com os dados de certificação; assinatura do documento bate certo com os campos transmitidos.

## 7. Séries de numeração

- **As séries são geradas pela AGT** (art. 4.º do DE 683/25) — o software solicita via `solicitarSerie`:

```json
{
  "taxRegistrationNumber": "5001636863",
  "seriesYear": "2025",
  "documentType": "FT",
  "establishmentNumber": "10",
  "seriesContingencyIndicator": "N",
  "jwsSignature": "..."
}
```

- `establishmentNumber` = código do estabelecimento/agência emissor (estabelecimentos registados na AGT).
- `seriesContingencyIndicator`: `S`/`N` — série para contingência.
- `listarSeries` devolve séries em uso (estados: `A` activa, `U` usada, `F` fechada — confirmar na documentação).
- **Séries usadas e não usadas têm de ser comunicadas à AGT** (art. 24.º do DP 71/25).

## 8. QR Code (Anexo III)

| Especificação | Valor |
|---|---|
| Tipo | QR Code **Model 2, versão 4** |
| Correcção de erros | **M** |
| Codificação | **UTF-8** |
| Imagem | **PNG 350×350 px** |
| Conteúdo | `https://portaldocontribuinte.minfin.gov.ao/consultar-fe?documentNo=<documentNo>` |
| Logótipo AGT | Permitido, ocupando **< 20%** da imagem |

Presente nos documentos impressos/exportados (PDF).

## 9. Validação como adquirente (`validarDocumento`)

- Confirmar ou rejeitar documentos emitidos em nome do contribuinte, no prazo de **2 meses**;
- Na confirmação, indicar `deductibleVATPercentage` (0–100): **se vazio ⇒ presume-se sem direito a dedução** (excepção: recibos e notas de crédito);
- NC electrónica ⇒ o adquirente deve manifestar conhecimento (art. 21.º do DP 71/25).

## 10. Códigos de erro (selecção)

| Código | Descrição |
|---|---|
| `FE-RNG-009` / `E07` | `softwareValidationNumber` não certificado |
| `FE-RNG-010` / `E08` | `jwsSoftwareSignature` não corresponde à informação transmitida |
| `FE-RNG-011` / `E39` | Dados da assinatura do produtor não batem certo com o processo de certificação |
| `FE-RNG-030` / `E29` | `documentDate` anterior à data de adesão do contribuinte à FE |
| `FE-RNG-031` / `E40` | `jwsSignature` da chamada não corresponde aos dados da chamada |
| `E99` | Erro interno (ex.: ao salvar série) — tratar como retryável |

> O Micate deve manter um **catálogo versionado de códigos de erro** e mapeá-los para acções (corrigir, reenviar, escalar).

## 11. Regras operacionais obrigatórias (derivadas da lei + spec)

1. **Lote ≤ 30 documentos** por `registarFactura`.
2. **Submissão em tempo real**; estado `P` quando > 24h sem contingência ⇒ submeter imediatamente após a venda.
3. **Contingência offline**: fila local de documentos com menção «emitido em contingência, pendente de autorização», reenvio automático quando a ligação regressa, notificação à AGT.
4. **Bloqueio de emissão após 60 dias** de falha de comunicação (art. 17.º n.º 5 do DP 71/25).
5. **Polling de `obterEstado`** até estado final (`V`/`I`); em `I`, gerar documento correcção (`documentStatus = C`).
6. **Idempotência**: `submissionUUID` único por pedido; `documentNo` único por contribuinte.
7. **SAF-T (AO)**: geração conforme XSD `SAFTAO1.01_01`; inventário anual (até 15/02) e contabilidade (até 10/04).
8. **Documentação técnica** (art. 22.º n.º 3 do DP 71/25) disponível para a AGT: funcionalidades, ciclos operativos, controlos, modelo/dicionário de dados.
