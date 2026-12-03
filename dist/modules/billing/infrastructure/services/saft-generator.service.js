"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.SaftGeneratorService = void 0;
const common_1 = require("@nestjs/common");
function esc(value) {
    return String(value)
        .replace(/&/g, '&')
        .replace(/</g, '<')
        .replace(/>/g, '>')
        .replace(/"/g, '"');
}
let SaftGeneratorService = class SaftGeneratorService {
    generateInventoryXml(input) {
        const items = input.items
            .map((item) => `      <Stock>
        <ProductType>${esc(item.productType)}</ProductType>
        <ProductCode>${esc(item.productCode)}</ProductCode>
        <ProductDescription>${esc(item.productDescription)}</ProductDescription>
        <Quantity>${esc(item.quantity)}</Quantity>
        <UnitOfMeasure>${esc(item.unitOfMeasure)}</UnitOfMeasure>
        <Value>${esc(item.value.toFixed(2))}</Value>
      </Stock>`)
            .join('\n');
        return `<?xml version="1.0" encoding="UTF-8"?>
<AuditFile xmlns="urn:OECD:StandardAuditFile-Tax:AO_1.01_01">
  <Header>
    <AuditFileVersion>1.01_01</AuditFileVersion>
    <CompanyID>${esc(input.taxRegistrationNumber)}</CompanyID>
    <TaxRegistrationNumber>${esc(input.taxRegistrationNumber)}</TaxRegistrationNumber>
    <TaxAccountingBasis>S</TaxAccountingBasis>
    <CompanyName>${esc(input.companyName)}</CompanyName>
    <FiscalYear>${esc(input.fiscalYear)}</FiscalYear>
    <StartDate>${esc(input.fiscalYear)}-01-01</StartDate>
    <EndDate>${esc(input.fiscalYear)}-12-31</EndDate>
    <CurrencyCode>AOA</CurrencyCode>
    <DateCreated>${new Date().toISOString().slice(0, 10)}</DateCreated>
    <ProductCompanyTaxID>${esc(input.taxRegistrationNumber)}</ProductCompanyTaxID>
    <SoftwareCertificateNumber>0</SoftwareCertificateNumber>
    <ProductID>Micate Factura/Micate</ProductID>
    <ProductVersion>1.0.0</ProductVersion>
  </Header>
  <StockHeader>
    <TaxEntity>Global</TaxEntity>
    <TaxRegistrationNumber>${esc(input.taxRegistrationNumber)}</TaxRegistrationNumber>
    <FiscalYear>${esc(input.fiscalYear)}</FiscalYear>
    <StockTaxonomy>
      <ProductType>M</ProductType>
      <ProductType>P</ProductType>
      <ProductType>A</ProductType>
      <ProductType>S</ProductType>
      <ProductType>T</ProductType>
      <ProductType>B</ProductType>
    </StockTaxonomy>
    <CostingMethod>${esc(input.costingMethod)}</CostingMethod>
  </StockHeader>
  <Stock>
${items}
  </Stock>
</AuditFile>
`;
    }
    generateInvoicingXml(input) {
        const invoices = input.documents
            .map((doc) => `        <Invoice>
          <InvoiceNo>${esc(doc.documentNo)}</InvoiceNo>
          <DocumentStatus>
            <InvoiceStatus>N</InvoiceStatus>
            <InvoiceStatusDate>${esc(doc.documentDate)}T00:00:00</InvoiceStatusDate>
          </DocumentStatus>
          <Hash>${esc(doc.documentNo)}</Hash>
          <HashControl>0</HashControl>
          <Period>${esc(doc.documentDate.slice(5, 7))}</Period>
          <InvoiceDate>${esc(doc.documentDate)}</InvoiceDate>
          <InvoiceType>${esc(doc.documentType)}</InvoiceType>
          <CustomerID>${esc(doc.customerTaxID)}</CustomerID>
          <DocumentTotals>
            <TaxPayable>${esc(doc.taxPayable.toFixed(2))}</TaxPayable>
            <NetTotal>${esc(doc.netTotal.toFixed(2))}</NetTotal>
            <GrossTotal>${esc(doc.grossTotal.toFixed(2))}</GrossTotal>
          </DocumentTotals>
        </Invoice>`)
            .join('\n');
        return `<?xml version="1.0" encoding="UTF-8"?>
<AuditFile xmlns="urn:OECD:StandardAuditFile-Tax:AO_1.01_01">
  <Header>
    <AuditFileVersion>1.01_01</AuditFileVersion>
    <CompanyID>${esc(input.taxRegistrationNumber)}</CompanyID>
    <TaxRegistrationNumber>${esc(input.taxRegistrationNumber)}</TaxRegistrationNumber>
    <TaxAccountingBasis>F</TaxAccountingBasis>
    <CompanyName>${esc(input.companyName)}</CompanyName>
    <FiscalYear>${esc(input.fiscalYear)}</FiscalYear>
    <StartDate>${esc(input.startDate)}</StartDate>
    <EndDate>${esc(input.endDate)}</EndDate>
    <CurrencyCode>AOA</CurrencyCode>
    <DateCreated>${new Date().toISOString().slice(0, 10)}</DateCreated>
    <SoftwareCertificateNumber>0</SoftwareCertificateNumber>
    <ProductID>Micate Factura/Micate</ProductID>
    <ProductVersion>1.0.0</ProductVersion>
  </Header>
  <SourceDocuments>
    <SalesInvoices>
      <NumberOfEntries>${input.documents.length}</NumberOfEntries>
      <TotalDebit>0.00</TotalDebit>
      <TotalCredit>${esc(input.documents.reduce((sum, d) => sum + d.grossTotal, 0).toFixed(2))}</TotalCredit>
${invoices}
    </SalesInvoices>
  </SourceDocuments>
</AuditFile>
`;
    }
};
exports.SaftGeneratorService = SaftGeneratorService;
exports.SaftGeneratorService = SaftGeneratorService = __decorate([
    (0, common_1.Injectable)()
], SaftGeneratorService);
//# sourceMappingURL=saft-generator.service.js.map