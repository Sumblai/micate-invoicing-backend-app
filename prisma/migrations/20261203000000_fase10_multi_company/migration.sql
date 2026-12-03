-- DropIndex
DROP INDEX "categories_name_key";

-- DropIndex
DROP INDEX "products_code_key";

-- DropIndex
DROP INDEX "products_barcode_key";

-- AlterTable
ALTER TABLE "users" ADD COLUMN "company_id" TEXT;

-- AlterTable
ALTER TABLE "audit_logs" ADD COLUMN     "company_id" TEXT;

-- AlterTable
ALTER TABLE "categories" ADD COLUMN "company_id" TEXT;

-- AlterTable
ALTER TABLE "products" ADD COLUMN "company_id" TEXT;

-- AlterTable
ALTER TABLE "stock_items" ADD COLUMN "company_id" TEXT;

-- AlterTable
ALTER TABLE "stock_movements" ADD COLUMN "company_id" TEXT;

-- AlterTable
ALTER TABLE "sales" ADD COLUMN "company_id" TEXT;

-- AlterTable
ALTER TABLE "cash_registers" ADD COLUMN "company_id" TEXT;

-- AlterTable
ALTER TABLE "cash_movements" ADD COLUMN "company_id" TEXT;


-- Backfill multi-empresa: empresa legada para dados existentes
INSERT INTO "companies" ("id", "name", "vat_number", "vat_regime", "address", "created_at", "updated_at")
SELECT '00000000-0000-4000-8000-000000000001', 'Empresa (migracao)', '00000000000', 'general', 'N/D', NOW(), NOW()
WHERE NOT EXISTS (SELECT 1 FROM "companies");

UPDATE "users" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;
UPDATE "categories" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;
UPDATE "products" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;
UPDATE "stock_items" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;
UPDATE "stock_movements" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;
UPDATE "sales" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;
UPDATE "cash_registers" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;
UPDATE "cash_movements" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;
UPDATE "audit_logs" SET "company_id" = (SELECT "id" FROM "companies" ORDER BY "created_at" LIMIT 1) WHERE "company_id" IS NULL;

ALTER TABLE "users" ALTER COLUMN "company_id" SET NOT NULL;
ALTER TABLE "categories" ALTER COLUMN "company_id" SET NOT NULL;
ALTER TABLE "products" ALTER COLUMN "company_id" SET NOT NULL;
ALTER TABLE "stock_items" ALTER COLUMN "company_id" SET NOT NULL;
ALTER TABLE "stock_movements" ALTER COLUMN "company_id" SET NOT NULL;
ALTER TABLE "sales" ALTER COLUMN "company_id" SET NOT NULL;
ALTER TABLE "cash_registers" ALTER COLUMN "company_id" SET NOT NULL;
ALTER TABLE "cash_movements" ALTER COLUMN "company_id" SET NOT NULL;
-- CreateIndex
CREATE UNIQUE INDEX "categories_company_id_name_key" ON "categories"("company_id", "name");

-- CreateIndex
CREATE UNIQUE INDEX "products_company_id_code_key" ON "products"("company_id", "code");

-- CreateIndex
CREATE UNIQUE INDEX "products_company_id_barcode_key" ON "products"("company_id", "barcode");
