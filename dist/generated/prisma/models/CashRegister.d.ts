import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CashRegisterModel = runtime.Types.Result.DefaultSelection<Prisma.$CashRegisterPayload>;
export type AggregateCashRegister = {
    _count: CashRegisterCountAggregateOutputType | null;
    _avg: CashRegisterAvgAggregateOutputType | null;
    _sum: CashRegisterSumAggregateOutputType | null;
    _min: CashRegisterMinAggregateOutputType | null;
    _max: CashRegisterMaxAggregateOutputType | null;
};
export type CashRegisterAvgAggregateOutputType = {
    openingAmount: runtime.Decimal | null;
    closingAmount: runtime.Decimal | null;
};
export type CashRegisterSumAggregateOutputType = {
    openingAmount: runtime.Decimal | null;
    closingAmount: runtime.Decimal | null;
};
export type CashRegisterMinAggregateOutputType = {
    id: string | null;
    companyId: string | null;
    status: string | null;
    openedBy: string | null;
    openedAt: Date | null;
    openingAmount: runtime.Decimal | null;
    closingAmount: runtime.Decimal | null;
    closedAt: Date | null;
    closedBy: string | null;
};
export type CashRegisterMaxAggregateOutputType = {
    id: string | null;
    companyId: string | null;
    status: string | null;
    openedBy: string | null;
    openedAt: Date | null;
    openingAmount: runtime.Decimal | null;
    closingAmount: runtime.Decimal | null;
    closedAt: Date | null;
    closedBy: string | null;
};
export type CashRegisterCountAggregateOutputType = {
    id: number;
    companyId: number;
    status: number;
    openedBy: number;
    openedAt: number;
    openingAmount: number;
    closingAmount: number;
    closedAt: number;
    closedBy: number;
    _all: number;
};
export type CashRegisterAvgAggregateInputType = {
    openingAmount?: true;
    closingAmount?: true;
};
export type CashRegisterSumAggregateInputType = {
    openingAmount?: true;
    closingAmount?: true;
};
export type CashRegisterMinAggregateInputType = {
    id?: true;
    companyId?: true;
    status?: true;
    openedBy?: true;
    openedAt?: true;
    openingAmount?: true;
    closingAmount?: true;
    closedAt?: true;
    closedBy?: true;
};
export type CashRegisterMaxAggregateInputType = {
    id?: true;
    companyId?: true;
    status?: true;
    openedBy?: true;
    openedAt?: true;
    openingAmount?: true;
    closingAmount?: true;
    closedAt?: true;
    closedBy?: true;
};
export type CashRegisterCountAggregateInputType = {
    id?: true;
    companyId?: true;
    status?: true;
    openedBy?: true;
    openedAt?: true;
    openingAmount?: true;
    closingAmount?: true;
    closedAt?: true;
    closedBy?: true;
    _all?: true;
};
export type CashRegisterAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CashRegisterWhereInput;
    orderBy?: Prisma.CashRegisterOrderByWithRelationInput | Prisma.CashRegisterOrderByWithRelationInput[];
    cursor?: Prisma.CashRegisterWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CashRegisterCountAggregateInputType;
    _avg?: CashRegisterAvgAggregateInputType;
    _sum?: CashRegisterSumAggregateInputType;
    _min?: CashRegisterMinAggregateInputType;
    _max?: CashRegisterMaxAggregateInputType;
};
export type GetCashRegisterAggregateType<T extends CashRegisterAggregateArgs> = {
    [P in keyof T & keyof AggregateCashRegister]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCashRegister[P]> : Prisma.GetScalarType<T[P], AggregateCashRegister[P]>;
};
export type CashRegisterGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CashRegisterWhereInput;
    orderBy?: Prisma.CashRegisterOrderByWithAggregationInput | Prisma.CashRegisterOrderByWithAggregationInput[];
    by: Prisma.CashRegisterScalarFieldEnum[] | Prisma.CashRegisterScalarFieldEnum;
    having?: Prisma.CashRegisterScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CashRegisterCountAggregateInputType | true;
    _avg?: CashRegisterAvgAggregateInputType;
    _sum?: CashRegisterSumAggregateInputType;
    _min?: CashRegisterMinAggregateInputType;
    _max?: CashRegisterMaxAggregateInputType;
};
export type CashRegisterGroupByOutputType = {
    id: string;
    companyId: string;
    status: string;
    openedBy: string;
    openedAt: Date;
    openingAmount: runtime.Decimal;
    closingAmount: runtime.Decimal | null;
    closedAt: Date | null;
    closedBy: string | null;
    _count: CashRegisterCountAggregateOutputType | null;
    _avg: CashRegisterAvgAggregateOutputType | null;
    _sum: CashRegisterSumAggregateOutputType | null;
    _min: CashRegisterMinAggregateOutputType | null;
    _max: CashRegisterMaxAggregateOutputType | null;
};
export type GetCashRegisterGroupByPayload<T extends CashRegisterGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CashRegisterGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CashRegisterGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CashRegisterGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CashRegisterGroupByOutputType[P]>;
}>>;
export type CashRegisterWhereInput = {
    AND?: Prisma.CashRegisterWhereInput | Prisma.CashRegisterWhereInput[];
    OR?: Prisma.CashRegisterWhereInput[];
    NOT?: Prisma.CashRegisterWhereInput | Prisma.CashRegisterWhereInput[];
    id?: Prisma.StringFilter<"CashRegister"> | string;
    companyId?: Prisma.StringFilter<"CashRegister"> | string;
    status?: Prisma.StringFilter<"CashRegister"> | string;
    openedBy?: Prisma.StringFilter<"CashRegister"> | string;
    openedAt?: Prisma.DateTimeFilter<"CashRegister"> | Date | string;
    openingAmount?: Prisma.DecimalFilter<"CashRegister"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.DecimalNullableFilter<"CashRegister"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.DateTimeNullableFilter<"CashRegister"> | Date | string | null;
    closedBy?: Prisma.StringNullableFilter<"CashRegister"> | string | null;
    movements?: Prisma.CashMovementListRelationFilter;
};
export type CashRegisterOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    openedBy?: Prisma.SortOrder;
    openedAt?: Prisma.SortOrder;
    openingAmount?: Prisma.SortOrder;
    closingAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    closedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    closedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    movements?: Prisma.CashMovementOrderByRelationAggregateInput;
};
export type CashRegisterWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.CashRegisterWhereInput | Prisma.CashRegisterWhereInput[];
    OR?: Prisma.CashRegisterWhereInput[];
    NOT?: Prisma.CashRegisterWhereInput | Prisma.CashRegisterWhereInput[];
    companyId?: Prisma.StringFilter<"CashRegister"> | string;
    status?: Prisma.StringFilter<"CashRegister"> | string;
    openedBy?: Prisma.StringFilter<"CashRegister"> | string;
    openedAt?: Prisma.DateTimeFilter<"CashRegister"> | Date | string;
    openingAmount?: Prisma.DecimalFilter<"CashRegister"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.DecimalNullableFilter<"CashRegister"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.DateTimeNullableFilter<"CashRegister"> | Date | string | null;
    closedBy?: Prisma.StringNullableFilter<"CashRegister"> | string | null;
    movements?: Prisma.CashMovementListRelationFilter;
}, "id">;
export type CashRegisterOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    openedBy?: Prisma.SortOrder;
    openedAt?: Prisma.SortOrder;
    openingAmount?: Prisma.SortOrder;
    closingAmount?: Prisma.SortOrderInput | Prisma.SortOrder;
    closedAt?: Prisma.SortOrderInput | Prisma.SortOrder;
    closedBy?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.CashRegisterCountOrderByAggregateInput;
    _avg?: Prisma.CashRegisterAvgOrderByAggregateInput;
    _max?: Prisma.CashRegisterMaxOrderByAggregateInput;
    _min?: Prisma.CashRegisterMinOrderByAggregateInput;
    _sum?: Prisma.CashRegisterSumOrderByAggregateInput;
};
export type CashRegisterScalarWhereWithAggregatesInput = {
    AND?: Prisma.CashRegisterScalarWhereWithAggregatesInput | Prisma.CashRegisterScalarWhereWithAggregatesInput[];
    OR?: Prisma.CashRegisterScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CashRegisterScalarWhereWithAggregatesInput | Prisma.CashRegisterScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CashRegister"> | string;
    companyId?: Prisma.StringWithAggregatesFilter<"CashRegister"> | string;
    status?: Prisma.StringWithAggregatesFilter<"CashRegister"> | string;
    openedBy?: Prisma.StringWithAggregatesFilter<"CashRegister"> | string;
    openedAt?: Prisma.DateTimeWithAggregatesFilter<"CashRegister"> | Date | string;
    openingAmount?: Prisma.DecimalWithAggregatesFilter<"CashRegister"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.DecimalNullableWithAggregatesFilter<"CashRegister"> | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.DateTimeNullableWithAggregatesFilter<"CashRegister"> | Date | string | null;
    closedBy?: Prisma.StringNullableWithAggregatesFilter<"CashRegister"> | string | null;
};
export type CashRegisterCreateInput = {
    id?: string;
    companyId: string;
    status?: string;
    openedBy: string;
    openedAt?: Date | string;
    openingAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Date | string | null;
    closedBy?: string | null;
    movements?: Prisma.CashMovementCreateNestedManyWithoutRegisterInput;
};
export type CashRegisterUncheckedCreateInput = {
    id?: string;
    companyId: string;
    status?: string;
    openedBy: string;
    openedAt?: Date | string;
    openingAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Date | string | null;
    closedBy?: string | null;
    movements?: Prisma.CashMovementUncheckedCreateNestedManyWithoutRegisterInput;
};
export type CashRegisterUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    openedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    openedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    openingAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    movements?: Prisma.CashMovementUpdateManyWithoutRegisterNestedInput;
};
export type CashRegisterUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    openedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    openedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    openingAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    movements?: Prisma.CashMovementUncheckedUpdateManyWithoutRegisterNestedInput;
};
export type CashRegisterCreateManyInput = {
    id?: string;
    companyId: string;
    status?: string;
    openedBy: string;
    openedAt?: Date | string;
    openingAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Date | string | null;
    closedBy?: string | null;
};
export type CashRegisterUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    openedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    openedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    openingAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type CashRegisterUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    openedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    openedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    openingAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type CashRegisterCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    openedBy?: Prisma.SortOrder;
    openedAt?: Prisma.SortOrder;
    openingAmount?: Prisma.SortOrder;
    closingAmount?: Prisma.SortOrder;
    closedAt?: Prisma.SortOrder;
    closedBy?: Prisma.SortOrder;
};
export type CashRegisterAvgOrderByAggregateInput = {
    openingAmount?: Prisma.SortOrder;
    closingAmount?: Prisma.SortOrder;
};
export type CashRegisterMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    openedBy?: Prisma.SortOrder;
    openedAt?: Prisma.SortOrder;
    openingAmount?: Prisma.SortOrder;
    closingAmount?: Prisma.SortOrder;
    closedAt?: Prisma.SortOrder;
    closedBy?: Prisma.SortOrder;
};
export type CashRegisterMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    openedBy?: Prisma.SortOrder;
    openedAt?: Prisma.SortOrder;
    openingAmount?: Prisma.SortOrder;
    closingAmount?: Prisma.SortOrder;
    closedAt?: Prisma.SortOrder;
    closedBy?: Prisma.SortOrder;
};
export type CashRegisterSumOrderByAggregateInput = {
    openingAmount?: Prisma.SortOrder;
    closingAmount?: Prisma.SortOrder;
};
export type CashRegisterNullableScalarRelationFilter = {
    is?: Prisma.CashRegisterWhereInput | null;
    isNot?: Prisma.CashRegisterWhereInput | null;
};
export type NullableDecimalFieldUpdateOperationsInput = {
    set?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    increment?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    decrement?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    multiply?: runtime.Decimal | runtime.DecimalJsLike | number | string;
    divide?: runtime.Decimal | runtime.DecimalJsLike | number | string;
};
export type CashRegisterCreateNestedOneWithoutMovementsInput = {
    create?: Prisma.XOR<Prisma.CashRegisterCreateWithoutMovementsInput, Prisma.CashRegisterUncheckedCreateWithoutMovementsInput>;
    connectOrCreate?: Prisma.CashRegisterCreateOrConnectWithoutMovementsInput;
    connect?: Prisma.CashRegisterWhereUniqueInput;
};
export type CashRegisterUpdateOneWithoutMovementsNestedInput = {
    create?: Prisma.XOR<Prisma.CashRegisterCreateWithoutMovementsInput, Prisma.CashRegisterUncheckedCreateWithoutMovementsInput>;
    connectOrCreate?: Prisma.CashRegisterCreateOrConnectWithoutMovementsInput;
    upsert?: Prisma.CashRegisterUpsertWithoutMovementsInput;
    disconnect?: Prisma.CashRegisterWhereInput | boolean;
    delete?: Prisma.CashRegisterWhereInput | boolean;
    connect?: Prisma.CashRegisterWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.CashRegisterUpdateToOneWithWhereWithoutMovementsInput, Prisma.CashRegisterUpdateWithoutMovementsInput>, Prisma.CashRegisterUncheckedUpdateWithoutMovementsInput>;
};
export type CashRegisterCreateWithoutMovementsInput = {
    id?: string;
    companyId: string;
    status?: string;
    openedBy: string;
    openedAt?: Date | string;
    openingAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Date | string | null;
    closedBy?: string | null;
};
export type CashRegisterUncheckedCreateWithoutMovementsInput = {
    id?: string;
    companyId: string;
    status?: string;
    openedBy: string;
    openedAt?: Date | string;
    openingAmount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Date | string | null;
    closedBy?: string | null;
};
export type CashRegisterCreateOrConnectWithoutMovementsInput = {
    where: Prisma.CashRegisterWhereUniqueInput;
    create: Prisma.XOR<Prisma.CashRegisterCreateWithoutMovementsInput, Prisma.CashRegisterUncheckedCreateWithoutMovementsInput>;
};
export type CashRegisterUpsertWithoutMovementsInput = {
    update: Prisma.XOR<Prisma.CashRegisterUpdateWithoutMovementsInput, Prisma.CashRegisterUncheckedUpdateWithoutMovementsInput>;
    create: Prisma.XOR<Prisma.CashRegisterCreateWithoutMovementsInput, Prisma.CashRegisterUncheckedCreateWithoutMovementsInput>;
    where?: Prisma.CashRegisterWhereInput;
};
export type CashRegisterUpdateToOneWithWhereWithoutMovementsInput = {
    where?: Prisma.CashRegisterWhereInput;
    data: Prisma.XOR<Prisma.CashRegisterUpdateWithoutMovementsInput, Prisma.CashRegisterUncheckedUpdateWithoutMovementsInput>;
};
export type CashRegisterUpdateWithoutMovementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    openedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    openedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    openingAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type CashRegisterUncheckedUpdateWithoutMovementsInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    status?: Prisma.StringFieldUpdateOperationsInput | string;
    openedBy?: Prisma.StringFieldUpdateOperationsInput | string;
    openedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    openingAmount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    closingAmount?: Prisma.NullableDecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string | null;
    closedAt?: Prisma.NullableDateTimeFieldUpdateOperationsInput | Date | string | null;
    closedBy?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type CashRegisterCountOutputType = {
    movements: number;
};
export type CashRegisterCountOutputTypeSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    movements?: boolean | CashRegisterCountOutputTypeCountMovementsArgs;
};
export type CashRegisterCountOutputTypeDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterCountOutputTypeSelect<ExtArgs> | null;
};
export type CashRegisterCountOutputTypeCountMovementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CashMovementWhereInput;
};
export type CashRegisterSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    status?: boolean;
    openedBy?: boolean;
    openedAt?: boolean;
    openingAmount?: boolean;
    closingAmount?: boolean;
    closedAt?: boolean;
    closedBy?: boolean;
    movements?: boolean | Prisma.CashRegister$movementsArgs<ExtArgs>;
    _count?: boolean | Prisma.CashRegisterCountOutputTypeDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["cashRegister"]>;
export type CashRegisterSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    status?: boolean;
    openedBy?: boolean;
    openedAt?: boolean;
    openingAmount?: boolean;
    closingAmount?: boolean;
    closedAt?: boolean;
    closedBy?: boolean;
}, ExtArgs["result"]["cashRegister"]>;
export type CashRegisterSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    status?: boolean;
    openedBy?: boolean;
    openedAt?: boolean;
    openingAmount?: boolean;
    closingAmount?: boolean;
    closedAt?: boolean;
    closedBy?: boolean;
}, ExtArgs["result"]["cashRegister"]>;
export type CashRegisterSelectScalar = {
    id?: boolean;
    companyId?: boolean;
    status?: boolean;
    openedBy?: boolean;
    openedAt?: boolean;
    openingAmount?: boolean;
    closingAmount?: boolean;
    closedAt?: boolean;
    closedBy?: boolean;
};
export type CashRegisterOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "companyId" | "status" | "openedBy" | "openedAt" | "openingAmount" | "closingAmount" | "closedAt" | "closedBy", ExtArgs["result"]["cashRegister"]>;
export type CashRegisterInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    movements?: boolean | Prisma.CashRegister$movementsArgs<ExtArgs>;
    _count?: boolean | Prisma.CashRegisterCountOutputTypeDefaultArgs<ExtArgs>;
};
export type CashRegisterIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type CashRegisterIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {};
export type $CashRegisterPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CashRegister";
    objects: {
        movements: Prisma.$CashMovementPayload<ExtArgs>[];
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        companyId: string;
        status: string;
        openedBy: string;
        openedAt: Date;
        openingAmount: runtime.Decimal;
        closingAmount: runtime.Decimal | null;
        closedAt: Date | null;
        closedBy: string | null;
    }, ExtArgs["result"]["cashRegister"]>;
    composites: {};
};
export type CashRegisterGetPayload<S extends boolean | null | undefined | CashRegisterDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload, S>;
export type CashRegisterCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CashRegisterFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CashRegisterCountAggregateInputType | true;
};
export interface CashRegisterDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CashRegister'];
        meta: {
            name: 'CashRegister';
        };
    };
    findUnique<T extends CashRegisterFindUniqueArgs>(args: Prisma.SelectSubset<T, CashRegisterFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CashRegisterFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CashRegisterFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CashRegisterFindFirstArgs>(args?: Prisma.SelectSubset<T, CashRegisterFindFirstArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CashRegisterFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CashRegisterFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CashRegisterFindManyArgs>(args?: Prisma.SelectSubset<T, CashRegisterFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CashRegisterCreateArgs>(args: Prisma.SelectSubset<T, CashRegisterCreateArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CashRegisterCreateManyArgs>(args?: Prisma.SelectSubset<T, CashRegisterCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CashRegisterCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CashRegisterCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CashRegisterDeleteArgs>(args: Prisma.SelectSubset<T, CashRegisterDeleteArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CashRegisterUpdateArgs>(args: Prisma.SelectSubset<T, CashRegisterUpdateArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CashRegisterDeleteManyArgs>(args?: Prisma.SelectSubset<T, CashRegisterDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CashRegisterUpdateManyArgs>(args: Prisma.SelectSubset<T, CashRegisterUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CashRegisterUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CashRegisterUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CashRegisterUpsertArgs>(args: Prisma.SelectSubset<T, CashRegisterUpsertArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CashRegisterCountArgs>(args?: Prisma.Subset<T, CashRegisterCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CashRegisterCountAggregateOutputType> : number>;
    aggregate<T extends CashRegisterAggregateArgs>(args: Prisma.Subset<T, CashRegisterAggregateArgs>): Prisma.PrismaPromise<GetCashRegisterAggregateType<T>>;
    groupBy<T extends CashRegisterGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CashRegisterGroupByArgs['orderBy'];
    } : {
        orderBy?: CashRegisterGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CashRegisterGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCashRegisterGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CashRegisterFieldRefs;
}
export interface Prisma__CashRegisterClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    movements<T extends Prisma.CashRegister$movementsArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CashRegister$movementsArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions> | Null>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CashRegisterFieldRefs {
    readonly id: Prisma.FieldRef<"CashRegister", 'String'>;
    readonly companyId: Prisma.FieldRef<"CashRegister", 'String'>;
    readonly status: Prisma.FieldRef<"CashRegister", 'String'>;
    readonly openedBy: Prisma.FieldRef<"CashRegister", 'String'>;
    readonly openedAt: Prisma.FieldRef<"CashRegister", 'DateTime'>;
    readonly openingAmount: Prisma.FieldRef<"CashRegister", 'Decimal'>;
    readonly closingAmount: Prisma.FieldRef<"CashRegister", 'Decimal'>;
    readonly closedAt: Prisma.FieldRef<"CashRegister", 'DateTime'>;
    readonly closedBy: Prisma.FieldRef<"CashRegister", 'String'>;
}
export type CashRegisterFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    where: Prisma.CashRegisterWhereUniqueInput;
};
export type CashRegisterFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    where: Prisma.CashRegisterWhereUniqueInput;
};
export type CashRegisterFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    where?: Prisma.CashRegisterWhereInput;
    orderBy?: Prisma.CashRegisterOrderByWithRelationInput | Prisma.CashRegisterOrderByWithRelationInput[];
    cursor?: Prisma.CashRegisterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CashRegisterScalarFieldEnum | Prisma.CashRegisterScalarFieldEnum[];
};
export type CashRegisterFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    where?: Prisma.CashRegisterWhereInput;
    orderBy?: Prisma.CashRegisterOrderByWithRelationInput | Prisma.CashRegisterOrderByWithRelationInput[];
    cursor?: Prisma.CashRegisterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CashRegisterScalarFieldEnum | Prisma.CashRegisterScalarFieldEnum[];
};
export type CashRegisterFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    where?: Prisma.CashRegisterWhereInput;
    orderBy?: Prisma.CashRegisterOrderByWithRelationInput | Prisma.CashRegisterOrderByWithRelationInput[];
    cursor?: Prisma.CashRegisterWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CashRegisterScalarFieldEnum | Prisma.CashRegisterScalarFieldEnum[];
};
export type CashRegisterCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CashRegisterCreateInput, Prisma.CashRegisterUncheckedCreateInput>;
};
export type CashRegisterCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CashRegisterCreateManyInput | Prisma.CashRegisterCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CashRegisterCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    data: Prisma.CashRegisterCreateManyInput | Prisma.CashRegisterCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CashRegisterUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CashRegisterUpdateInput, Prisma.CashRegisterUncheckedUpdateInput>;
    where: Prisma.CashRegisterWhereUniqueInput;
};
export type CashRegisterUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CashRegisterUpdateManyMutationInput, Prisma.CashRegisterUncheckedUpdateManyInput>;
    where?: Prisma.CashRegisterWhereInput;
    limit?: number;
};
export type CashRegisterUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CashRegisterUpdateManyMutationInput, Prisma.CashRegisterUncheckedUpdateManyInput>;
    where?: Prisma.CashRegisterWhereInput;
    limit?: number;
};
export type CashRegisterUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    where: Prisma.CashRegisterWhereUniqueInput;
    create: Prisma.XOR<Prisma.CashRegisterCreateInput, Prisma.CashRegisterUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CashRegisterUpdateInput, Prisma.CashRegisterUncheckedUpdateInput>;
};
export type CashRegisterDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    where: Prisma.CashRegisterWhereUniqueInput;
};
export type CashRegisterDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CashRegisterWhereInput;
    limit?: number;
};
export type CashRegister$movementsArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelect<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    include?: Prisma.CashMovementInclude<ExtArgs> | null;
    where?: Prisma.CashMovementWhereInput;
    orderBy?: Prisma.CashMovementOrderByWithRelationInput | Prisma.CashMovementOrderByWithRelationInput[];
    cursor?: Prisma.CashMovementWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.CashMovementScalarFieldEnum | Prisma.CashMovementScalarFieldEnum[];
};
export type CashRegisterDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
};
