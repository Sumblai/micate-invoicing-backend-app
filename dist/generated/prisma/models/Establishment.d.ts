import type * as runtime from "@prisma/client/runtime/client";
import type * as Prisma from "../internal/prismaNamespace.js";
export type EstablishmentModel = runtime.Types.Result.DefaultSelection<Prisma.$EstablishmentPayload>;
export type AggregateEstablishment = {
    _count: EstablishmentCountAggregateOutputType | null;
    _min: EstablishmentMinAggregateOutputType | null;
    _max: EstablishmentMaxAggregateOutputType | null;
};
export type EstablishmentMinAggregateOutputType = {
    id: string | null;
    companyId: string | null;
    code: string | null;
    name: string | null;
    address: string | null;
    active: boolean | null;
    createdAt: Date | null;
};
export type EstablishmentMaxAggregateOutputType = {
    id: string | null;
    companyId: string | null;
    code: string | null;
    name: string | null;
    address: string | null;
    active: boolean | null;
    createdAt: Date | null;
};
export type EstablishmentCountAggregateOutputType = {
    id: number;
    companyId: number;
    code: number;
    name: number;
    address: number;
    active: number;
    createdAt: number;
    _all: number;
};
export type EstablishmentMinAggregateInputType = {
    id?: true;
    companyId?: true;
    code?: true;
    name?: true;
    address?: true;
    active?: true;
    createdAt?: true;
};
export type EstablishmentMaxAggregateInputType = {
    id?: true;
    companyId?: true;
    code?: true;
    name?: true;
    address?: true;
    active?: true;
    createdAt?: true;
};
export type EstablishmentCountAggregateInputType = {
    id?: true;
    companyId?: true;
    code?: true;
    name?: true;
    address?: true;
    active?: true;
    createdAt?: true;
    _all?: true;
};
export type EstablishmentAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EstablishmentWhereInput;
    orderBy?: Prisma.EstablishmentOrderByWithRelationInput | Prisma.EstablishmentOrderByWithRelationInput[];
    cursor?: Prisma.EstablishmentWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | EstablishmentCountAggregateInputType;
    _min?: EstablishmentMinAggregateInputType;
    _max?: EstablishmentMaxAggregateInputType;
};
export type GetEstablishmentAggregateType<T extends EstablishmentAggregateArgs> = {
    [P in keyof T & keyof AggregateEstablishment]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateEstablishment[P]> : Prisma.GetScalarType<T[P], AggregateEstablishment[P]>;
};
export type EstablishmentGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EstablishmentWhereInput;
    orderBy?: Prisma.EstablishmentOrderByWithAggregationInput | Prisma.EstablishmentOrderByWithAggregationInput[];
    by: Prisma.EstablishmentScalarFieldEnum[] | Prisma.EstablishmentScalarFieldEnum;
    having?: Prisma.EstablishmentScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: EstablishmentCountAggregateInputType | true;
    _min?: EstablishmentMinAggregateInputType;
    _max?: EstablishmentMaxAggregateInputType;
};
export type EstablishmentGroupByOutputType = {
    id: string;
    companyId: string;
    code: string;
    name: string;
    address: string;
    active: boolean;
    createdAt: Date;
    _count: EstablishmentCountAggregateOutputType | null;
    _min: EstablishmentMinAggregateOutputType | null;
    _max: EstablishmentMaxAggregateOutputType | null;
};
export type GetEstablishmentGroupByPayload<T extends EstablishmentGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<EstablishmentGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof EstablishmentGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], EstablishmentGroupByOutputType[P]> : Prisma.GetScalarType<T[P], EstablishmentGroupByOutputType[P]>;
}>>;
export type EstablishmentWhereInput = {
    AND?: Prisma.EstablishmentWhereInput | Prisma.EstablishmentWhereInput[];
    OR?: Prisma.EstablishmentWhereInput[];
    NOT?: Prisma.EstablishmentWhereInput | Prisma.EstablishmentWhereInput[];
    id?: Prisma.StringFilter<"Establishment"> | string;
    companyId?: Prisma.StringFilter<"Establishment"> | string;
    code?: Prisma.StringFilter<"Establishment"> | string;
    name?: Prisma.StringFilter<"Establishment"> | string;
    address?: Prisma.StringFilter<"Establishment"> | string;
    active?: Prisma.BoolFilter<"Establishment"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Establishment"> | Date | string;
    company?: Prisma.XOR<Prisma.CompanyScalarRelationFilter, Prisma.CompanyWhereInput>;
};
export type EstablishmentOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    company?: Prisma.CompanyOrderByWithRelationInput;
};
export type EstablishmentWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    companyId_code?: Prisma.EstablishmentCompanyIdCodeCompoundUniqueInput;
    AND?: Prisma.EstablishmentWhereInput | Prisma.EstablishmentWhereInput[];
    OR?: Prisma.EstablishmentWhereInput[];
    NOT?: Prisma.EstablishmentWhereInput | Prisma.EstablishmentWhereInput[];
    companyId?: Prisma.StringFilter<"Establishment"> | string;
    code?: Prisma.StringFilter<"Establishment"> | string;
    name?: Prisma.StringFilter<"Establishment"> | string;
    address?: Prisma.StringFilter<"Establishment"> | string;
    active?: Prisma.BoolFilter<"Establishment"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Establishment"> | Date | string;
    company?: Prisma.XOR<Prisma.CompanyScalarRelationFilter, Prisma.CompanyWhereInput>;
}, "id" | "companyId_code">;
export type EstablishmentOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    _count?: Prisma.EstablishmentCountOrderByAggregateInput;
    _max?: Prisma.EstablishmentMaxOrderByAggregateInput;
    _min?: Prisma.EstablishmentMinOrderByAggregateInput;
};
export type EstablishmentScalarWhereWithAggregatesInput = {
    AND?: Prisma.EstablishmentScalarWhereWithAggregatesInput | Prisma.EstablishmentScalarWhereWithAggregatesInput[];
    OR?: Prisma.EstablishmentScalarWhereWithAggregatesInput[];
    NOT?: Prisma.EstablishmentScalarWhereWithAggregatesInput | Prisma.EstablishmentScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"Establishment"> | string;
    companyId?: Prisma.StringWithAggregatesFilter<"Establishment"> | string;
    code?: Prisma.StringWithAggregatesFilter<"Establishment"> | string;
    name?: Prisma.StringWithAggregatesFilter<"Establishment"> | string;
    address?: Prisma.StringWithAggregatesFilter<"Establishment"> | string;
    active?: Prisma.BoolWithAggregatesFilter<"Establishment"> | boolean;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"Establishment"> | Date | string;
};
export type EstablishmentCreateInput = {
    id?: string;
    code: string;
    name: string;
    address: string;
    active?: boolean;
    createdAt?: Date | string;
    company: Prisma.CompanyCreateNestedOneWithoutEstablishmentsInput;
};
export type EstablishmentUncheckedCreateInput = {
    id?: string;
    companyId: string;
    code: string;
    name: string;
    address: string;
    active?: boolean;
    createdAt?: Date | string;
};
export type EstablishmentUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    company?: Prisma.CompanyUpdateOneRequiredWithoutEstablishmentsNestedInput;
};
export type EstablishmentUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EstablishmentCreateManyInput = {
    id?: string;
    companyId: string;
    code: string;
    name: string;
    address: string;
    active?: boolean;
    createdAt?: Date | string;
};
export type EstablishmentUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EstablishmentUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    companyId?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EstablishmentListRelationFilter = {
    every?: Prisma.EstablishmentWhereInput;
    some?: Prisma.EstablishmentWhereInput;
    none?: Prisma.EstablishmentWhereInput;
};
export type EstablishmentOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type EstablishmentCompanyIdCodeCompoundUniqueInput = {
    companyId: string;
    code: string;
};
export type EstablishmentCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EstablishmentMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EstablishmentMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    companyId?: Prisma.SortOrder;
    code?: Prisma.SortOrder;
    name?: Prisma.SortOrder;
    address?: Prisma.SortOrder;
    active?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
};
export type EstablishmentCreateNestedManyWithoutCompanyInput = {
    create?: Prisma.XOR<Prisma.EstablishmentCreateWithoutCompanyInput, Prisma.EstablishmentUncheckedCreateWithoutCompanyInput> | Prisma.EstablishmentCreateWithoutCompanyInput[] | Prisma.EstablishmentUncheckedCreateWithoutCompanyInput[];
    connectOrCreate?: Prisma.EstablishmentCreateOrConnectWithoutCompanyInput | Prisma.EstablishmentCreateOrConnectWithoutCompanyInput[];
    createMany?: Prisma.EstablishmentCreateManyCompanyInputEnvelope;
    connect?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
};
export type EstablishmentUncheckedCreateNestedManyWithoutCompanyInput = {
    create?: Prisma.XOR<Prisma.EstablishmentCreateWithoutCompanyInput, Prisma.EstablishmentUncheckedCreateWithoutCompanyInput> | Prisma.EstablishmentCreateWithoutCompanyInput[] | Prisma.EstablishmentUncheckedCreateWithoutCompanyInput[];
    connectOrCreate?: Prisma.EstablishmentCreateOrConnectWithoutCompanyInput | Prisma.EstablishmentCreateOrConnectWithoutCompanyInput[];
    createMany?: Prisma.EstablishmentCreateManyCompanyInputEnvelope;
    connect?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
};
export type EstablishmentUpdateManyWithoutCompanyNestedInput = {
    create?: Prisma.XOR<Prisma.EstablishmentCreateWithoutCompanyInput, Prisma.EstablishmentUncheckedCreateWithoutCompanyInput> | Prisma.EstablishmentCreateWithoutCompanyInput[] | Prisma.EstablishmentUncheckedCreateWithoutCompanyInput[];
    connectOrCreate?: Prisma.EstablishmentCreateOrConnectWithoutCompanyInput | Prisma.EstablishmentCreateOrConnectWithoutCompanyInput[];
    upsert?: Prisma.EstablishmentUpsertWithWhereUniqueWithoutCompanyInput | Prisma.EstablishmentUpsertWithWhereUniqueWithoutCompanyInput[];
    createMany?: Prisma.EstablishmentCreateManyCompanyInputEnvelope;
    set?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
    disconnect?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
    delete?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
    connect?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
    update?: Prisma.EstablishmentUpdateWithWhereUniqueWithoutCompanyInput | Prisma.EstablishmentUpdateWithWhereUniqueWithoutCompanyInput[];
    updateMany?: Prisma.EstablishmentUpdateManyWithWhereWithoutCompanyInput | Prisma.EstablishmentUpdateManyWithWhereWithoutCompanyInput[];
    deleteMany?: Prisma.EstablishmentScalarWhereInput | Prisma.EstablishmentScalarWhereInput[];
};
export type EstablishmentUncheckedUpdateManyWithoutCompanyNestedInput = {
    create?: Prisma.XOR<Prisma.EstablishmentCreateWithoutCompanyInput, Prisma.EstablishmentUncheckedCreateWithoutCompanyInput> | Prisma.EstablishmentCreateWithoutCompanyInput[] | Prisma.EstablishmentUncheckedCreateWithoutCompanyInput[];
    connectOrCreate?: Prisma.EstablishmentCreateOrConnectWithoutCompanyInput | Prisma.EstablishmentCreateOrConnectWithoutCompanyInput[];
    upsert?: Prisma.EstablishmentUpsertWithWhereUniqueWithoutCompanyInput | Prisma.EstablishmentUpsertWithWhereUniqueWithoutCompanyInput[];
    createMany?: Prisma.EstablishmentCreateManyCompanyInputEnvelope;
    set?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
    disconnect?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
    delete?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
    connect?: Prisma.EstablishmentWhereUniqueInput | Prisma.EstablishmentWhereUniqueInput[];
    update?: Prisma.EstablishmentUpdateWithWhereUniqueWithoutCompanyInput | Prisma.EstablishmentUpdateWithWhereUniqueWithoutCompanyInput[];
    updateMany?: Prisma.EstablishmentUpdateManyWithWhereWithoutCompanyInput | Prisma.EstablishmentUpdateManyWithWhereWithoutCompanyInput[];
    deleteMany?: Prisma.EstablishmentScalarWhereInput | Prisma.EstablishmentScalarWhereInput[];
};
export type EstablishmentCreateWithoutCompanyInput = {
    id?: string;
    code: string;
    name: string;
    address: string;
    active?: boolean;
    createdAt?: Date | string;
};
export type EstablishmentUncheckedCreateWithoutCompanyInput = {
    id?: string;
    code: string;
    name: string;
    address: string;
    active?: boolean;
    createdAt?: Date | string;
};
export type EstablishmentCreateOrConnectWithoutCompanyInput = {
    where: Prisma.EstablishmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EstablishmentCreateWithoutCompanyInput, Prisma.EstablishmentUncheckedCreateWithoutCompanyInput>;
};
export type EstablishmentCreateManyCompanyInputEnvelope = {
    data: Prisma.EstablishmentCreateManyCompanyInput | Prisma.EstablishmentCreateManyCompanyInput[];
    skipDuplicates?: boolean;
};
export type EstablishmentUpsertWithWhereUniqueWithoutCompanyInput = {
    where: Prisma.EstablishmentWhereUniqueInput;
    update: Prisma.XOR<Prisma.EstablishmentUpdateWithoutCompanyInput, Prisma.EstablishmentUncheckedUpdateWithoutCompanyInput>;
    create: Prisma.XOR<Prisma.EstablishmentCreateWithoutCompanyInput, Prisma.EstablishmentUncheckedCreateWithoutCompanyInput>;
};
export type EstablishmentUpdateWithWhereUniqueWithoutCompanyInput = {
    where: Prisma.EstablishmentWhereUniqueInput;
    data: Prisma.XOR<Prisma.EstablishmentUpdateWithoutCompanyInput, Prisma.EstablishmentUncheckedUpdateWithoutCompanyInput>;
};
export type EstablishmentUpdateManyWithWhereWithoutCompanyInput = {
    where: Prisma.EstablishmentScalarWhereInput;
    data: Prisma.XOR<Prisma.EstablishmentUpdateManyMutationInput, Prisma.EstablishmentUncheckedUpdateManyWithoutCompanyInput>;
};
export type EstablishmentScalarWhereInput = {
    AND?: Prisma.EstablishmentScalarWhereInput | Prisma.EstablishmentScalarWhereInput[];
    OR?: Prisma.EstablishmentScalarWhereInput[];
    NOT?: Prisma.EstablishmentScalarWhereInput | Prisma.EstablishmentScalarWhereInput[];
    id?: Prisma.StringFilter<"Establishment"> | string;
    companyId?: Prisma.StringFilter<"Establishment"> | string;
    code?: Prisma.StringFilter<"Establishment"> | string;
    name?: Prisma.StringFilter<"Establishment"> | string;
    address?: Prisma.StringFilter<"Establishment"> | string;
    active?: Prisma.BoolFilter<"Establishment"> | boolean;
    createdAt?: Prisma.DateTimeFilter<"Establishment"> | Date | string;
};
export type EstablishmentCreateManyCompanyInput = {
    id?: string;
    code: string;
    name: string;
    address: string;
    active?: boolean;
    createdAt?: Date | string;
};
export type EstablishmentUpdateWithoutCompanyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EstablishmentUncheckedUpdateWithoutCompanyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EstablishmentUncheckedUpdateManyWithoutCompanyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    code?: Prisma.StringFieldUpdateOperationsInput | string;
    name?: Prisma.StringFieldUpdateOperationsInput | string;
    address?: Prisma.StringFieldUpdateOperationsInput | string;
    active?: Prisma.BoolFieldUpdateOperationsInput | boolean;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type EstablishmentSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    code?: boolean;
    name?: boolean;
    address?: boolean;
    active?: boolean;
    createdAt?: boolean;
    company?: boolean | Prisma.CompanyDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["establishment"]>;
export type EstablishmentSelectCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    code?: boolean;
    name?: boolean;
    address?: boolean;
    active?: boolean;
    createdAt?: boolean;
    company?: boolean | Prisma.CompanyDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["establishment"]>;
export type EstablishmentSelectUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    companyId?: boolean;
    code?: boolean;
    name?: boolean;
    address?: boolean;
    active?: boolean;
    createdAt?: boolean;
    company?: boolean | Prisma.CompanyDefaultArgs<ExtArgs>;
}, ExtArgs["result"]["establishment"]>;
export type EstablishmentSelectScalar = {
    id?: boolean;
    companyId?: boolean;
    code?: boolean;
    name?: boolean;
    address?: boolean;
    active?: boolean;
    createdAt?: boolean;
};
export type EstablishmentOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "companyId" | "code" | "name" | "address" | "active" | "createdAt", ExtArgs["result"]["establishment"]>;
export type EstablishmentInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    company?: boolean | Prisma.CompanyDefaultArgs<ExtArgs>;
};
export type EstablishmentIncludeCreateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    company?: boolean | Prisma.CompanyDefaultArgs<ExtArgs>;
};
export type EstablishmentIncludeUpdateManyAndReturn<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    company?: boolean | Prisma.CompanyDefaultArgs<ExtArgs>;
};
export type $EstablishmentPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "Establishment";
    objects: {
        company: Prisma.$CompanyPayload<ExtArgs>;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        companyId: string;
        code: string;
        name: string;
        address: string;
        active: boolean;
        createdAt: Date;
    }, ExtArgs["result"]["establishment"]>;
    composites: {};
};
export type EstablishmentGetPayload<S extends boolean | null | undefined | EstablishmentDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload, S>;
export type EstablishmentCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<EstablishmentFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: EstablishmentCountAggregateInputType | true;
};
export interface EstablishmentDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['Establishment'];
        meta: {
            name: 'Establishment';
        };
    };
    findUnique<T extends EstablishmentFindUniqueArgs>(args: Prisma.SelectSubset<T, EstablishmentFindUniqueArgs<ExtArgs>>): Prisma.Prisma__EstablishmentClient<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends EstablishmentFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, EstablishmentFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__EstablishmentClient<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends EstablishmentFindFirstArgs>(args?: Prisma.SelectSubset<T, EstablishmentFindFirstArgs<ExtArgs>>): Prisma.Prisma__EstablishmentClient<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends EstablishmentFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, EstablishmentFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__EstablishmentClient<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends EstablishmentFindManyArgs>(args?: Prisma.SelectSubset<T, EstablishmentFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends EstablishmentCreateArgs>(args: Prisma.SelectSubset<T, EstablishmentCreateArgs<ExtArgs>>): Prisma.Prisma__EstablishmentClient<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends EstablishmentCreateManyArgs>(args?: Prisma.SelectSubset<T, EstablishmentCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    createManyAndReturn<T extends EstablishmentCreateManyAndReturnArgs>(args?: Prisma.SelectSubset<T, EstablishmentCreateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "createManyAndReturn", GlobalOmitOptions>>;
    delete<T extends EstablishmentDeleteArgs>(args: Prisma.SelectSubset<T, EstablishmentDeleteArgs<ExtArgs>>): Prisma.Prisma__EstablishmentClient<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends EstablishmentUpdateArgs>(args: Prisma.SelectSubset<T, EstablishmentUpdateArgs<ExtArgs>>): Prisma.Prisma__EstablishmentClient<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends EstablishmentDeleteManyArgs>(args?: Prisma.SelectSubset<T, EstablishmentDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends EstablishmentUpdateManyArgs>(args: Prisma.SelectSubset<T, EstablishmentUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateManyAndReturn<T extends EstablishmentUpdateManyAndReturnArgs>(args: Prisma.SelectSubset<T, EstablishmentUpdateManyAndReturnArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "updateManyAndReturn", GlobalOmitOptions>>;
    upsert<T extends EstablishmentUpsertArgs>(args: Prisma.SelectSubset<T, EstablishmentUpsertArgs<ExtArgs>>): Prisma.Prisma__EstablishmentClient<runtime.Types.Result.GetResult<Prisma.$EstablishmentPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends EstablishmentCountArgs>(args?: Prisma.Subset<T, EstablishmentCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], EstablishmentCountAggregateOutputType> : number>;
    aggregate<T extends EstablishmentAggregateArgs>(args: Prisma.Subset<T, EstablishmentAggregateArgs>): Prisma.PrismaPromise<GetEstablishmentAggregateType<T>>;
    groupBy<T extends EstablishmentGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: EstablishmentGroupByArgs['orderBy'];
    } : {
        orderBy?: EstablishmentGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, EstablishmentGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetEstablishmentGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: EstablishmentFieldRefs;
}
export interface Prisma__EstablishmentClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    company<T extends Prisma.CompanyDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.CompanyDefaultArgs<ExtArgs>>): Prisma.Prisma__CompanyClient<runtime.Types.Result.GetResult<Prisma.$CompanyPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface EstablishmentFieldRefs {
    readonly id: Prisma.FieldRef<"Establishment", 'String'>;
    readonly companyId: Prisma.FieldRef<"Establishment", 'String'>;
    readonly code: Prisma.FieldRef<"Establishment", 'String'>;
    readonly name: Prisma.FieldRef<"Establishment", 'String'>;
    readonly address: Prisma.FieldRef<"Establishment", 'String'>;
    readonly active: Prisma.FieldRef<"Establishment", 'Boolean'>;
    readonly createdAt: Prisma.FieldRef<"Establishment", 'DateTime'>;
}
export type EstablishmentFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    where: Prisma.EstablishmentWhereUniqueInput;
};
export type EstablishmentFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    where: Prisma.EstablishmentWhereUniqueInput;
};
export type EstablishmentFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    where?: Prisma.EstablishmentWhereInput;
    orderBy?: Prisma.EstablishmentOrderByWithRelationInput | Prisma.EstablishmentOrderByWithRelationInput[];
    cursor?: Prisma.EstablishmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EstablishmentScalarFieldEnum | Prisma.EstablishmentScalarFieldEnum[];
};
export type EstablishmentFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    where?: Prisma.EstablishmentWhereInput;
    orderBy?: Prisma.EstablishmentOrderByWithRelationInput | Prisma.EstablishmentOrderByWithRelationInput[];
    cursor?: Prisma.EstablishmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EstablishmentScalarFieldEnum | Prisma.EstablishmentScalarFieldEnum[];
};
export type EstablishmentFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    where?: Prisma.EstablishmentWhereInput;
    orderBy?: Prisma.EstablishmentOrderByWithRelationInput | Prisma.EstablishmentOrderByWithRelationInput[];
    cursor?: Prisma.EstablishmentWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.EstablishmentScalarFieldEnum | Prisma.EstablishmentScalarFieldEnum[];
};
export type EstablishmentCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EstablishmentCreateInput, Prisma.EstablishmentUncheckedCreateInput>;
};
export type EstablishmentCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.EstablishmentCreateManyInput | Prisma.EstablishmentCreateManyInput[];
    skipDuplicates?: boolean;
};
export type EstablishmentCreateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelectCreateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    data: Prisma.EstablishmentCreateManyInput | Prisma.EstablishmentCreateManyInput[];
    skipDuplicates?: boolean;
    include?: Prisma.EstablishmentIncludeCreateManyAndReturn<ExtArgs> | null;
};
export type EstablishmentUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EstablishmentUpdateInput, Prisma.EstablishmentUncheckedUpdateInput>;
    where: Prisma.EstablishmentWhereUniqueInput;
};
export type EstablishmentUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.EstablishmentUpdateManyMutationInput, Prisma.EstablishmentUncheckedUpdateManyInput>;
    where?: Prisma.EstablishmentWhereInput;
    limit?: number;
};
export type EstablishmentUpdateManyAndReturnArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelectUpdateManyAndReturn<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    data: Prisma.XOR<Prisma.EstablishmentUpdateManyMutationInput, Prisma.EstablishmentUncheckedUpdateManyInput>;
    where?: Prisma.EstablishmentWhereInput;
    limit?: number;
    include?: Prisma.EstablishmentIncludeUpdateManyAndReturn<ExtArgs> | null;
};
export type EstablishmentUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    where: Prisma.EstablishmentWhereUniqueInput;
    create: Prisma.XOR<Prisma.EstablishmentCreateInput, Prisma.EstablishmentUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.EstablishmentUpdateInput, Prisma.EstablishmentUncheckedUpdateInput>;
};
export type EstablishmentDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
    where: Prisma.EstablishmentWhereUniqueInput;
};
export type EstablishmentDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.EstablishmentWhereInput;
    limit?: number;
};
export type EstablishmentDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.EstablishmentSelect<ExtArgs> | null;
    omit?: Prisma.EstablishmentOmit<ExtArgs> | null;
    include?: Prisma.EstablishmentInclude<ExtArgs> | null;
};
