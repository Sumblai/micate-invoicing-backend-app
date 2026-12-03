import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FiscalDocumentLineModel = runtime.Types.Result.DefaultSelection<Prisma.$FiscalDocumentLinePayload>;
export type AggregateFiscalDocumentLine = {
    _count: FiscalDocumentLineCountAggregateOutputType | null;
    _avg: FiscalDocumentLineAvgAggregateOutputType | null;
    _sum: FiscalDocumentLineSumAggregateOutputType | null;
    _min: FiscalDocumentLineMinAggregateOutputType | null;
    _max: FiscalDocumentLineMaxAggregateOutputType | null;
};
export type FiscalDocumentLineAvgAggregateOutputType = {
    lineNumber: number | null;
    quantity: runtime.Decimal | null;
    unitPrice: runtime.Decimal | null;
    taxPercentage: runtime.Decimal | null;
    discountAmount: runtime.Decimal | null;
    netAmount: runtime.Decimal | null;
    taxAmount: runtime.Decimal | null;
};
export type FiscalDocumentLineSumAggregateOutputType = {
    lineNumber: number | null;
    quantity: runtime.Decimal | null;
    unitPrice: runtime.Decimal | null;
    taxPercentage: runtime.Decimal | null;
    discountAmount: runtime.Decimal | null;
    netAmount: runtime.Decimal | null;
    taxAmount: runtime.Decimal | null;
};
export type FiscalDocumentLineMinAggregateOutputType = {
    id: string | null;
    documentId: string | null;
    lineNumber: number | null;
    productCode: string | null;
    description: string | null;
    quantity: runtime.Decimal | null;
    unitPrice: runtime.Decimal | null;
    taxType: string | null;
    taxPercentage: runtime.Decimal | null;
    taxExemptionCode: string | null;
    taxExemptionReason: string | null;
    discountAmount: runtime.Decimal | null;
    netAmount: runtime.Decimal | null;
    taxAmount: runtime.Decimal | null;
};
export type FiscalDocumentLineMaxAggregateOutputType = {
    id: string | null;
    documentId: string | null;
    lineNumber: number | null;
    productCode: string | null;
    description: string | null;
    quantity: runtime.Decimal | null;
    unitPrice: runtime.Decimal | null;
    taxType: string | null;
    taxPercentage: runtime.Decimal | null;
    taxExemptionCode: string | null;
    taxExemptionReason: string | null;
    discountAmount: runtime.Decimal | null;
    netAmount: runtime.Decimal | null;
    taxAmount: runtime.Decimal | null;
};
export type FiscalDocumentLineCountAggregateOutputType = {
    id: number;
    documentId: number;
    lineNumber: number;
    productCode: number;
    description: number;
    quantity: number;
    unitPrice: number;
    taxType: number;
    taxPercentage: number;
    taxExemptionCode: number;
    taxExemptionReason: number;
    discountAmount: number;
    netAmount: number;
    taxAmount: number;
    _all: number;
};
export type FiscalDocumentLineAvgAggregateInputType = {
    lineNumber?: true;
    quantity?: true;
    unitPrice?: true;
    taxPercentage?: true;
    discountAmount?: true;
    netAmount?: true;
    taxAmount?: true;
};
export type FiscalDocumentLineSumAggregateInputType = {
    lineNumber?: true;
    quantity?: true;
    unitPrice?: true;
    taxPercentage?: true;
    discountAmount?: true;
    netAmount?: true;
    taxAmount?: true;
};
export type FiscalDocumentLineMinAggregateInputType = {
    id?: true;
    documentId?: true;
    lineNumber?: true;
    productCode?: true;
    description?: true;
    quantity?: true;
    unitPrice?: true;
    taxType?: true;
    taxPercentage?: true;
    taxExemptionCode?: true;
    taxExemptionReason?: true;
    discountAmount?: true;
    netAmount?: true;
    taxAmount?: true;
};
export type FiscalDocumentLineMaxAggregateInputType = {
    id?: true;
    documentId?: true;
    lineNumber?: true;
    productCode?: true;
    description?: true;
    quantity?: true;
    unitPrice?: true;
    taxType?: true;
    taxPercentage?: true;
    taxExemptionCode?: true;
    taxExemptionReason?: true;
    discountAmount?: true;
    netAmount?: true;
    taxAmount?: true;
};
export type FiscalDocumentLineCountAggregateInputType = {
    id?: true;
    documentId?: true;
    lineNumber?: true;
    productCode?: true;
    description?: true;
    quantity?: true;
    unitPrice?: true;
    taxType?: true;
    taxPercentage?: true;
    taxExemptionCode?: true;
    taxExemptionReason?: true;
    discountAmount?: true;
    netAmount?: true;
    taxAmount?: true;
    _all?: true;
};
export type FiscalDocumentLineAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FiscalDocumentLineWhereInput;
    orderBy?: Prisma.FiscalDocumentLineOrderByWithRelationInput | Prisma.FiscalDocumentLineOrderByWithRelationInput[];
    cursor?: Prisma.FiscalDocumentLineWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FiscalDocumentLineCountAggregateInputType;
    _avg?: FiscalDocumentLineAvgAggregateInputType;
    _sum?: FiscalDocumentLineSumAggregateInputType;
    _min?: FiscalDocumentLineMinAggregateInputType;
    _max?: FiscalDocumentLineMaxAggregateInputType;
};
export type GetFiscalDocumentLineAggregateType<T extends FiscalDocumentLineAggregateArgs> = {
    [P in keyof T & keyof AggregateFiscalDocumentLine]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFiscalDocumentLine[P]> : Prisma.GetScalarType<T[P], AggregateFiscalDocumentLine[P]>;
};
export type FiscalDocumentLineGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FiscalDocumentLineWhereInput;
    orderBy?: Prisma.FiscalDocumentLineOrderByWithAggregationInput | Prisma.FiscalDocumentLineOrderByWithAggregationInput[];
    by: Prisma.FiscalDocumentLineScalarFieldEnum[] | Prisma.FiscalDocumentLineScalarFieldEnum;
    having?: Prisma.FiscalDocumentLineScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FiscalDocumentLineCountAggregateInputType | true;
    _avg?: FiscalDocumentLineAvgAggregateInputType;
    _sum?: FiscalDocumentLineSumAggregateInputType;
    _min?: FiscalDocumentLineMinAggregateInputType;
    _max?: FiscalDocumentLineMaxAggregateInputType;
};
export type FiscalDocumentLineGroupByOutputType = {
    id: string;
    documentId: string;
    lineNumber: number;
    productCode: string;
    description: string;
    quantity: runtime.Decimal;
    unitPrice: runtime.Decimal;
    taxType: string;
    taxPercentage: runtime.Decimal;
    taxExemptionCode: string | null;
    taxExemptionReason: string | null;
    discountAmount: runtime.Decimal;
    netAmount: runtime.Decimal;
    taxAmount: runtime.Decimal;
    _count: FiscalDocumentLineCountAggregateOutputType | null;
    _avg: FiscalDocumentLineAvgAggregateOutputType | null;
    _sum: FiscalDocumentLineSumAggregateOutputType | null;
    _min: FiscalDocumentLineMinAggregateOutputType | null;
    _max: FiscalDocumentLineMaxAggregateOutputType | null;
};
export type GetFiscalDocumentLineGroupByPayload<T extends FiscalDocumentLineGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FiscalDocumentLineGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FiscalDocumentLineGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FiscalDocumentLineGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FiscalDocumentLineGroupByOutputType[P]>;
}>>;
export type FiscalDocumentLineWhereInput = {
    AND?: Prisma.FiscalDocumentLineWhereInput | Prisma.FiscalDocumentLineWhereInput[];
    OR?: Prisma.FiscalDocumentLineWhereInput[];
    NOT?: Prisma.FiscalDocumentLineWhereInput | Prisma.FiscalDocumentLineWhereInput[];
    id?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    documentId?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    lineNumber?: Prisma.IntFilter<"FiscalDocumentLine"> | number;
    productCode?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    description?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    quantity?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    taxPercentage?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.StringNullableFilter<"FiscalDocumentLine"> | string | null;
    taxExemptionReason?: Prisma.StringNullableFilter<"FiscalDocumentLine"> | string | null;
    discountAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    document?: Prisma.XOR<Prisma.FiscalDocumentScalarRelationFilter, Prisma.FiscalDocumentWhereInput>;
};
export type FiscalDocumentLineOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrder;
    productCode?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unitPrice?: Prisma.SortOrder;
    taxType?: Prisma.SortOrder;
    taxPercentage?: Prisma.SortOrder;
    taxExemptionCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    taxExemptionReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    netAmount?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
    document?: Prisma.FiscalDocumentOrderByWithRelationInput;
};
export type FiscalDocumentLineWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.FiscalDocumentLineWhereInput | Prisma.FiscalDocumentLineWhereInput[];
    OR?: Prisma.FiscalDocumentLineWhereInput[];
    NOT?: Prisma.FiscalDocumentLineWhereInput | Prisma.FiscalDocumentLineWhereInput[];
    documentId?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    lineNumber?: Prisma.IntFilter<"FiscalDocumentLine"> | number;
    productCode?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    description?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    quantity?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    taxPercentage?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.StringNullableFilter<"FiscalDocumentLine"> | string | null;
    taxExemptionReason?: Prisma.StringNullableFilter<"FiscalDocumentLine"> | string | null;
    discountAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    document?: Prisma.XOR<Prisma.FiscalDocumentScalarRelationFilter, Prisma.FiscalDocumentWhereInput>;
}, "id">;
export type FiscalDocumentLineOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrder;
    productCode?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unitPrice?: Prisma.SortOrder;
    taxType?: Prisma.SortOrder;
    taxPercentage?: Prisma.SortOrder;
    taxExemptionCode?: Prisma.SortOrderInput | Prisma.SortOrder;
    taxExemptionReason?: Prisma.SortOrderInput | Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    netAmount?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
    _count?: Prisma.FiscalDocumentLineCountOrderByAggregateInput;
    _avg?: Prisma.FiscalDocumentLineAvgOrderByAggregateInput;
    _max?: Prisma.FiscalDocumentLineMaxOrderByAggregateInput;
    _min?: Prisma.FiscalDocumentLineMinOrderByAggregateInput;
    _sum?: Prisma.FiscalDocumentLineSumOrderByAggregateInput;
};
export type FiscalDocumentLineScalarWhereWithAggregatesInput = {
    AND?: Prisma.FiscalDocumentLineScalarWhereWithAggregatesInput | Prisma.FiscalDocumentLineScalarWhereWithAggregatesInput[];
    OR?: Prisma.FiscalDocumentLineScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FiscalDocumentLineScalarWhereWithAggregatesInput | Prisma.FiscalDocumentLineScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"FiscalDocumentLine"> | string;
    documentId?: Prisma.StringWithAggregatesFilter<"FiscalDocumentLine"> | string;
    lineNumber?: Prisma.IntWithAggregatesFilter<"FiscalDocumentLine"> | number;
    productCode?: Prisma.StringWithAggregatesFilter<"FiscalDocumentLine"> | string;
    description?: Prisma.StringWithAggregatesFilter<"FiscalDocumentLine"> | string;
    quantity?: Prisma.DecimalWithAggregatesFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalWithAggregatesFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringWithAggregatesFilter<"FiscalDocumentLine"> | string;
    taxPercentage?: Prisma.DecimalWithAggregatesFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.StringNullableWithAggregatesFilter<"FiscalDocumentLine"> | string | null;
    taxExemptionReason?: Prisma.StringNullableWithAggregatesFilter<"FiscalDocumentLine"> | string | null;
    discountAmount?: Prisma.DecimalWithAggregatesFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalWithAggregatesFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalWithAggregatesFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineCreateInput = {
    id?: string;
    lineNumber: number;
    productCode: string;
    description: string;
    quantity: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: string;
    taxPercentage: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: string | null;
    taxExemptionReason?: string | null;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    document: Prisma.FiscalDocumentCreateNestedOneWithoutLinesInput;
};
export type FiscalDocumentLineUncheckedCreateInput = {
    id?: string;
    documentId: string;
    lineNumber: number;
    productCode: string;
    description: string;
    quantity: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: string;
    taxPercentage: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: string | null;
    taxExemptionReason?: string | null;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    productCode?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFieldUpdateOperationsInput | string;
    taxPercentage?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    taxExemptionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    document?: Prisma.FiscalDocumentUpdateOneRequiredWithoutLinesNestedInput;
};
export type FiscalDocumentLineUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentId?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    productCode?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFieldUpdateOperationsInput | string;
    taxPercentage?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    taxExemptionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineCreateManyInput = {
    id?: string;
    documentId: string;
    lineNumber: number;
    productCode: string;
    description: string;
    quantity: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: string;
    taxPercentage: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: string | null;
    taxExemptionReason?: string | null;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    productCode?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFieldUpdateOperationsInput | string;
    taxPercentage?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    taxExemptionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    documentId?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    productCode?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFieldUpdateOperationsInput | string;
    taxPercentage?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    taxExemptionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineListRelationFilter = {
    every?: Prisma.FiscalDocumentLineWhereInput;
    some?: Prisma.FiscalDocumentLineWhereInput;
    none?: Prisma.FiscalDocumentLineWhereInput;
};
export type FiscalDocumentLineOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type FiscalDocumentLineCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrder;
    productCode?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unitPrice?: Prisma.SortOrder;
    taxType?: Prisma.SortOrder;
    taxPercentage?: Prisma.SortOrder;
    taxExemptionCode?: Prisma.SortOrder;
    taxExemptionReason?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    netAmount?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
};
export type FiscalDocumentLineAvgOrderByAggregateInput = {
    lineNumber?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unitPrice?: Prisma.SortOrder;
    taxPercentage?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    netAmount?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
};
export type FiscalDocumentLineMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrder;
    productCode?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unitPrice?: Prisma.SortOrder;
    taxType?: Prisma.SortOrder;
    taxPercentage?: Prisma.SortOrder;
    taxExemptionCode?: Prisma.SortOrder;
    taxExemptionReason?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    netAmount?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
};
export type FiscalDocumentLineMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    documentId?: Prisma.SortOrder;
    lineNumber?: Prisma.SortOrder;
    productCode?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unitPrice?: Prisma.SortOrder;
    taxType?: Prisma.SortOrder;
    taxPercentage?: Prisma.SortOrder;
    taxExemptionCode?: Prisma.SortOrder;
    taxExemptionReason?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    netAmount?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
};
export type FiscalDocumentLineSumOrderByAggregateInput = {
    lineNumber?: Prisma.SortOrder;
    quantity?: Prisma.SortOrder;
    unitPrice?: Prisma.SortOrder;
    taxPercentage?: Prisma.SortOrder;
    discountAmount?: Prisma.SortOrder;
    netAmount?: Prisma.SortOrder;
    taxAmount?: Prisma.SortOrder;
};
export type FiscalDocumentLineCreateNestedManyWithoutDocumentInput = {
    create?: Prisma.XOR<Prisma.FiscalDocumentLineCreateWithoutDocumentInput, Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput> | Prisma.FiscalDocumentLineCreateWithoutDocumentInput[] | Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput[];
    connectOrCreate?: Prisma.FiscalDocumentLineCreateOrConnectWithoutDocumentInput | Prisma.FiscalDocumentLineCreateOrConnectWithoutDocumentInput[];
    createMany?: Prisma.FiscalDocumentLineCreateManyDocumentInputEnvelope;
    connect?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
};
export type FiscalDocumentLineUncheckedCreateNestedManyWithoutDocumentInput = {
    create?: Prisma.XOR<Prisma.FiscalDocumentLineCreateWithoutDocumentInput, Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput> | Prisma.FiscalDocumentLineCreateWithoutDocumentInput[] | Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput[];
    connectOrCreate?: Prisma.FiscalDocumentLineCreateOrConnectWithoutDocumentInput | Prisma.FiscalDocumentLineCreateOrConnectWithoutDocumentInput[];
    createMany?: Prisma.FiscalDocumentLineCreateManyDocumentInputEnvelope;
    connect?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
};
export type FiscalDocumentLineUpdateManyWithoutDocumentNestedInput = {
    create?: Prisma.XOR<Prisma.FiscalDocumentLineCreateWithoutDocumentInput, Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput> | Prisma.FiscalDocumentLineCreateWithoutDocumentInput[] | Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput[];
    connectOrCreate?: Prisma.FiscalDocumentLineCreateOrConnectWithoutDocumentInput | Prisma.FiscalDocumentLineCreateOrConnectWithoutDocumentInput[];
    upsert?: Prisma.FiscalDocumentLineUpsertWithWhereUniqueWithoutDocumentInput | Prisma.FiscalDocumentLineUpsertWithWhereUniqueWithoutDocumentInput[];
    createMany?: Prisma.FiscalDocumentLineCreateManyDocumentInputEnvelope;
    set?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
    disconnect?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
    delete?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
    connect?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
    update?: Prisma.FiscalDocumentLineUpdateWithWhereUniqueWithoutDocumentInput | Prisma.FiscalDocumentLineUpdateWithWhereUniqueWithoutDocumentInput[];
    updateMany?: Prisma.FiscalDocumentLineUpdateManyWithWhereWithoutDocumentInput | Prisma.FiscalDocumentLineUpdateManyWithWhereWithoutDocumentInput[];
    deleteMany?: Prisma.FiscalDocumentLineScalarWhereInput | Prisma.FiscalDocumentLineScalarWhereInput[];
};
export type FiscalDocumentLineUncheckedUpdateManyWithoutDocumentNestedInput = {
    create?: Prisma.XOR<Prisma.FiscalDocumentLineCreateWithoutDocumentInput, Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput> | Prisma.FiscalDocumentLineCreateWithoutDocumentInput[] | Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput[];
    connectOrCreate?: Prisma.FiscalDocumentLineCreateOrConnectWithoutDocumentInput | Prisma.FiscalDocumentLineCreateOrConnectWithoutDocumentInput[];
    upsert?: Prisma.FiscalDocumentLineUpsertWithWhereUniqueWithoutDocumentInput | Prisma.FiscalDocumentLineUpsertWithWhereUniqueWithoutDocumentInput[];
    createMany?: Prisma.FiscalDocumentLineCreateManyDocumentInputEnvelope;
    set?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
    disconnect?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
    delete?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
    connect?: Prisma.FiscalDocumentLineWhereUniqueInput | Prisma.FiscalDocumentLineWhereUniqueInput[];
    update?: Prisma.FiscalDocumentLineUpdateWithWhereUniqueWithoutDocumentInput | Prisma.FiscalDocumentLineUpdateWithWhereUniqueWithoutDocumentInput[];
    updateMany?: Prisma.FiscalDocumentLineUpdateManyWithWhereWithoutDocumentInput | Prisma.FiscalDocumentLineUpdateManyWithWhereWithoutDocumentInput[];
    deleteMany?: Prisma.FiscalDocumentLineScalarWhereInput | Prisma.FiscalDocumentLineScalarWhereInput[];
};
export type FiscalDocumentLineCreateWithoutDocumentInput = {
    id?: string;
    lineNumber: number;
    productCode: string;
    description: string;
    quantity: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: string;
    taxPercentage: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: string | null;
    taxExemptionReason?: string | null;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineUncheckedCreateWithoutDocumentInput = {
    id?: string;
    lineNumber: number;
    productCode: string;
    description: string;
    quantity: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: string;
    taxPercentage: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: string | null;
    taxExemptionReason?: string | null;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineCreateOrConnectWithoutDocumentInput = {
    where: Prisma.FiscalDocumentLineWhereUniqueInput;
    create: Prisma.XOR<Prisma.FiscalDocumentLineCreateWithoutDocumentInput, Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput>;
};
export type FiscalDocumentLineCreateManyDocumentInputEnvelope = {
    data: Prisma.FiscalDocumentLineCreateManyDocumentInput | Prisma.FiscalDocumentLineCreateManyDocumentInput[];
    skipDuplicates?: boolean;
};
export type FiscalDocumentLineUpsertWithWhereUniqueWithoutDocumentInput = {
    where: Prisma.FiscalDocumentLineWhereUniqueInput;
    update: Prisma.XOR<Prisma.FiscalDocumentLineUpdateWithoutDocumentInput, Prisma.FiscalDocumentLineUncheckedUpdateWithoutDocumentInput>;
    create: Prisma.XOR<Prisma.FiscalDocumentLineCreateWithoutDocumentInput, Prisma.FiscalDocumentLineUncheckedCreateWithoutDocumentInput>;
};
export type FiscalDocumentLineUpdateWithWhereUniqueWithoutDocumentInput = {
    where: Prisma.FiscalDocumentLineWhereUniqueInput;
    data: Prisma.XOR<Prisma.FiscalDocumentLineUpdateWithoutDocumentInput, Prisma.FiscalDocumentLineUncheckedUpdateWithoutDocumentInput>;
};
export type FiscalDocumentLineUpdateManyWithWhereWithoutDocumentInput = {
    where: Prisma.FiscalDocumentLineScalarWhereInput;
    data: Prisma.XOR<Prisma.FiscalDocumentLineUpdateManyMutationInput, Prisma.FiscalDocumentLineUncheckedUpdateManyWithoutDocumentInput>;
};
export type FiscalDocumentLineScalarWhereInput = {
    AND?: Prisma.FiscalDocumentLineScalarWhereInput | Prisma.FiscalDocumentLineScalarWhereInput[];
    OR?: Prisma.FiscalDocumentLineScalarWhereInput[];
    NOT?: Prisma.FiscalDocumentLineScalarWhereInput | Prisma.FiscalDocumentLineScalarWhereInput[];
    id?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    documentId?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    lineNumber?: Prisma.IntFilter<"FiscalDocumentLine"> | number;
    productCode?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    description?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    quantity?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFilter<"FiscalDocumentLine"> | string;
    taxPercentage?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.StringNullableFilter<"FiscalDocumentLine"> | string | null;
    taxExemptionReason?: Prisma.StringNullableFilter<"FiscalDocumentLine"> | string | null;
    discountAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFilter<"FiscalDocumentLine"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineCreateManyDocumentInput = {
    id?: string;
    lineNumber: number;
    productCode: string;
    description: string;
    quantity: runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: string;
    taxPercentage: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: string | null;
    taxExemptionReason?: string | null;
    discountAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineUpdateWithoutDocumentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    productCode?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFieldUpdateOperationsInput | string;
    taxPercentage?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    taxExemptionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineUncheckedUpdateWithoutDocumentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    productCode?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFieldUpdateOperationsInput | string;
    taxPercentage?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    taxExemptionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineUncheckedUpdateManyWithoutDocumentInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    lineNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    productCode?: Prisma.StringFieldUpdateOperationsInput | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    quantity?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    unitPrice?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxType?: Prisma.StringFieldUpdateOperationsInput | string;
    taxPercentage?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxExemptionCode?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    taxExemptionReason?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    discountAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    netAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    taxAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type FiscalDocumentLineSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    documentId?: boolean;
    lineNumber?: boolean;
    productCode?: boolean;
    description?: boolean;
    quantity?: boolean;
    unitPrice?: boolean;
    taxType?: boolean;
    taxPercentage?: boolean;
    taxExemptionCode?: boolean;
    taxExemptionReason?: boolean;
    discountAmount?: boolean;
    netAmount?: boolean;
    taxAmount?: boolean;
    document?: boolean | Prisma.FiscalDocumentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fiscalDocumentLine"]>;
export type FiscalDocumentLineSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    documentId?: boolean;
    lineNumber?: boolean;
    productCode?: boolean;
    description?: boolean;
    quantity?: boolean;
    unitPrice?: boolean;
    taxType?: boolean;
    taxPercentage?: boolean;
    taxExemptionCode?: boolean;
    taxExemptionReason?: boolean;
    discountAmount?: boolean;
    netAmount?: boolean;
    taxAmount?: boolean;
    document?: boolean | Prisma.FiscalDocumentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fiscalDocumentLine"]>;
export type FiscalDocumentLineSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    documentId?: boolean;
    lineNumber?: boolean;
    productCode?: boolean;
    description?: boolean;
    quantity?: boolean;
    unitPrice?: boolean;
    taxType?: boolean;
    taxPercentage?: boolean;
    taxExemptionCode?: boolean;
    taxExemptionReason?: boolean;
    discountAmount?: boolean;
    netAmount?: boolean;
    taxAmount?: boolean;
    document?: boolean | Prisma.FiscalDocumentDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fiscalDocumentLine"]>;
export type FiscalDocumentLineSelectScalar = {
    id?: boolean;
    documentId?: boolean;
    lineNumber?: boolean;
    productCode?: boolean;
    description?: boolean;
    quantity?: boolean;
    unitPrice?: boolean;
    taxType?: boolean;
    taxPercentage?: boolean;
    taxExemptionCode?: boolean;
    taxExemptionReason?: boolean;
    discountAmount?: boolean;
    netAmount?: boolean;
    taxAmount?: boolean;
};
export type FiscalDocumentLineOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "documentId" | "lineNumber" | "productCode" | "description" | "quantity" | "unitPrice" | "taxType" | "taxPercentage" | "taxExemptionCode" | "taxExemptionReason" | "discountAmount" | "netAmount" | "taxAmount", ExtArgs["result"]["fiscalDocumentLine"]>;
export type FiscalDocumentLineInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    document?: boolean | Prisma.FiscalDocumentDefaultArgs<ExtArgs>;
};
export type FiscalDocumentLineIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    document?: boolean | Prisma.FiscalDocumentDefaultArgs<ExtArgs>;
};
export type FiscalDocumentLineIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    document?: boolean | Prisma.FiscalDocumentDefaultArgs<ExtArgs>;
};
export type $FiscalDocumentLinePayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FiscalDocumentLine";
    objects: {
        document: Prisma.$FiscalDocumentPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        documentId: string;
        lineNumber: number;
        productCode: string;
        description: string;
        quantity: runtime.Decimal;
        unitPrice: runtime.Decimal;
        taxType: string;
        taxPercentage: runtime.Decimal;
        taxExemptionCode: string | null;
        taxExemptionReason: string | null;
        discountAmount: runtime.Decimal;
        netAmount: runtime.Decimal;
        taxAmount: runtime.Decimal;
    }, ExtArgs["result"]["fiscalDocumentLine"]>;
    composites: {};
};
export type FiscalDocumentLineGetPayload<S extends boolean | null | undefined | FiscalDocumentLineDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload, S>;
export type FiscalDocumentLineCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FiscalDocumentLineFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FiscalDocumentLineCountAggregateInputType | true;
};
export interface FiscalDocumentLineDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FiscalDocumentLine'];
        meta: {
            name: 'FiscalDocumentLine';
        };
    };
    findUnique<T extends FiscalDocumentLineFindUniqueArgs>(args: Prisma.SelectSubset<T, FiscalDocumentLineFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentLineClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FiscalDocumentLineFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FiscalDocumentLineFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentLineClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FiscalDocumentLineFindFirstArgs>(args?: Prisma.SelectSubset<T, FiscalDocumentLineFindFirstArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentLineClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FiscalDocumentLineFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FiscalDocumentLineFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentLineClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FiscalDocumentLineFindManyArgs>(args?: Prisma.SelectSubset<T, FiscalDocumentLineFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FiscalDocumentLineCreateArgs>(args: Prisma.SelectSubset<T, FiscalDocumentLineCreateArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentLineClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FiscalDocumentLineCreateManyArgs>(args?: Prisma.SelectSubset<T, FiscalDocumentLineCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FiscalDocumentLineCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FiscalDocumentLineCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FiscalDocumentLineDeleteArgs>(args: Prisma.SelectSubset<T, FiscalDocumentLineDeleteArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentLineClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FiscalDocumentLineUpdateArgs>(args: Prisma.SelectSubset<T, FiscalDocumentLineUpdateArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentLineClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FiscalDocumentLineDeleteManyArgs>(args?: Prisma.SelectSubset<T, FiscalDocumentLineDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FiscalDocumentLineUpdateManyArgs>(args: Prisma.SelectSubset<T, FiscalDocumentLineUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FiscalDocumentLineUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FiscalDocumentLineUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FiscalDocumentLineUpsertArgs>(args: Prisma.SelectSubset<T, FiscalDocumentLineUpsertArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentLineClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentLinePayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FiscalDocumentLineCountArgs>(args?: Prisma.Subset<T, FiscalDocumentLineCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FiscalDocumentLineCountAggregateOutputType> : number>;
    aggregate<T extends FiscalDocumentLineAggregateArgs>(args: Prisma.Subset<T, FiscalDocumentLineAggregateArgs>): Prisma.PrismaPromise<GetFiscalDocumentLineAggregateType<T>>;
    groupBy<T extends FiscalDocumentLineGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FiscalDocumentLineGroupByArgs['orderBy'];
    } : {
        orderBy?: FiscalDocumentLineGroupByArgs['orderBy'];
    }, OrderFields extends Prisma.ExcludeUnderscoreKeys<Prisma.Keys<Prisma.MaybeTupleToUnion<T['orderBy']>>>, ByFields extends Prisma.MaybeTupleToUnion<T['by']>, ByValid extends Prisma.Has<ByFields, OrderFields>, HavingFields extends Prisma.GetHavingFields<T['having']>, HavingValid extends Prisma.Has<ByFields, HavingFields>, ByEmpty extends T['by'] extends never[] ? Prisma.True : Prisma.False, InputErrors extends ByEmpty extends Prisma.True ? `Error: "by" must not be empty.` : HavingValid extends Prisma.False ? {
        [P in HavingFields]: P extends ByFields ? never : P extends string ? `Error: Field "${P}" used in "having" needs to be provided in "by".` : [
            Error,
            'Field ',
            P,
            ` in "having" needs to be provided in "by"`
        ];
    }[HavingFields] : 'take' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "take", you also need to provide "orderBy"' : 'skip' extends Prisma.Keys<T> ? 'orderBy' extends Prisma.Keys<T> ? ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields] : 'Error: If you provide "skip", you also need to provide "orderBy"' : ByValid extends Prisma.True ? {} : {
        [P in OrderFields]: P extends ByFields ? never : `Error: Field "${P}" in "orderBy" needs to be provided in "by"`;
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FiscalDocumentLineGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFiscalDocumentLineGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FiscalDocumentLineFieldRefs;
}
export interface Prisma__FiscalDocumentLineClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    document<T extends Prisma.FiscalDocumentDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FiscalDocumentDefaultArgs<ExtArgs>>): Prisma.Prisma__FiscalDocumentClient<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FiscalDocumentLineFieldRefs {
    readonly id: Prisma.FieldRef<"FiscalDocumentLine", 'String'>;
    readonly documentId: Prisma.FieldRef<"FiscalDocumentLine", 'String'>;
    readonly lineNumber: Prisma.FieldRef<"FiscalDocumentLine", 'Int'>;
    readonly productCode: Prisma.FieldRef<"FiscalDocumentLine", 'String'>;
    readonly description: Prisma.FieldRef<"FiscalDocumentLine", 'String'>;
    readonly quantity: Prisma.FieldRef<"FiscalDocumentLine", 'Decimal'>;
    readonly unitPrice: Prisma.FieldRef<"FiscalDocumentLine", 'Decimal'>;
    readonly taxType: Prisma.FieldRef<"FiscalDocumentLine", 'String'>;
    readonly taxPercentage: Prisma.FieldRef<"FiscalDocumentLine", 'Decimal'>;
    readonly taxExemptionCode: Prisma.FieldRef<"FiscalDocumentLine", 'String'>;
    readonly taxExemptionReason: Prisma.FieldRef<"FiscalDocumentLine", 'String'>;
    readonly discountAmount: Prisma.FieldRef<"FiscalDocumentLine", 'Decimal'>;
    readonly netAmount: Prisma.FieldRef<"FiscalDocumentLine", 'Decimal'>;
    readonly taxAmount: Prisma.FieldRef<"FiscalDocumentLine", 'Decimal'>;
}
export type FiscalDocumentLineFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    where: Prisma.FiscalDocumentLineWhereUniqueInput;
};
export type FiscalDocumentLineFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    where: Prisma.FiscalDocumentLineWhereUniqueInput;
};
export type FiscalDocumentLineFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    where?: Prisma.FiscalDocumentLineWhereInput;
    orderBy?: Prisma.FiscalDocumentLineOrderByWithRelationInput | Prisma.FiscalDocumentLineOrderByWithRelationInput[];
    cursor?: Prisma.FiscalDocumentLineWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FiscalDocumentLineScalarFieldEnum | Prisma.FiscalDocumentLineScalarFieldEnum[];
};
export type FiscalDocumentLineFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    where?: Prisma.FiscalDocumentLineWhereInput;
    orderBy?: Prisma.FiscalDocumentLineOrderByWithRelationInput | Prisma.FiscalDocumentLineOrderByWithRelationInput[];
    cursor?: Prisma.FiscalDocumentLineWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FiscalDocumentLineScalarFieldEnum | Prisma.FiscalDocumentLineScalarFieldEnum[];
};
export type FiscalDocumentLineFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    where?: Prisma.FiscalDocumentLineWhereInput;
    orderBy?: Prisma.FiscalDocumentLineOrderByWithRelationInput | Prisma.FiscalDocumentLineOrderByWithRelationInput[];
    cursor?: Prisma.FiscalDocumentLineWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FiscalDocumentLineScalarFieldEnum | Prisma.FiscalDocumentLineScalarFieldEnum[];
};
export type FiscalDocumentLineCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FiscalDocumentLineCreateInput, Prisma.FiscalDocumentLineUncheckedCreateInput>;
};
export type FiscalDocumentLineCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FiscalDocumentLineCreateManyInput | Prisma.FiscalDocumentLineCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FiscalDocumentLineCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    data: Prisma.FiscalDocumentLineCreateManyInput | Prisma.FiscalDocumentLineCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.FiscalDocumentLineIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type FiscalDocumentLineUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FiscalDocumentLineUpdateInput, Prisma.FiscalDocumentLineUncheckedUpdateInput>;
    where: Prisma.FiscalDocumentLineWhereUniqueInput;
};
export type FiscalDocumentLineUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FiscalDocumentLineUpdateManyMutationInput, Prisma.FiscalDocumentLineUncheckedUpdateManyInput>;
    where?: Prisma.FiscalDocumentLineWhereInput;
    limit?: number;
};
export type FiscalDocumentLineUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FiscalDocumentLineUpdateManyMutationInput, Prisma.FiscalDocumentLineUncheckedUpdateManyInput>;
    where?: Prisma.FiscalDocumentLineWhereInput;
    limit?: number;
    include?: Prisma.FiscalDocumentLineIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type FiscalDocumentLineUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    where: Prisma.FiscalDocumentLineWhereUniqueInput;
    create: Prisma.XOR<Prisma.FiscalDocumentLineCreateInput, Prisma.FiscalDocumentLineUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FiscalDocumentLineUpdateInput, Prisma.FiscalDocumentLineUncheckedUpdateInput>;
};
export type FiscalDocumentLineDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
    where: Prisma.FiscalDocumentLineWhereUniqueInput;
};
export type FiscalDocumentLineDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FiscalDocumentLineWhereInput;
    limit?: number;
};
export type FiscalDocumentLineDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentLineSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentLineOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentLineInclude<ExtArgs> | null;
};
