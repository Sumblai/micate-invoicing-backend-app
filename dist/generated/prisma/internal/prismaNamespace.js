"use strict";
var __createBinding = (this && this.__createBinding) || (Object.create ? (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    var desc = Object.getOwnPropertyDescriptor(m, k);
    if (!desc || ("get" in desc ? !m.__esModule : desc.writable || desc.configurable)) {
      desc = { enumerable: true, get: function() { return m[k]; } };
    }
    Object.defineProperty(o, k2, desc);
}) : (function(o, m, k, k2) {
    if (k2 === undefined) k2 = k;
    o[k2] = m[k];
}));
var __setModuleDefault = (this && this.__setModuleDefault) || (Object.create ? (function(o, v) {
    Object.defineProperty(o, "default", { enumerable: true, value: v });
}) : function(o, v) {
    o["default"] = v;
});
var __importStar = (this && this.__importStar) || (function () {
    var ownKeys = function(o) {
        ownKeys = Object.getOwnPropertyNames || function (o) {
            var ar = [];
            for (var k in o) if (Object.prototype.hasOwnProperty.call(o, k)) ar[ar.length] = k;
            return ar;
        };
        return ownKeys(o);
    };
    return function (mod) {
        if (mod && mod.__esModule) return mod;
        var result = {};
        if (mod != null) for (var k = ownKeys(mod), i = 0; i < k.length; i++) if (k[i] !== "default") __createBinding(result, mod, k[i]);
        __setModuleDefault(result, mod);
        return result;
    };
})();
Object.defineProperty(exports, "__esModule", { value: true });
exports.defineExtension = exports.NullsOrder = exports.JsonNullValueFilter = exports.QueryMode = exports.JsonNullValueInput = exports.SortOrder = exports.CashMovementScalarFieldEnum = exports.CashRegisterScalarFieldEnum = exports.FiscalDocumentLineScalarFieldEnum = exports.FiscalDocumentScalarFieldEnum = exports.FiscalSeriesScalarFieldEnum = exports.SaleLineScalarFieldEnum = exports.SaleScalarFieldEnum = exports.StockMovementScalarFieldEnum = exports.StockItemScalarFieldEnum = exports.ProductScalarFieldEnum = exports.CategoryScalarFieldEnum = exports.AuditLogScalarFieldEnum = exports.EstablishmentScalarFieldEnum = exports.CompanyScalarFieldEnum = exports.PasswordResetScalarFieldEnum = exports.UserScalarFieldEnum = exports.ProfileScalarFieldEnum = exports.OutboxEventScalarFieldEnum = exports.TransactionIsolationLevel = exports.ModelName = exports.AnyNull = exports.JsonNull = exports.DbNull = exports.NullTypes = exports.prismaVersion = exports.getExtensionContext = exports.Decimal = exports.Sql = exports.raw = exports.join = exports.empty = exports.sql = exports.PrismaClientValidationError = exports.PrismaClientInitializationError = exports.PrismaClientRustPanicError = exports.PrismaClientUnknownRequestError = exports.PrismaClientKnownRequestError = void 0;
const runtime = __importStar(require("@prisma/client/runtime/client"));
exports.PrismaClientKnownRequestError = runtime.PrismaClientKnownRequestError;
exports.PrismaClientUnknownRequestError = runtime.PrismaClientUnknownRequestError;
exports.PrismaClientRustPanicError = runtime.PrismaClientRustPanicError;
exports.PrismaClientInitializationError = runtime.PrismaClientInitializationError;
exports.PrismaClientValidationError = runtime.PrismaClientValidationError;
exports.sql = runtime.sqltag;
exports.empty = runtime.empty;
exports.join = runtime.join;
exports.raw = runtime.raw;
exports.Sql = runtime.Sql;
exports.Decimal = runtime.Decimal;
exports.getExtensionContext = runtime.Extensions.getExtensionContext;
exports.prismaVersion = {
    client: "7.10.1",
    engine: "d1b3f377ca835d73fd50954a5e22128b9ebdd6b8"
};
exports.NullTypes = {
    DbNull: runtime.NullTypes.DbNull,
    JsonNull: runtime.NullTypes.JsonNull,
    AnyNull: runtime.NullTypes.AnyNull,
};
exports.DbNull = runtime.DbNull;
exports.JsonNull = runtime.JsonNull;
exports.AnyNull = runtime.AnyNull;
exports.ModelName = {
    OutboxEvent: 'OutboxEvent',
    Profile: 'Profile',
    User: 'User',
    PasswordReset: 'PasswordReset',
    Company: 'Company',
    Establishment: 'Establishment',
    AuditLog: 'AuditLog',
    Category: 'Category',
    Product: 'Product',
    StockItem: 'StockItem',
    StockMovement: 'StockMovement',
    Sale: 'Sale',
    SaleLine: 'SaleLine',
    FiscalSeries: 'FiscalSeries',
    FiscalDocument: 'FiscalDocument',
    FiscalDocumentLine: 'FiscalDocumentLine',
    CashRegister: 'CashRegister',
    CashMovement: 'CashMovement'
};
exports.TransactionIsolationLevel = runtime.makeStrictEnum({
    ReadUncommitted: 'ReadUncommitted',
    ReadCommitted: 'ReadCommitted',
    RepeatableRead: 'RepeatableRead',
    Serializable: 'Serializable'
});
exports.OutboxEventScalarFieldEnum = {
    id: 'id',
    eventType: 'eventType',
    aggregateType: 'aggregateType',
    aggregateId: 'aggregateId',
    payload: 'payload',
    occurredOn: 'occurredOn',
    publishedOn: 'publishedOn',
    attempts: 'attempts',
    lastError: 'lastError'
};
exports.ProfileScalarFieldEnum = {
    id: 'id',
    name: 'name',
    description: 'description',
    permissions: 'permissions',
    createdAt: 'createdAt'
};
exports.UserScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    name: 'name',
    email: 'email',
    passwordHash: 'passwordHash',
    profileId: 'profileId',
    active: 'active',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.PasswordResetScalarFieldEnum = {
    id: 'id',
    userId: 'userId',
    tokenHash: 'tokenHash',
    expiresAt: 'expiresAt',
    usedAt: 'usedAt',
    createdAt: 'createdAt'
};
exports.CompanyScalarFieldEnum = {
    id: 'id',
    name: 'name',
    vatNumber: 'vatNumber',
    vatRegime: 'vatRegime',
    address: 'address',
    phone: 'phone',
    email: 'email',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.EstablishmentScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    code: 'code',
    name: 'name',
    address: 'address',
    active: 'active',
    createdAt: 'createdAt'
};
exports.AuditLogScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    userId: 'userId',
    action: 'action',
    resource: 'resource',
    details: 'details',
    createdAt: 'createdAt'
};
exports.CategoryScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    name: 'name',
    description: 'description',
    createdAt: 'createdAt'
};
exports.ProductScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    code: 'code',
    name: 'name',
    description: 'description',
    barcode: 'barcode',
    productType: 'productType',
    unitOfMeasure: 'unitOfMeasure',
    categoryId: 'categoryId',
    purchasePrice: 'purchasePrice',
    salePrice: 'salePrice',
    active: 'active',
    createdAt: 'createdAt',
    updatedAt: 'updatedAt'
};
exports.StockItemScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    productId: 'productId',
    quantity: 'quantity',
    minQuantity: 'minQuantity',
    updatedAt: 'updatedAt'
};
exports.StockMovementScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    productId: 'productId',
    type: 'type',
    quantity: 'quantity',
    reason: 'reason',
    referenceId: 'referenceId',
    userId: 'userId',
    createdAt: 'createdAt'
};
exports.SaleScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    number: 'number',
    operatorId: 'operatorId',
    customerId: 'customerId',
    status: 'status',
    subtotal: 'subtotal',
    discountTotal: 'discountTotal',
    total: 'total',
    paymentMethod: 'paymentMethod',
    amountPaid: 'amountPaid',
    changeGiven: 'changeGiven',
    createdAt: 'createdAt'
};
exports.SaleLineScalarFieldEnum = {
    id: 'id',
    saleId: 'saleId',
    productId: 'productId',
    productCode: 'productCode',
    description: 'description',
    quantity: 'quantity',
    unitPrice: 'unitPrice',
    discountPercentage: 'discountPercentage',
    lineTotal: 'lineTotal'
};
exports.FiscalSeriesScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    establishmentNumber: 'establishmentNumber',
    seriesYear: 'seriesYear',
    documentType: 'documentType',
    code: 'code',
    contingency: 'contingency',
    status: 'status',
    nextNumber: 'nextNumber',
    createdAt: 'createdAt'
};
exports.FiscalDocumentScalarFieldEnum = {
    id: 'id',
    seriesId: 'seriesId',
    documentType: 'documentType',
    documentNo: 'documentNo',
    documentStatus: 'documentStatus',
    rejectedDocumentNo: 'rejectedDocumentNo',
    saleId: 'saleId',
    companyId: 'companyId',
    establishmentNumber: 'establishmentNumber',
    customerTaxID: 'customerTaxID',
    customerCountry: 'customerCountry',
    customerName: 'customerName',
    documentDate: 'documentDate',
    netTotal: 'netTotal',
    taxPayable: 'taxPayable',
    grossTotal: 'grossTotal',
    reason: 'reason',
    referenceDocumentNo: 'referenceDocumentNo',
    previousHash: 'previousHash',
    hash: 'hash',
    jwsDocumentSignature: 'jwsDocumentSignature',
    issuanceMode: 'issuanceMode',
    submissionUuid: 'submissionUuid',
    requestId: 'requestId',
    agtStatus: 'agtStatus',
    agtError: 'agtError',
    issuedAt: 'issuedAt',
    submittedAt: 'submittedAt',
    validatedAt: 'validatedAt'
};
exports.FiscalDocumentLineScalarFieldEnum = {
    id: 'id',
    documentId: 'documentId',
    lineNumber: 'lineNumber',
    productCode: 'productCode',
    description: 'description',
    quantity: 'quantity',
    unitPrice: 'unitPrice',
    taxType: 'taxType',
    taxPercentage: 'taxPercentage',
    taxExemptionCode: 'taxExemptionCode',
    taxExemptionReason: 'taxExemptionReason',
    discountAmount: 'discountAmount',
    netAmount: 'netAmount',
    taxAmount: 'taxAmount'
};
exports.CashRegisterScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    status: 'status',
    openedBy: 'openedBy',
    openedAt: 'openedAt',
    openingAmount: 'openingAmount',
    closingAmount: 'closingAmount',
    closedAt: 'closedAt',
    closedBy: 'closedBy'
};
exports.CashMovementScalarFieldEnum = {
    id: 'id',
    companyId: 'companyId',
    registerId: 'registerId',
    kind: 'kind',
    amount: 'amount',
    description: 'description',
    referenceId: 'referenceId',
    userId: 'userId',
    createdAt: 'createdAt'
};
exports.SortOrder = {
    asc: 'asc',
    desc: 'desc'
};
exports.JsonNullValueInput = {
    JsonNull: exports.JsonNull
};
exports.QueryMode = {
    default: 'default',
    insensitive: 'insensitive'
};
exports.JsonNullValueFilter = {
    DbNull: exports.DbNull,
    JsonNull: exports.JsonNull,
    AnyNull: exports.AnyNull
};
exports.NullsOrder = {
    first: 'first',
    last: 'last'
};
exports.defineExtension = runtime.Extensions.defineExtension;
//# sourceMappingURL=prismaNamespace.js.map