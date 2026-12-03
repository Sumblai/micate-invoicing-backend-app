-- CreateTable
CREATE TABLE "fiscal_series" (
    "id" TEXT NOT NULL,
    "company_id" TEXT NOT NULL,
    "establishment_number" TEXT NOT NULL,
    "series_year" INTEGER NOT NULL,
    "document_type" TEXT NOT NULL,
    "code" TEXT NOT NULL,
    "contingency_indicator" BOOLEAN NOT NULL DEFAULT false,
    "status" TEXT NOT NULL DEFAULT 'ACTIVE',
    "next_number" INTEGER NOT NULL DEFAULT 1,
    "created_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,

    CONSTRAINT "fiscal_series_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fiscal_documents" (
    "id" TEXT NOT NULL,
    "series_id" TEXT NOT NULL,
    "document_type" TEXT NOT NULL,
    "document_no" TEXT NOT NULL,
    "document_status" TEXT NOT NULL DEFAULT 'N',
    "rejected_document_no" TEXT,
    "sale_id" TEXT,
    "company_id" TEXT NOT NULL,
    "establishment_number" TEXT NOT NULL,
    "customer_tax_id" TEXT NOT NULL,
    "customer_country" TEXT NOT NULL,
    "customer_name" TEXT NOT NULL,
    "document_date" TIMESTAMP(3) NOT NULL,
    "net_total" DECIMAL(14,2) NOT NULL,
    "tax_payable" DECIMAL(14,2) NOT NULL,
    "gross_total" DECIMAL(14,2) NOT NULL,
    "reason" TEXT,
    "reference_document_no" TEXT,
    "previous_hash" TEXT,
    "hash" TEXT NOT NULL,
    "jws_document_signature" TEXT NOT NULL,
    "issuance_mode" TEXT NOT NULL DEFAULT 'NORMAL',
    "submission_uuid" TEXT,
    "request_id" TEXT,
    "agt_status" TEXT NOT NULL DEFAULT 'PENDING',
    "agt_error" TEXT,
    "issued_at" TIMESTAMP(3) NOT NULL DEFAULT CURRENT_TIMESTAMP,
    "submitted_at" TIMESTAMP(3),
    "validated_at" TIMESTAMP(3),

    CONSTRAINT "fiscal_documents_pkey" PRIMARY KEY ("id")
);

-- CreateTable
CREATE TABLE "fiscal_document_lines" (
    "id" TEXT NOT NULL,
    "document_id" TEXT NOT NULL,
    "line_number" INTEGER NOT NULL,
    "product_code" TEXT NOT NULL,
    "description" TEXT NOT NULL,
    "quantity" DECIMAL(14,3) NOT NULL,
    "unit_price" DECIMAL(14,2) NOT NULL,
    "tax_type" TEXT NOT NULL DEFAULT 'IVA',
    "tax_percentage" DECIMAL(5,2) NOT NULL,
    "tax_exemption_code" TEXT,
    "tax_exemption_reason" TEXT,
    "discount_amount" DECIMAL(14,2) NOT NULL DEFAULT 0,
    "net_amount" DECIMAL(14,2) NOT NULL,
    "tax_amount" DECIMAL(14,2) NOT NULL,

    CONSTRAINT "fiscal_document_lines_pkey" PRIMARY KEY ("id")
);

-- CreateIndex
CREATE UNIQUE INDEX "fiscal_series_company_id_code_key" ON "fiscal_series"("company_id", "code");

-- CreateIndex
CREATE UNIQUE INDEX "fiscal_documents_document_no_key" ON "fiscal_documents"("document_no");

-- CreateIndex
CREATE UNIQUE INDEX "fiscal_documents_sale_id_key" ON "fiscal_documents"("sale_id");

-- CreateIndex
CREATE INDEX "fiscal_documents_agt_status_idx" ON "fiscal_documents"("agt_status");

-- CreateIndex
CREATE INDEX "fiscal_documents_issued_at_idx" ON "fiscal_documents"("issued_at");

-- AddForeignKey
ALTER TABLE "fiscal_documents" ADD CONSTRAINT "fiscal_documents_series_id_fkey" FOREIGN KEY ("series_id") REFERENCES "fiscal_series"("id") ON DELETE RESTRICT ON UPDATE CASCADE;

-- AddForeignKey
ALTER TABLE "fiscal_document_lines" ADD CONSTRAINT "fiscal_document_lines_document_id_fkey" FOREIGN KEY ("document_id") REFERENCES "fiscal_documents"("id") ON DELETE CASCADE ON UPDATE CASCADE;
