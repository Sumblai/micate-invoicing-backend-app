import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type FiscalSeriesModel = runtime.Types.Result.DefaultSelection<Prisma.$FiscalSeriesPayload>;
export type AggregateFiscalSeries = {
    _count: FiscalSeriesCountAggregateOutputType | null;
    _avg: FiscalSeriesAvgAggregateOutputType | null;
    _sum: FiscalSeriesSumAggregateOutputType | null;
    _min: FiscalSeriesMinAggregateOutputType | null;
    _max: FiscalSeriesMaxAggregateOutputType | null;
};
export type FiscalSeriesAvgAggregateOutputType = {
    seriesYear: number | null;
    nextNumber: number | null;
};
export type FiscalSeriesSumAggregateOutputType = {
    seriesYear: number | null;
    nextNumber: number | null;
};
export type FiscalSeriesMinAggregateOutputType = {
    id: string | null;
    companyId: string | null;
    establishmentNumber: string | null;
    seriesYear: number | null;
    documentType: string | null;
    code: string | null;
    contingency: boolean | null;
    status: string | null;
    nextNumber: number | null;
    createdAt: Date | null;
};
export type FiscalSeriesMaxAggregateOutputType = {
    id: string | null;
    companyId: string | null;
    establishmentNumber: string | null;
    seriesYear: number | null;
    documentType: string | null;
    code: string | null;
    contingency: boolean | null;
    status: string | null;
    nextNumber: number | null;
    createdAt: Date | null;
};
export type FiscalSeriesCountAggregateOutputType = {
    id: number;
    companyId: number;
    establishmentNumber: number;
    seriesYear: number;
    documentType: number;
    code: number;
    contingency: number;
    status: number;
    nextNumber: number;
    createdAt: number;
    _all: number;
};
export type FiscalSeriesAvgAggregateInputType = {
    seriesYear?: true;
    nextNumber?: true;
};
export type FiscalSeriesSumAggregateInputType = {
    seriesYear?: true;
    nextNumber?: true;
};
export type FiscalSeriesMinAggregateInputType = {
    id?: true;
    companyId?: true;
    establishmentNumber?: true;
    seriesYear?: true;
    documentType?: true;
    code?: true;
    contingency?: true;
    status?: true;
    nextNumber?: true;
    createdAt?: true;
};
export type FiscalSeriesMaxAggregateInputType = {
    id?: true;
    companyId?: true;
    establishmentNumber?: true;
    seriesYear?: true;
    documentType?: true;
    code?: true;
    contingency?: true;
    status?: true;
    nextNumber?: true;
    createdAt?: true;
};
export type FiscalSeriesCountAggregateInputType = {
    id?: true;
    companyId?: true;
    establishmentNumber?: true;
    seriesYear?: true;
    documentType?: true;
    code?: true;
    contingency?: true;
    status?: true;
    nextNumber?: true;
    createdAt?: true;
    _all?: true;
};
export type FiscalSeriesAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FiscalSeriesWhereInput;
    orderBy?: Prisma.FiscalSeriesOrderByWithRelationInput | Prisma.FiscalSeriesOrderByWithRelationInput[];
    cursor?: Prisma.FiscalSeriesWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | FiscalSeriesCountAggregateInputType;
    _avg?: FiscalSeriesAvgAggregateInputType;
    _sum?: FiscalSeriesSumAggregateInputType;
    _min?: FiscalSeriesMinAggregateInputType;
    _max?: FiscalSeriesMaxAggregateInputType;
};
export type GetFiscalSeriesAggregateType<T extends FiscalSeriesAggregateArgs> = {
    [P in keyof T & keyof AggregateFiscalSeries]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateFiscalSeries[P]> : Prisma.GetScalarType<T[P], AggregateFiscalSeries[P]>;
};
export type FiscalSeriesGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FiscalSeriesWhereInput;
    orderBy?: Prisma.FiscalSeriesOrderByWithAggregationInput | Prisma.FiscalSeriesOrderByWithAggregationInput[];
    by: Prisma.FiscalSeriesScalarFieldEnum[] | Prisma.FiscalSeriesScalarFieldEnum;
    having?: Prisma.FiscalSeriesScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: FiscalSeriesCountAggregateInputType | true;
    _avg?: FiscalSeriesAvgAggregateInputType;
    _sum?: FiscalSeriesSumAggregateInputType;
    _min?: FiscalSeriesMinAggregateInputType;
    _max?: FiscalSeriesMaxAggregateInputType;
};
export type FiscalSeriesGroupByOutputType = {
    id: string;
    companyId: string;
    establishmentNumber: string;
    seriesYear: number;
    documentType: string;
    code: string;
    contingency: boolean;
    status: string;
    nextNumber: number;
    createdAt: Date;
    _count: FiscalSeriesCountAggregateOutputType | null;
    _avg: FiscalSeriesAvgAggregateOutputType | null;
    _sum: FiscalSeriesSumAggregateOutputType | null;
    _min: FiscalSeriesMinAggregateOutputType | null;
    _max: FiscalSeriesMaxAggregateOutputType | null;
};
export type GetFiscalSeriesGroupByPayload<T extends FiscalSeriesGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<FiscalSeriesGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof FiscalSeriesGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], FiscalSeriesGroupByOutputType[P]> : Prisma.GetScalarType<T[P], FiscalSeriesGroupByOutputType[P]>;
}>>;
export type FiscalSeriesWhereInput = {
    AND?: Prisma.FiscalSeriesWhereInput | Prisma.FiscalSeriesWhereInput[];
    OR?: Prisma.FiscalSeriesWhereInput[];
    NOT?: Prisma.FiscalSeriesWhereInput | Prisma.FiscalSeriesWhereInput[];
    id?: Prisma.StringFilter<"FiscalSeries"> | string;
    companyId?: Prisma.StringFilter<"FiscalSeries"> | string;
    establishmentNumber?: Prisma.StringFilter<"FiscalSeries"> | string;
    seriesYear?: Prisma.IntFilter<"FiscalSeries"> | number;
    documentType?: Prisma.StringFilter<"FiscalSeries"> | string;
    code?: Prisma.StringFilter<"FiscalSeries"> | string;
    contingency?: Prisma.BoolFilter<"FiscalSeries"> | boolean;
    status?: Prisma.StringFilter<"FiscalSeries"> | string;
    nextNumber?: Prisma.IntFilter<"FiscalSeries"> | number;
    createdAt?: Prisma.DateTimeFilter<"FiscalSeries"> | Date | string;
    documents?: Prisma.FiscalDocumentListRelationFilter;
};
export type FiscalSeriesOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    establishmentNumber?: Prisma.SortOrder;
    seriesYear?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    contingency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    nextNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    documents?: Prisma.FiscalDocumentOrderByRelationAggregateInput;
};
export type FiscalSeriesWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    companyId_code?: Prisma.FiscalSeriesCompanyIdCodeCompoundUniqueInput;
    AND?: Prisma.FiscalSeriesWhereInput | Prisma.FiscalSeriesWhereInput[];
    OR?: Prisma.FiscalSeriesWhereInput[];
    NOT?: Prisma.FiscalSeriesWhereInput | Prisma.FiscalSeriesWhereInput[];
    companyId?: Prisma.StringFilter<"FiscalSeries"> | string;
    establishmentNumber?: Prisma.StringFilter<"FiscalSeries"> | string;
    seriesYear?: Prisma.IntFilter<"FiscalSeries"> | number;
    documentType?: Prisma.StringFilter<"FiscalSeries"> | string;
    code?: Prisma.StringFilter<"FiscalSeries"> | string;
    contingency?: Prisma.BoolFilter<"FiscalSeries"> | boolean;
    status?: Prisma.StringFilter<"FiscalSeries"> | string;
    nextNumber?: Prisma.IntFilter<"FiscalSeries"> | number;
    createdAt?: Prisma.DateTimeFilter<"FiscalSeries"> | Date | string;
    documents?: Prisma.FiscalDocumentListRelationFilter;
}, "id" | "companyId_code">;
export type FiscalSeriesOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    establishmentNumber?: Prisma.SortOrder;
    seriesYear?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    contingency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    nextNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.FiscalSeriesCountOrderByAggregateInput;
    _avg?: Prisma.FiscalSeriesAvgOrderByAggregateInput;
    _max?: Prisma.FiscalSeriesMaxOrderByAggregateInput;
    _min?: Prisma.FiscalSeriesMinOrderByAggregateInput;
    _sum?: Prisma.FiscalSeriesSumOrderByAggregateInput;
};
export type FiscalSeriesScalarWhereWithAggregatesInput = {
    AND?: Prisma.FiscalSeriesScalarWhereWithAggregatesInput | Prisma.FiscalSeriesScalarWhereWithAggregatesInput[];
    OR?: Prisma.FiscalSeriesScalarWhereWithAggregatesInput[];
    NOT?: Prisma.FiscalSeriesScalarWhereWithAggregatesInput | Prisma.FiscalSeriesScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"FiscalSeries"> | string;
    companyId?: Prisma.StringWithAggregatesFilter<"FiscalSeries"> | string;
    establishmentNumber?: Prisma.StringWithAggregatesFilter<"FiscalSeries"> | string;
    seriesYear?: Prisma.IntWithAggregatesFilter<"FiscalSeries"> | number;
    documentType?: Prisma.StringWithAggregatesFilter<"FiscalSeries"> | string;
    code?: Prisma.StringWithAggregatesFilter<"FiscalSeries"> | string;
    contingency?: Prisma.BoolWithAggregatesFilter<"FiscalSeries"> | boolean;
    status?: Prisma.StringWithAggregatesFilter<"FiscalSeries"> | string;
    nextNumber?: Prisma.IntWithAggregatesFilter<"FiscalSeries"> | number;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"FiscalSeries"> | Date | string;
};
export type FiscalSeriesCreateInput = {
    id?: string;
    companyId: string;
    establishmentNumber: string;
    seriesYear: number;
    documentType: string;
    code: string;
    contingency?: boolean;
    status?: string;
    nextNumber?: number;
    createdAt?: Date | string;
    documents?: Prisma.FiscalDocumentCreateNestedManyWithoutSeriesInput;
};
export type FiscalSeriesUncheckedCreateInput = {
    id?: string;
    companyId: string;
    establishmentNumber: string;
    seriesYear: number;
    documentType: string;
    code: string;
    contingency?: boolean;
    status?: string;
    nextNumber?: number;
    createdAt?: Date | string;
    documents?: Prisma.FiscalDocumentUncheckedCreateNestedManyWithoutSeriesInput;
};
export type FiscalSeriesUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    establishmentNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    seriesYear?: Prisma.IntFieldUpdateOperationsInput | number;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    contingency?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    nextNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    documents?: Prisma.FiscalDocumentUpdateManyWithoutSeriesNestedInput;
};
export type FiscalSeriesUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    establishmentNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    seriesYear?: Prisma.IntFieldUpdateOperationsInput | number;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    contingency?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    nextNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    documents?: Prisma.FiscalDocumentUncheckedUpdateManyWithoutSeriesNestedInput;
};
export type FiscalSeriesCreateManyInput = {
    id?: string;
    companyId: string;
    establishmentNumber: string;
    seriesYear: number;
    documentType: string;
    code: string;
    contingency?: boolean;
    status?: string;
    nextNumber?: number;
    createdAt?: Date | string;
};
export type FiscalSeriesUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    establishmentNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    seriesYear?: Prisma.IntFieldUpdateOperationsInput | number;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    contingency?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    nextNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FiscalSeriesUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    establishmentNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    seriesYear?: Prisma.IntFieldUpdateOperationsInput | number;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    contingency?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    nextNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FiscalSeriesCompanyIdCodeCompoundUniqueInput = {
    companyId: string;
    code: string;
};
export type FiscalSeriesCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    establishmentNumber?: Prisma.SortOrder;
    seriesYear?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    contingency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    nextNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type FiscalSeriesAvgOrderByAggregateInput = {
    seriesYear?: Prisma.SortOrder;
    nextNumber?: Prisma.SortOrder;
};
export type FiscalSeriesMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    establishmentNumber?: Prisma.SortOrder;
    seriesYear?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    contingency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    nextNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type FiscalSeriesMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    establishmentNumber?: Prisma.SortOrder;
    seriesYear?: Prisma.SortOrder;
    documentType?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    contingency?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    nextNumber?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type FiscalSeriesSumOrderByAggregateInput = {
    seriesYear?: Prisma.SortOrder;
    nextNumber?: Prisma.SortOrder;
};
export type FiscalSeriesScalarRelationFilter = {
    is?: Prisma.FiscalSeriesWhereInput;
    isNot?: Prisma.FiscalSeriesWhereInput;
};
export type FiscalSeriesCreateNestedOneWithoutDocumentsInput = {
    create?: Prisma.XOR<Prisma.FiscalSeriesCreateWithoutDocumentsInput, Prisma.FiscalSeriesUncheckedCreateWithoutDocumentsInput>;
    connectOrCreate?: Prisma.FiscalSeriesCreateOrConnectWithoutDocumentsInput;
    connect?: Prisma.FiscalSeriesWhereUniqueInput;
};
export type FiscalSeriesUpdateOneRequiredWithoutDocumentsNestedInput = {
    create?: Prisma.XOR<Prisma.FiscalSeriesCreateWithoutDocumentsInput, Prisma.FiscalSeriesUncheckedCreateWithoutDocumentsInput>;
    connectOrCreate?: Prisma.FiscalSeriesCreateOrConnectWithoutDocumentsInput;
    upsert?: Prisma.FiscalSeriesUpsertWithoutDocumentsInput;
    connect?: Prisma.FiscalSeriesWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.FiscalSeriesUpdateToOneWithWhereWithoutDocumentsInput, Prisma.FiscalSeriesUpdateWithoutDocumentsInput>, Prisma.FiscalSeriesUncheckedUpdateWithoutDocumentsInput>;
};
export type FiscalSeriesCreateWithoutDocumentsInput = {
    id?: string;
    companyId: string;
    establishmentNumber: string;
    seriesYear: number;
    documentType: string;
    code: string;
    contingency?: boolean;
    status?: string;
    nextNumber?: number;
    createdAt?: Date | string;
};
export type FiscalSeriesUncheckedCreateWithoutDocumentsInput = {
    id?: string;
    companyId: string;
    establishmentNumber: string;
    seriesYear: number;
    documentType: string;
    code: string;
    contingency?: boolean;
    status?: string;
    nextNumber?: number;
    createdAt?: Date | string;
};
export type FiscalSeriesCreateOrConnectWithoutDocumentsInput = {
    where: Prisma.FiscalSeriesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FiscalSeriesCreateWithoutDocumentsInput, Prisma.FiscalSeriesUncheckedCreateWithoutDocumentsInput>;
};
export type FiscalSeriesUpsertWithoutDocumentsInput = {
    update: Prisma.XOR<Prisma.FiscalSeriesUpdateWithoutDocumentsInput, Prisma.FiscalSeriesUncheckedUpdateWithoutDocumentsInput>;
    create: Prisma.XOR<Prisma.FiscalSeriesCreateWithoutDocumentsInput, Prisma.FiscalSeriesUncheckedCreateWithoutDocumentsInput>;
    where?: Prisma.FiscalSeriesWhereInput;
};
export type FiscalSeriesUpdateToOneWithWhereWithoutDocumentsInput = {
    where?: Prisma.FiscalSeriesWhereInput;
    data: Prisma.XOR<Prisma.FiscalSeriesUpdateWithoutDocumentsInput, Prisma.FiscalSeriesUncheckedUpdateWithoutDocumentsInput>;
};
export type FiscalSeriesUpdateWithoutDocumentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    establishmentNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    seriesYear?: Prisma.IntFieldUpdateOperationsInput | number;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    contingency?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    nextNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FiscalSeriesUncheckedUpdateWithoutDocumentsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    establishmentNumber?: Prisma.StringFieldUpdateOperationsInput | string;
    seriesYear?: Prisma.IntFieldUpdateOperationsInput | number;
    documentType?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    contingency?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    nextNumber?: Prisma.IntFieldUpdateOperationsInput | number;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type FiscalSeriesCountOutputType = {
    documents: number;
};
export type FiscalSeriesCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    documents?: boolean | FiscalSeriesCountOutputTypeCountDocumentsArgs;
};
export type FiscalSeriesCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesCountOutputTypeSelect<ExtArgs> | null;
};
export type FiscalSeriesCountOutputTypeCountDocumentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FiscalDocumentWhereInput;
};
export type FiscalSeriesSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    establishmentNumber?: boolean;
    seriesYear?: boolean;
    documentType?: boolean;
    code?: boolean;
    contingency?: boolean;
    status?: boolean;
    nextNumber?: boolean;
    createdAt?: boolean;
    documents?: boolean | Prisma.FiscalSeries$documentsArgs<ExtArgs>;
    _count?: boolean | Prisma.FiscalSeriesCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["fiscalSeries"]>;
export type FiscalSeriesSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    establishmentNumber?: boolean;
    seriesYear?: boolean;
    documentType?: boolean;
    code?: boolean;
    contingency?: boolean;
    status?: boolean;
    nextNumber?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["fiscalSeries"]>;
export type FiscalSeriesSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    establishmentNumber?: boolean;
    seriesYear?: boolean;
    documentType?: boolean;
    code?: boolean;
    contingency?: boolean;
    status?: boolean;
    nextNumber?: boolean;
    createdAt?: boolean;
}, ExtArgs["result"]["fiscalSeries"]>;
export type FiscalSeriesSelectScalar = {
    id?: boolean;
    companyId?: boolean;
    establishmentNumber?: boolean;
    seriesYear?: boolean;
    documentType?: boolean;
    code?: boolean;
    contingency?: boolean;
    status?: boolean;
    nextNumber?: boolean;
    createdAt?: boolean;
};
export type FiscalSeriesOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "companyId" | "establishmentNumber" | "seriesYear" | "documentType" | "code" | "contingency" | "status" | "nextNumber" | "createdAt", ExtArgs["result"]["fiscalSeries"]>;
export type FiscalSeriesInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    documents?: boolean | Prisma.FiscalSeries$documentsArgs<ExtArgs>;
    _count?: boolean | Prisma.FiscalSeriesCountOutputTypeDefaultArgs<ExtArgs>;
};
export type FiscalSeriesIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type FiscalSeriesIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $FiscalSeriesPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "FiscalSeries";
    objects: {
        documents: Prisma.$FiscalDocumentPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        companyId: string;
        establishmentNumber: string;
        seriesYear: number;
        documentType: string;
        code: string;
        contingency: boolean;
        status: string;
        nextNumber: number;
        createdAt: Date;
    }, ExtArgs["result"]["fiscalSeries"]>;
    composites: {};
};
export type FiscalSeriesGetPayload<S extends boolean | null | undefined | FiscalSeriesDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload, S>;
export type FiscalSeriesCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<FiscalSeriesFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: FiscalSeriesCountAggregateInputType | true;
};
export interface FiscalSeriesDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['FiscalSeries'];
        meta: {
            name: 'FiscalSeries';
        };
    };
    findUnique<T extends FiscalSeriesFindUniqueArgs>(args: Prisma.SelectSubset<T, FiscalSeriesFindUniqueArgs<ExtArgs>>): Prisma.Prisma__FiscalSeriesClient<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends FiscalSeriesFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, FiscalSeriesFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__FiscalSeriesClient<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends FiscalSeriesFindFirstArgs>(args?: Prisma.SelectSubset<T, FiscalSeriesFindFirstArgs<ExtArgs>>): Prisma.Prisma__FiscalSeriesClient<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends FiscalSeriesFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, FiscalSeriesFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__FiscalSeriesClient<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends FiscalSeriesFindManyArgs>(args?: Prisma.SelectSubset<T, FiscalSeriesFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends FiscalSeriesCreateArgs>(args: Prisma.SelectSubset<T, FiscalSeriesCreateArgs<ExtArgs>>): Prisma.Prisma__FiscalSeriesClient<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends FiscalSeriesCreateManyArgs>(args?: Prisma.SelectSubset<T, FiscalSeriesCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends FiscalSeriesCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, FiscalSeriesCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends FiscalSeriesDeleteArgs>(args: Prisma.SelectSubset<T, FiscalSeriesDeleteArgs<ExtArgs>>): Prisma.Prisma__FiscalSeriesClient<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends FiscalSeriesUpdateArgs>(args: Prisma.SelectSubset<T, FiscalSeriesUpdateArgs<ExtArgs>>): Prisma.Prisma__FiscalSeriesClient<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends FiscalSeriesDeleteManyArgs>(args?: Prisma.SelectSubset<T, FiscalSeriesDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends FiscalSeriesUpdateManyArgs>(args: Prisma.SelectSubset<T, FiscalSeriesUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends FiscalSeriesUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, FiscalSeriesUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends FiscalSeriesUpsertArgs>(args: Prisma.SelectSubset<T, FiscalSeriesUpsertArgs<ExtArgs>>): Prisma.Prisma__FiscalSeriesClient<runtime.Types.Result.GetResult<Prisma.$FiscalSeriesPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends FiscalSeriesCountArgs>(args?: Prisma.Subset<T, FiscalSeriesCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], FiscalSeriesCountAggregateOutputType> : number>;
    aggregate<T extends FiscalSeriesAggregateArgs>(args: Prisma.Subset<T, FiscalSeriesAggregateArgs>): Prisma.PrismaPromise<GetFiscalSeriesAggregateType<T>>;
    groupBy<T extends FiscalSeriesGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: FiscalSeriesGroupByArgs['orderBy'];
    } : {
        orderBy?: FiscalSeriesGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, FiscalSeriesGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetFiscalSeriesGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: FiscalSeriesFieldRefs;
}
export interface Prisma__FiscalSeriesClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    documents<T extends Prisma.FiscalSeries$documentsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.FiscalSeries$documentsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$FiscalDocumentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface FiscalSeriesFieldRefs {
    readonly id: Prisma.FieldRef<"FiscalSeries", 'String'>;
    readonly companyId: Prisma.FieldRef<"FiscalSeries", 'String'>;
    readonly establishmentNumber: Prisma.FieldRef<"FiscalSeries", 'String'>;
    readonly seriesYear: Prisma.FieldRef<"FiscalSeries", 'Int'>;
    readonly documentType: Prisma.FieldRef<"FiscalSeries", 'String'>;
    readonly code: Prisma.FieldRef<"FiscalSeries", 'String'>;
    readonly contingency: Prisma.FieldRef<"FiscalSeries", 'Boolean'>;
    readonly status: Prisma.FieldRef<"FiscalSeries", 'String'>;
    readonly nextNumber: Prisma.FieldRef<"FiscalSeries", 'Int'>;
    readonly createdAt: Prisma.FieldRef<"FiscalSeries", 'DateTime'>;
}
export type FiscalSeriesFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    where: Prisma.FiscalSeriesWhereUniqueInput;
};
export type FiscalSeriesFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    where: Prisma.FiscalSeriesWhereUniqueInput;
};
export type FiscalSeriesFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    where?: Prisma.FiscalSeriesWhereInput;
    orderBy?: Prisma.FiscalSeriesOrderByWithRelationInput | Prisma.FiscalSeriesOrderByWithRelationInput[];
    cursor?: Prisma.FiscalSeriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FiscalSeriesScalarFieldEnum | Prisma.FiscalSeriesScalarFieldEnum[];
};
export type FiscalSeriesFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    where?: Prisma.FiscalSeriesWhereInput;
    orderBy?: Prisma.FiscalSeriesOrderByWithRelationInput | Prisma.FiscalSeriesOrderByWithRelationInput[];
    cursor?: Prisma.FiscalSeriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FiscalSeriesScalarFieldEnum | Prisma.FiscalSeriesScalarFieldEnum[];
};
export type FiscalSeriesFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    where?: Prisma.FiscalSeriesWhereInput;
    orderBy?: Prisma.FiscalSeriesOrderByWithRelationInput | Prisma.FiscalSeriesOrderByWithRelationInput[];
    cursor?: Prisma.FiscalSeriesWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FiscalSeriesScalarFieldEnum | Prisma.FiscalSeriesScalarFieldEnum[];
};
export type FiscalSeriesCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FiscalSeriesCreateInput, Prisma.FiscalSeriesUncheckedCreateInput>;
};
export type FiscalSeriesCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.FiscalSeriesCreateManyInput | Prisma.FiscalSeriesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FiscalSeriesCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    data: Prisma.FiscalSeriesCreateManyInput | Prisma.FiscalSeriesCreateManyInput[];
    skipDuplicates?: boolean;
};
export type FiscalSeriesUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FiscalSeriesUpdateInput, Prisma.FiscalSeriesUncheckedUpdateInput>;
    where: Prisma.FiscalSeriesWhereUniqueInput;
};
export type FiscalSeriesUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.FiscalSeriesUpdateManyMutationInput, Prisma.FiscalSeriesUncheckedUpdateManyInput>;
    where?: Prisma.FiscalSeriesWhereInput;
    limit?: number;
};
export type FiscalSeriesUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.FiscalSeriesUpdateManyMutationInput, Prisma.FiscalSeriesUncheckedUpdateManyInput>;
    where?: Prisma.FiscalSeriesWhereInput;
    limit?: number;
};
export type FiscalSeriesUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    where: Prisma.FiscalSeriesWhereUniqueInput;
    create: Prisma.XOR<Prisma.FiscalSeriesCreateInput, Prisma.FiscalSeriesUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.FiscalSeriesUpdateInput, Prisma.FiscalSeriesUncheckedUpdateInput>;
};
export type FiscalSeriesDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
    where: Prisma.FiscalSeriesWhereUniqueInput;
};
export type FiscalSeriesDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.FiscalSeriesWhereInput;
    limit?: number;
};
export type FiscalSeries$documentsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalDocumentSelect<ExtArgs> | null;
    omit?: Prisma.FiscalDocumentOmit<ExtArgs> | null;
    include?: Prisma.FiscalDocumentInclude<ExtArgs> | null;
    where?: Prisma.FiscalDocumentWhereInput;
    orderBy?: Prisma.FiscalDocumentOrderByWithRelationInput | Prisma.FiscalDocumentOrderByWithRelationInput[];
    cursor?: Prisma.FiscalDocumentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.FiscalDocumentScalarFieldEnum | Prisma.FiscalDocumentScalarFieldEnum[];
};
export type FiscalSeriesDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.FiscalSeriesSelect<ExtArgs> | null;
    omit?: Prisma.FiscalSeriesOmit<ExtArgs> | null;
    include?: Prisma.FiscalSeriesInclude<ExtArgs> | null;
};
