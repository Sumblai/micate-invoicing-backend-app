import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type CashMovementModel = runtime.Types.Result.DefaultSelection<Prisma.$CashMovementPayload>;
export type AggregateCashMovement = {
    _count: CashMovementCountAggregateOutputType | null;
    _avg: CashMovementAvgAggregateOutputType | null;
    _sum: CashMovementSumAggregateOutputType | null;
    _min: CashMovementMinAggregateOutputType | null;
    _max: CashMovementMaxAggregateOutputType | null;
};
export type CashMovementAvgAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type CashMovementSumAggregateOutputType = {
    amount: runtime.Decimal | null;
};
export type CashMovementMinAggregateOutputType = {
    id: string | null;
    companyId: string | null;
    registerId: string | null;
    kind: string | null;
    amount: runtime.Decimal | null;
    description: string | null;
    referenceId: string | null;
    userId: string | null;
    createdAt: Date | null;
};
export type CashMovementMaxAggregateOutputType = {
    id: string | null;
    companyId: string | null;
    registerId: string | null;
    kind: string | null;
    amount: runtime.Decimal | null;
    description: string | null;
    referenceId: string | null;
    userId: string | null;
    createdAt: Date | null;
};
export type CashMovementCountAggregateOutputType = {
    id: number;
    companyId: number;
    registerId: number;
    kind: number;
    amount: number;
    description: number;
    referenceId: number;
    userId: number;
    createdAt: number;
    _all: number;
};
export type CashMovementAvgAggregateInputType = {
    amount?: true;
};
export type CashMovementSumAggregateInputType = {
    amount?: true;
};
export type CashMovementMinAggregateInputType = {
    id?: true;
    companyId?: true;
    registerId?: true;
    kind?: true;
    amount?: true;
    description?: true;
    referenceId?: true;
    userId?: true;
    createdAt?: true;
};
export type CashMovementMaxAggregateInputType = {
    id?: true;
    companyId?: true;
    registerId?: true;
    kind?: true;
    amount?: true;
    description?: true;
    referenceId?: true;
    userId?: true;
    createdAt?: true;
};
export type CashMovementCountAggregateInputType = {
    id?: true;
    companyId?: true;
    registerId?: true;
    kind?: true;
    amount?: true;
    description?: true;
    referenceId?: true;
    userId?: true;
    createdAt?: true;
    _all?: true;
};
export type CashMovementAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CashMovementWhereInput;
    orderBy?: Prisma.CashMovementOrderByWithRelationInput | Prisma.CashMovementOrderByWithRelationInput[];
    cursor?: Prisma.CashMovementWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | CashMovementCountAggregateInputType;
    _avg?: CashMovementAvgAggregateInputType;
    _sum?: CashMovementSumAggregateInputType;
    _min?: CashMovementMinAggregateInputType;
    _max?: CashMovementMaxAggregateInputType;
};
export type GetCashMovementAggregateType<T extends CashMovementAggregateArgs> = {
    [P in keyof T & keyof AggregateCashMovement]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateCashMovement[P]> : Prisma.GetScalarType<T[P], AggregateCashMovement[P]>;
};
export type CashMovementGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CashMovementWhereInput;
    orderBy?: Prisma.CashMovementOrderByWithAggregationInput | Prisma.CashMovementOrderByWithAggregationInput[];
    by: Prisma.CashMovementScalarFieldEnum[] | Prisma.CashMovementScalarFieldEnum;
    having?: Prisma.CashMovementScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: CashMovementCountAggregateInputType | true;
    _avg?: CashMovementAvgAggregateInputType;
    _sum?: CashMovementSumAggregateInputType;
    _min?: CashMovementMinAggregateInputType;
    _max?: CashMovementMaxAggregateInputType;
};
export type CashMovementGroupByOutputType = {
    id: string;
    companyId: string;
    registerId: string | null;
    kind: string;
    amount: runtime.Decimal;
    description: string;
    referenceId: string | null;
    userId: string | null;
    createdAt: Date;
    _count: CashMovementCountAggregateOutputType | null;
    _avg: CashMovementAvgAggregateOutputType | null;
    _sum: CashMovementSumAggregateOutputType | null;
    _min: CashMovementMinAggregateOutputType | null;
    _max: CashMovementMaxAggregateOutputType | null;
};
export type GetCashMovementGroupByPayload<T extends CashMovementGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<CashMovementGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof CashMovementGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], CashMovementGroupByOutputType[P]> : Prisma.GetScalarType<T[P], CashMovementGroupByOutputType[P]>;
}>>;
export type CashMovementWhereInput = {
    AND?: Prisma.CashMovementWhereInput | Prisma.CashMovementWhereInput[];
    OR?: Prisma.CashMovementWhereInput[];
    NOT?: Prisma.CashMovementWhereInput | Prisma.CashMovementWhereInput[];
    id?: Prisma.StringFilter<"CashMovement"> | string;
    companyId?: Prisma.StringFilter<"CashMovement"> | string;
    registerId?: Prisma.StringNullableFilter<"CashMovement"> | string | null;
    kind?: Prisma.StringFilter<"CashMovement"> | string;
    amount?: Prisma.DecimalFilter<"CashMovement"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFilter<"CashMovement"> | string;
    referenceId?: Prisma.StringNullableFilter<"CashMovement"> | string | null;
    userId?: Prisma.StringNullableFilter<"CashMovement"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"CashMovement"> | Date | string;
    register?: Prisma.XOR<Prisma.CashRegisterNullableScalarRelationFilter, Prisma.CashRegisterWhereInput> | null;
};
export type CashMovementOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    registerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    register?: Prisma.CashRegisterOrderByWithRelationInput;
};
export type CashMovementWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    referenceId?: string;
    AND?: Prisma.CashMovementWhereInput | Prisma.CashMovementWhereInput[];
    OR?: Prisma.CashMovementWhereInput[];
    NOT?: Prisma.CashMovementWhereInput | Prisma.CashMovementWhereInput[];
    companyId?: Prisma.StringFilter<"CashMovement"> | string;
    registerId?: Prisma.StringNullableFilter<"CashMovement"> | string | null;
    kind?: Prisma.StringFilter<"CashMovement"> | string;
    amount?: Prisma.DecimalFilter<"CashMovement"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFilter<"CashMovement"> | string;
    userId?: Prisma.StringNullableFilter<"CashMovement"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"CashMovement"> | Date | string;
    register?: Prisma.XOR<Prisma.CashRegisterNullableScalarRelationFilter, Prisma.CashRegisterWhereInput> | null;
}, "id" | "referenceId">;
export type CashMovementOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    registerId?: Prisma.SortOrderInput | Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrderInput | Prisma.SortOrder;
    userId?: Prisma.SortOrderInput | Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.CashMovementCountOrderByAggregateInput;
    _avg?: Prisma.CashMovementAvgOrderByAggregateInput;
    _max?: Prisma.CashMovementMaxOrderByAggregateInput;
    _min?: Prisma.CashMovementMinOrderByAggregateInput;
    _sum?: Prisma.CashMovementSumOrderByAggregateInput;
};
export type CashMovementScalarWhereWithAggregatesInput = {
    AND?: Prisma.CashMovementScalarWhereWithAggregatesInput | Prisma.CashMovementScalarWhereWithAggregatesInput[];
    OR?: Prisma.CashMovementScalarWhereWithAggregatesInput[];
    NOT?: Prisma.CashMovementScalarWhereWithAggregatesInput | Prisma.CashMovementScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"CashMovement"> | string;
    companyId?: Prisma.StringWithAggregatesFilter<"CashMovement"> | string;
    registerId?: Prisma.StringNullableWithAggregatesFilter<"CashMovement"> | string | null;
    kind?: Prisma.StringWithAggregatesFilter<"CashMovement"> | string;
    amount?: Prisma.DecimalWithAggregatesFilter<"CashMovement"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringWithAggregatesFilter<"CashMovement"> | string;
    referenceId?: Prisma.StringNullableWithAggregatesFilter<"CashMovement"> | string | null;
    userId?: Prisma.StringNullableWithAggregatesFilter<"CashMovement"> | string | null;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"CashMovement"> | Date | string;
};
export type CashMovementCreateInput = {
    id?: string;
    companyId: string;
    kind: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description: string;
    referenceId?: string | null;
    userId?: string | null;
    createdAt?: Date | string;
    register?: Prisma.CashRegisterCreateNestedOneWithoutMovementsInput;
};
export type CashMovementUncheckedCreateInput = {
    id?: string;
    companyId: string;
    registerId?: string | null;
    kind: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description: string;
    referenceId?: string | null;
    userId?: string | null;
    createdAt?: Date | string;
};
export type CashMovementUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    kind?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    register?: Prisma.CashRegisterUpdateOneWithoutMovementsNestedInput;
};
export type CashMovementUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    registerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CashMovementCreateManyInput = {
    id?: string;
    companyId: string;
    registerId?: string | null;
    kind: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description: string;
    referenceId?: string | null;
    userId?: string | null;
    createdAt?: Date | string;
};
export type CashMovementUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    kind?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CashMovementUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    registerId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    kind?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CashMovementListRelationFilter = {
    every?: Prisma.CashMovementWhereInput;
    some?: Prisma.CashMovementWhereInput;
    none?: Prisma.CashMovementWhereInput;
};
export type CashMovementOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type CashMovementCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    registerId?: Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CashMovementAvgOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type CashMovementMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    registerId?: Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CashMovementMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    registerId?: Prisma.SortOrder;
    kind?: Prisma.SortOrder;
    amount?: Prisma.SortOrder;
    description?: Prisma.SortOrder;
    referenceId?: Prisma.SortOrder;
    userId?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type CashMovementSumOrderByAggregateInput = {
    amount?: Prisma.SortOrder;
};
export type CashMovementCreateNestedManyWithoutRegisterInput = {
    create?: Prisma.XOR<Prisma.CashMovementCreateWithoutRegisterInput, Prisma.CashMovementUncheckedCreateWithoutRegisterInput> | Prisma.CashMovementCreateWithoutRegisterInput[] | Prisma.CashMovementUncheckedCreateWithoutRegisterInput[];
    connectOrCreate?: Prisma.CashMovementCreateOrConnectWithoutRegisterInput | Prisma.CashMovementCreateOrConnectWithoutRegisterInput[];
    createMany?: Prisma.CashMovementCreateManyRegisterInputEnvelope;
    connect?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
};
export type CashMovementUncheckedCreateNestedManyWithoutRegisterInput = {
    create?: Prisma.XOR<Prisma.CashMovementCreateWithoutRegisterInput, Prisma.CashMovementUncheckedCreateWithoutRegisterInput> | Prisma.CashMovementCreateWithoutRegisterInput[] | Prisma.CashMovementUncheckedCreateWithoutRegisterInput[];
    connectOrCreate?: Prisma.CashMovementCreateOrConnectWithoutRegisterInput | Prisma.CashMovementCreateOrConnectWithoutRegisterInput[];
    createMany?: Prisma.CashMovementCreateManyRegisterInputEnvelope;
    connect?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
};
export type CashMovementUpdateManyWithoutRegisterNestedInput = {
    create?: Prisma.XOR<Prisma.CashMovementCreateWithoutRegisterInput, Prisma.CashMovementUncheckedCreateWithoutRegisterInput> | Prisma.CashMovementCreateWithoutRegisterInput[] | Prisma.CashMovementUncheckedCreateWithoutRegisterInput[];
    connectOrCreate?: Prisma.CashMovementCreateOrConnectWithoutRegisterInput | Prisma.CashMovementCreateOrConnectWithoutRegisterInput[];
    upsert?: Prisma.CashMovementUpsertWithWhereUniqueWithoutRegisterInput | Prisma.CashMovementUpsertWithWhereUniqueWithoutRegisterInput[];
    createMany?: Prisma.CashMovementCreateManyRegisterInputEnvelope;
    set?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
    disconnect?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
    delete?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
    connect?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
    update?: Prisma.CashMovementUpdateWithWhereUniqueWithoutRegisterInput | Prisma.CashMovementUpdateWithWhereUniqueWithoutRegisterInput[];
    updateMany?: Prisma.CashMovementUpdateManyWithWhereWithoutRegisterInput | Prisma.CashMovementUpdateManyWithWhereWithoutRegisterInput[];
    deleteMany?: Prisma.CashMovementScalarWhereInput | Prisma.CashMovementScalarWhereInput[];
};
export type CashMovementUncheckedUpdateManyWithoutRegisterNestedInput = {
    create?: Prisma.XOR<Prisma.CashMovementCreateWithoutRegisterInput, Prisma.CashMovementUncheckedCreateWithoutRegisterInput> | Prisma.CashMovementCreateWithoutRegisterInput[] | Prisma.CashMovementUncheckedCreateWithoutRegisterInput[];
    connectOrCreate?: Prisma.CashMovementCreateOrConnectWithoutRegisterInput | Prisma.CashMovementCreateOrConnectWithoutRegisterInput[];
    upsert?: Prisma.CashMovementUpsertWithWhereUniqueWithoutRegisterInput | Prisma.CashMovementUpsertWithWhereUniqueWithoutRegisterInput[];
    createMany?: Prisma.CashMovementCreateManyRegisterInputEnvelope;
    set?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
    disconnect?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
    delete?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
    connect?: Prisma.CashMovementWhereUniqueInput | Prisma.CashMovementWhereUniqueInput[];
    update?: Prisma.CashMovementUpdateWithWhereUniqueWithoutRegisterInput | Prisma.CashMovementUpdateWithWhereUniqueWithoutRegisterInput[];
    updateMany?: Prisma.CashMovementUpdateManyWithWhereWithoutRegisterInput | Prisma.CashMovementUpdateManyWithWhereWithoutRegisterInput[];
    deleteMany?: Prisma.CashMovementScalarWhereInput | Prisma.CashMovementScalarWhereInput[];
};
export type CashMovementCreateWithoutRegisterInput = {
    id?: string;
    companyId: string;
    kind: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description: string;
    referenceId?: string | null;
    userId?: string | null;
    createdAt?: Date | string;
};
export type CashMovementUncheckedCreateWithoutRegisterInput = {
    id?: string;
    companyId: string;
    kind: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description: string;
    referenceId?: string | null;
    userId?: string | null;
    createdAt?: Date | string;
};
export type CashMovementCreateOrConnectWithoutRegisterInput = {
    where: Prisma.CashMovementWhereUniqueInput;
    create: Prisma.XOR<Prisma.CashMovementCreateWithoutRegisterInput, Prisma.CashMovementUncheckedCreateWithoutRegisterInput>;
};
export type CashMovementCreateManyRegisterInputEnvelope = {
    data: Prisma.CashMovementCreateManyRegisterInput | Prisma.CashMovementCreateManyRegisterInput[];
    skipDuplicates?: boolean;
};
export type CashMovementUpsertWithWhereUniqueWithoutRegisterInput = {
    where: Prisma.CashMovementWhereUniqueInput;
    update: Prisma.XOR<Prisma.CashMovementUpdateWithoutRegisterInput, Prisma.CashMovementUncheckedUpdateWithoutRegisterInput>;
    create: Prisma.XOR<Prisma.CashMovementCreateWithoutRegisterInput, Prisma.CashMovementUncheckedCreateWithoutRegisterInput>;
};
export type CashMovementUpdateWithWhereUniqueWithoutRegisterInput = {
    where: Prisma.CashMovementWhereUniqueInput;
    data: Prisma.XOR<Prisma.CashMovementUpdateWithoutRegisterInput, Prisma.CashMovementUncheckedUpdateWithoutRegisterInput>;
};
export type CashMovementUpdateManyWithWhereWithoutRegisterInput = {
    where: Prisma.CashMovementScalarWhereInput;
    data: Prisma.XOR<Prisma.CashMovementUpdateManyMutationInput, Prisma.CashMovementUncheckedUpdateManyWithoutRegisterInput>;
};
export type CashMovementScalarWhereInput = {
    AND?: Prisma.CashMovementScalarWhereInput | Prisma.CashMovementScalarWhereInput[];
    OR?: Prisma.CashMovementScalarWhereInput[];
    NOT?: Prisma.CashMovementScalarWhereInput | Prisma.CashMovementScalarWhereInput[];
    id?: Prisma.StringFilter<"CashMovement"> | string;
    companyId?: Prisma.StringFilter<"CashMovement"> | string;
    registerId?: Prisma.StringNullableFilter<"CashMovement"> | string | null;
    kind?: Prisma.StringFilter<"CashMovement"> | string;
    amount?: Prisma.DecimalFilter<"CashMovement"> | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFilter<"CashMovement"> | string;
    referenceId?: Prisma.StringNullableFilter<"CashMovement"> | string | null;
    userId?: Prisma.StringNullableFilter<"CashMovement"> | string | null;
    createdAt?: Prisma.DateTimeFilter<"CashMovement"> | Date | string;
};
export type CashMovementCreateManyRegisterInput = {
    id?: string;
    companyId: string;
    kind: string;
    amount: runtime.Decimal | runtime.DecimalJsLike | number | string;
    description: string;
    referenceId?: string | null;
    userId?: string | null;
    createdAt?: Date | string;
};
export type CashMovementUpdateWithoutRegisterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    kind?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CashMovementUncheckedUpdateWithoutRegisterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    kind?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CashMovementUncheckedUpdateManyWithoutRegisterInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    kind?: Prisma.StringFieldUpdateOperationsInput | string;
    amount?: Prisma.DecimalFieldUpdateOperationsInput | runtime.Decimal | runtime.DecimalJsLike | number | string;
    description?: Prisma.StringFieldUpdateOperationsInput | string;
    referenceId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    userId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type CashMovementSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    registerId?: boolean;
    kind?: boolean;
    amount?: boolean;
    description?: boolean;
    referenceId?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    register?: boolean | Prisma.CashMovement$registerArgs<ExtArgs>;
}, ExtArgs["result"]["cashMovement"]>;
export type CashMovementSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    registerId?: boolean;
    kind?: boolean;
    amount?: boolean;
    description?: boolean;
    referenceId?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    register?: boolean | Prisma.CashMovement$registerArgs<ExtArgs>;
}, ExtArgs["result"]["cashMovement"]>;
export type CashMovementSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    registerId?: boolean;
    kind?: boolean;
    amount?: boolean;
    description?: boolean;
    referenceId?: boolean;
    userId?: boolean;
    createdAt?: boolean;
    register?: boolean | Prisma.CashMovement$registerArgs<ExtArgs>;
}, ExtArgs["result"]["cashMovement"]>;
export type CashMovementSelectScalar = {
    id?: boolean;
    companyId?: boolean;
    registerId?: boolean;
    kind?: boolean;
    amount?: boolean;
    description?: boolean;
    referenceId?: boolean;
    userId?: boolean;
    createdAt?: boolean;
};
export type CashMovementOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "companyId" | "registerId" | "kind" | "amount" | "description" | "referenceId" | "userId" | "createdAt", ExtArgs["result"]["cashMovement"]>;
export type CashMovementInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    register?: boolean | Prisma.CashMovement$registerArgs<ExtArgs>;
};
export type CashMovementIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    register?: boolean | Prisma.CashMovement$registerArgs<ExtArgs>;
};
export type CashMovementIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    register?: boolean | Prisma.CashMovement$registerArgs<ExtArgs>;
};
export type $CashMovementPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "CashMovement";
    objects: {
        register: Prisma.$CashRegisterPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        companyId: string;
        registerId: string | null;
        kind: string;
        amount: runtime.Decimal;
        description: string;
        referenceId: string | null;
        userId: string | null;
        createdAt: Date;
    }, ExtArgs["result"]["cashMovement"]>;
    composites: {};
};
export type CashMovementGetPayload<S extends boolean | null | undefined | CashMovementDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$CashMovementPayload, S>;
export type CashMovementCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<CashMovementFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: CashMovementCountAggregateInputType | true;
};
export interface CashMovementDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['CashMovement'];
        meta: {
            name: 'CashMovement';
        };
    };
    findUnique<T extends CashMovementFindUniqueArgs>(args: Prisma.SelectSubset<T, CashMovementFindUniqueArgs<ExtArgs>>): Prisma.Prisma__CashMovementClient<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends CashMovementFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, CashMovementFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__CashMovementClient<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends CashMovementFindFirstArgs>(args?: Prisma.SelectSubset<T, CashMovementFindFirstArgs<ExtArgs>>): Prisma.Prisma__CashMovementClient<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends CashMovementFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, CashMovementFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__CashMovementClient<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends CashMovementFindManyArgs>(args?: Prisma.SelectSubset<T, CashMovementFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends CashMovementCreateArgs>(args: Prisma.SelectSubset<T, CashMovementCreateArgs<ExtArgs>>): Prisma.Prisma__CashMovementClient<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends CashMovementCreateManyArgs>(args?: Prisma.SelectSubset<T, CashMovementCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends CashMovementCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, CashMovementCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends CashMovementDeleteArgs>(args: Prisma.SelectSubset<T, CashMovementDeleteArgs<ExtArgs>>): Prisma.Prisma__CashMovementClient<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends CashMovementUpdateArgs>(args: Prisma.SelectSubset<T, CashMovementUpdateArgs<ExtArgs>>): Prisma.Prisma__CashMovementClient<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends CashMovementDeleteManyArgs>(args?: Prisma.SelectSubset<T, CashMovementDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends CashMovementUpdateManyArgs>(args: Prisma.SelectSubset<T, CashMovementUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends CashMovementUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, CashMovementUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends CashMovementUpsertArgs>(args: Prisma.SelectSubset<T, CashMovementUpsertArgs<ExtArgs>>): Prisma.Prisma__CashMovementClient<runtime.Types.Result.GetResult<Prisma.$CashMovementPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends CashMovementCountArgs>(args?: Prisma.Subset<T, CashMovementCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], CashMovementCountAggregateOutputType> : number>;
    aggregate<T extends CashMovementAggregateArgs>(args: Prisma.Subset<T, CashMovementAggregateArgs>): Prisma.PrismaPromise<GetCashMovementAggregateType<T>>;
    groupBy<T extends CashMovementGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: CashMovementGroupByArgs['orderBy'];
    } : {
        orderBy?: CashMovementGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, CashMovementGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetCashMovementGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: CashMovementFieldRefs;
}
export interface Prisma__CashMovementClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    register<T extends Prisma.CashMovement$registerArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CashMovement$registerArgs<ExtArgs>>): Prisma.Prisma__CashRegisterClient<runtime.Types.Result.GetResult<Prisma.$CashRegisterPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface CashMovementFieldRefs {
    readonly id: Prisma.FieldRef<"CashMovement", 'String'>;
    readonly companyId: Prisma.FieldRef<"CashMovement", 'String'>;
    readonly registerId: Prisma.FieldRef<"CashMovement", 'String'>;
    readonly kind: Prisma.FieldRef<"CashMovement", 'String'>;
    readonly amount: Prisma.FieldRef<"CashMovement", 'Decimal'>;
    readonly description: Prisma.FieldRef<"CashMovement", 'String'>;
    readonly referenceId: Prisma.FieldRef<"CashMovement", 'String'>;
    readonly userId: Prisma.FieldRef<"CashMovement", 'String'>;
    readonly createdAt: Prisma.FieldRef<"CashMovement", 'DateTime'>;
}
export type CashMovementFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelect<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    include?: Prisma.CashMovementInclude<ExtArgs> | null;
    where: Prisma.CashMovementWhereUniqueInput;
};
export type CashMovementFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelect<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    include?: Prisma.CashMovementInclude<ExtArgs> | null;
    where: Prisma.CashMovementWhereUniqueInput;
};
export type CashMovementFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CashMovementFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CashMovementFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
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
export type CashMovementCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelect<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    include?: Prisma.CashMovementInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CashMovementCreateInput, Prisma.CashMovementUncheckedCreateInput>;
};
export type CashMovementCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.CashMovementCreateManyInput | Prisma.CashMovementCreateManyInput[];
    skipDuplicates?: boolean;
};
export type CashMovementCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    data: Prisma.CashMovementCreateManyInput | Prisma.CashMovementCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.CashMovementIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type CashMovementUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelect<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    include?: Prisma.CashMovementInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CashMovementUpdateInput, Prisma.CashMovementUncheckedUpdateInput>;
    where: Prisma.CashMovementWhereUniqueInput;
};
export type CashMovementUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.CashMovementUpdateManyMutationInput, Prisma.CashMovementUncheckedUpdateManyInput>;
    where?: Prisma.CashMovementWhereInput;
    limit?: number;
};
export type CashMovementUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.CashMovementUpdateManyMutationInput, Prisma.CashMovementUncheckedUpdateManyInput>;
    where?: Prisma.CashMovementWhereInput;
    limit?: number;
    include?: Prisma.CashMovementIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type CashMovementUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelect<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    include?: Prisma.CashMovementInclude<ExtArgs> | null;
    where: Prisma.CashMovementWhereUniqueInput;
    create: Prisma.XOR<Prisma.CashMovementCreateInput, Prisma.CashMovementUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.CashMovementUpdateInput, Prisma.CashMovementUncheckedUpdateInput>;
};
export type CashMovementDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelect<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    include?: Prisma.CashMovementInclude<ExtArgs> | null;
    where: Prisma.CashMovementWhereUniqueInput;
};
export type CashMovementDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.CashMovementWhereInput;
    limit?: number;
};
export type CashMovement$registerArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashRegisterSelect<ExtArgs> | null;
    omit?: Prisma.CashRegisterOmit<ExtArgs> | null;
    include?: Prisma.CashRegisterInclude<ExtArgs> | null;
    where?: Prisma.CashRegisterWhereInput;
};
export type CashMovementDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.CashMovementSelect<ExtArgs> | null;
    omit?: Prisma.CashMovementOmit<ExtArgs> | null;
    include?: Prisma.CashMovementInclude<ExtArgs> | null;
};
