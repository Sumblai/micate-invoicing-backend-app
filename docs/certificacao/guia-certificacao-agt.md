# Micate Factura — Guia de Certificação AGT

> **Fase 9** · Processo de certificação do software de facturação (art. 6.º do DP 312/18; DE 74/19; DE 683/25)

---

## 1. Pré-requisitos

- [x] Software de facturação com os requisitos do art. 10.º do DP 71/25
- [x] Numeração sequencial por séries atribuídas pela AGT (DE 683/25, art. 4.º)
- [x] Assinatura JWS RS256 (software, documento e pedido)
- [x] Encadeamento de hash (integridade documental)
- [x] QR Code conforme Anexo III (Model 2 v4, EC M, PNG 350×350)
- [x] Comunicação com o SIGT via REST/JSON (7 serviços, Anexo III)
- [x] Modo contingência e bloqueio aos 60 dias (art. 17.º–18.º)
- [x] Exportação SAF-T(AO) (inventário e contabilidade)
- [x] Gestão de acesso e trilho de auditoria (art. 22.º)
- [x] Documentação técnica do produtor (`manual-tecnico-do-produtor.md`)

## 2. Processo de certificação

1. **Registo do produtor** — pedido ao Departamento de Facturação Electrónica (DCRR):
   - email: `produtores.dfe.dcrr.agt@minfin.gov.ao` com **nome e NIF da empresa produtora**;
   - acesso ao **Portal do Parceiro** (`portaldoparceiro.minfin.gov.ao`).
2. **Credenciais de homologação** — `AGT_USERNAME/AGT_PASSWORD` para
   `sifphml.minfin.gov.ao/sigt/fe/v1` (HML).
3. **Testes de homologação** — submissão de documentos de teste com os tipos
   certificáveis (FT, FR, NC, ND, RC...), validação de:
   - payloads do Anexo I (schemaVersion, submissionUUID, softwareInfo...);
   - assinaturas `jwsSoftwareSignature`, `jwsDocumentSignature`, `jwsSignature`;
   - séries (`solicitarSerie`), estados (`obterEstado` — V/I/P);
   - QR Code e impressão (menções «original» / «2.ª via»).
4. **Atribuição de certificação** — `softwareValidationNumber`
   (formato `FE/n/AGT/AAAA`) e inclusão na **lista de softwares certificados**.
5. **Produção** — credenciais PROD (`sifp.minfin.gov.ao`), chaves privadas do
   produtor/emissor, `softwareValidationNumber` real.

## 3. Checklist de configuração para produção

| Item | Variável/ação |
|---|---|
| Base de dados PostgreSQL | `DATABASE_URL` (com backup automatizado) |
| Segredo JWT (≥32 bytes) | `JWT_SECRET` |
| Credenciais AGT PROD | `AGT_BASE_URL`, `AGT_USERNAME`, `AGT_PASSWORD` |
| Chaves de assinatura (PEM) | `AGT_PRODUCER_PRIVATE_KEY`, `AGT_ISSUER_PRIVATE_KEY` |
| Número de certificação | `AGT_SOFTWARE_VALIDATION_NUMBER` |
| Identificação do software | `AGT_PRODUCT_ID`, `AGT_PRODUCT_VERSION` |
| Admin inicial | `ADMIN_EMAIL`, `ADMIN_PASSWORD` (alterar após 1.º login) |
| Séries AGT | solicitar por tipo de documento (FT, FR, NC, ND, TV...) |
| Estabelecimentos | registar cada estabelecimento na AGT (art. 24.º) |
| Segurança | HTTPS, firewall, backups diários, monitorização |

## 4. Obrigações contínuas (pós-certificação)

| Obrigação | Prazo | Suporte no sistema |
|---|---|---|
| SAF-T de inventário | até **15 de Fevereiro** | `GET /billing/saft/inventory` |
| SAF-T de contabilidade | até **10 de Abril** | `GET /billing/saft/invoicing` |
| Comunicação de séries usadas/não usadas | contínuo | `GET /billing/series` |
| Comunicação de vendas (produtor) | a cada **2 meses** | reporte manual/automatizado |
| Actualizações de especificações AGT | contínuo | acompanhar Portal do Parceiro (art. 3.º do DE 683/25) |

## 5. Nota sobre testes

O projecto foi desenvolvido **sem testes unitários/integração por decisão do
cliente**. Antes da submissão formal de certificação, recomenda-se a campanha
de testes descrita na Fase 9 do plano (testes de segurança, integridade fiscal
e comunicação AGT) em ambiente de homologação.
