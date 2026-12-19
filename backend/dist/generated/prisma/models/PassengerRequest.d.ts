import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type PassengerRequestModel = runtime.Types.Result.DefaultSelection<Prisma.$PassengerRequestPayload>;
export type AggregatePassengerRequest = {
    _count: PassengerRequestCountAggregateOutputType | null;
    _avg: PassengerRequestAvgAggregateOutputType | null;
    _sum: PassengerRequestSumAggregateOutputType | null;
    _min: PassengerRequestMinAggregateOutputType | null;
    _max: PassengerRequestMaxAggregateOutputType | null;
};
export type PassengerRequestAvgAggregateOutputType = {
    pickupLatitude: number | null;
    pickupLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
};
export type PassengerRequestSumAggregateOutputType = {
    pickupLatitude: number | null;
    pickupLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
};
export type PassengerRequestMinAggregateOutputType = {
    id: string | null;
    passengerId: string | null;
    pickupLatitude: number | null;
    pickupLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
    status: $Enums.PassengerRequestStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    driverTripId: string | null;
};
export type PassengerRequestMaxAggregateOutputType = {
    id: string | null;
    passengerId: string | null;
    pickupLatitude: number | null;
    pickupLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
    status: $Enums.PassengerRequestStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    driverTripId: string | null;
};
export type PassengerRequestCountAggregateOutputType = {
    id: number;
    passengerId: number;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    driverTripId: number;
    _all: number;
};
export type PassengerRequestAvgAggregateInputType = {
    pickupLatitude?: true;
    pickupLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
};
export type PassengerRequestSumAggregateInputType = {
    pickupLatitude?: true;
    pickupLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
};
export type PassengerRequestMinAggregateInputType = {
    id?: true;
    passengerId?: true;
    pickupLatitude?: true;
    pickupLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    driverTripId?: true;
};
export type PassengerRequestMaxAggregateInputType = {
    id?: true;
    passengerId?: true;
    pickupLatitude?: true;
    pickupLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    driverTripId?: true;
};
export type PassengerRequestCountAggregateInputType = {
    id?: true;
    passengerId?: true;
    pickupLatitude?: true;
    pickupLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    driverTripId?: true;
    _all?: true;
};
export type PassengerRequestAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PassengerRequestWhereInput;
    orderBy?: Prisma.PassengerRequestOrderByWithRelationInput | Prisma.PassengerRequestOrderByWithRelationInput[];
    cursor?: Prisma.PassengerRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | PassengerRequestCountAggregateInputType;
    _avg?: PassengerRequestAvgAggregateInputType;
    _sum?: PassengerRequestSumAggregateInputType;
    _min?: PassengerRequestMinAggregateInputType;
    _max?: PassengerRequestMaxAggregateInputType;
};
export type GetPassengerRequestAggregateType<T extends PassengerRequestAggregateArgs> = {
    [P in keyof T & keyof AggregatePassengerRequest]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregatePassengerRequest[P]> : Prisma.GetScalarType<T[P], AggregatePassengerRequest[P]>;
};
export type PassengerRequestGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PassengerRequestWhereInput;
    orderBy?: Prisma.PassengerRequestOrderByWithAggregationInput | Prisma.PassengerRequestOrderByWithAggregationInput[];
    by: Prisma.PassengerRequestScalarFieldEnum[] | Prisma.PassengerRequestScalarFieldEnum;
    having?: Prisma.PassengerRequestScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: PassengerRequestCountAggregateInputType | true;
    _avg?: PassengerRequestAvgAggregateInputType;
    _sum?: PassengerRequestSumAggregateInputType;
    _min?: PassengerRequestMinAggregateInputType;
    _max?: PassengerRequestMaxAggregateInputType;
};
export type PassengerRequestGroupByOutputType = {
    id: string;
    passengerId: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status: $Enums.PassengerRequestStatus;
    createdAt: Date;
    updatedAt: Date;
    driverTripId: string | null;
    _count: PassengerRequestCountAggregateOutputType | null;
    _avg: PassengerRequestAvgAggregateOutputType | null;
    _sum: PassengerRequestSumAggregateOutputType | null;
    _min: PassengerRequestMinAggregateOutputType | null;
    _max: PassengerRequestMaxAggregateOutputType | null;
};
export type GetPassengerRequestGroupByPayload<T extends PassengerRequestGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<PassengerRequestGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof PassengerRequestGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], PassengerRequestGroupByOutputType[P]> : Prisma.GetScalarType<T[P], PassengerRequestGroupByOutputType[P]>;
}>>;
export type PassengerRequestWhereInput = {
    AND?: Prisma.PassengerRequestWhereInput | Prisma.PassengerRequestWhereInput[];
    OR?: Prisma.PassengerRequestWhereInput[];
    NOT?: Prisma.PassengerRequestWhereInput | Prisma.PassengerRequestWhereInput[];
    id?: Prisma.StringFilter<"PassengerRequest"> | string;
    passengerId?: Prisma.StringFilter<"PassengerRequest"> | string;
    pickupLatitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    pickupLongitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    destinationLatitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    destinationLongitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    status?: Prisma.EnumPassengerRequestStatusFilter<"PassengerRequest"> | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFilter<"PassengerRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PassengerRequest"> | Date | string;
    driverTripId?: Prisma.StringNullableFilter<"PassengerRequest"> | string | null;
    passenger?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    driverTrip?: Prisma.XOR<Prisma.DriverTripNullableScalarRelationFilter, Prisma.DriverTripWhereInput> | null;
};
export type PassengerRequestOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    passengerId?: Prisma.SortOrder;
    pickupLatitude?: Prisma.SortOrder;
    pickupLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    driverTripId?: Prisma.SortOrderInput | Prisma.SortOrder;
    passenger?: Prisma.UserOrderByWithRelationInput;
    driverTrip?: Prisma.DriverTripOrderByWithRelationInput;
    _relevance?: Prisma.PassengerRequestOrderByRelevanceInput;
};
export type PassengerRequestWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    driverTripId?: string;
    AND?: Prisma.PassengerRequestWhereInput | Prisma.PassengerRequestWhereInput[];
    OR?: Prisma.PassengerRequestWhereInput[];
    NOT?: Prisma.PassengerRequestWhereInput | Prisma.PassengerRequestWhereInput[];
    passengerId?: Prisma.StringFilter<"PassengerRequest"> | string;
    pickupLatitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    pickupLongitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    destinationLatitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    destinationLongitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    status?: Prisma.EnumPassengerRequestStatusFilter<"PassengerRequest"> | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFilter<"PassengerRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PassengerRequest"> | Date | string;
    passenger?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    driverTrip?: Prisma.XOR<Prisma.DriverTripNullableScalarRelationFilter, Prisma.DriverTripWhereInput> | null;
}, "id" | "driverTripId">;
export type PassengerRequestOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    passengerId?: Prisma.SortOrder;
    pickupLatitude?: Prisma.SortOrder;
    pickupLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    driverTripId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.PassengerRequestCountOrderByAggregateInput;
    _avg?: Prisma.PassengerRequestAvgOrderByAggregateInput;
    _max?: Prisma.PassengerRequestMaxOrderByAggregateInput;
    _min?: Prisma.PassengerRequestMinOrderByAggregateInput;
    _sum?: Prisma.PassengerRequestSumOrderByAggregateInput;
};
export type PassengerRequestScalarWhereWithAggregatesInput = {
    AND?: Prisma.PassengerRequestScalarWhereWithAggregatesInput | Prisma.PassengerRequestScalarWhereWithAggregatesInput[];
    OR?: Prisma.PassengerRequestScalarWhereWithAggregatesInput[];
    NOT?: Prisma.PassengerRequestScalarWhereWithAggregatesInput | Prisma.PassengerRequestScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"PassengerRequest"> | string;
    passengerId?: Prisma.StringWithAggregatesFilter<"PassengerRequest"> | string;
    pickupLatitude?: Prisma.FloatWithAggregatesFilter<"PassengerRequest"> | number;
    pickupLongitude?: Prisma.FloatWithAggregatesFilter<"PassengerRequest"> | number;
    destinationLatitude?: Prisma.FloatWithAggregatesFilter<"PassengerRequest"> | number;
    destinationLongitude?: Prisma.FloatWithAggregatesFilter<"PassengerRequest"> | number;
    status?: Prisma.EnumPassengerRequestStatusWithAggregatesFilter<"PassengerRequest"> | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"PassengerRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"PassengerRequest"> | Date | string;
    driverTripId?: Prisma.StringNullableWithAggregatesFilter<"PassengerRequest"> | string | null;
};
export type PassengerRequestCreateInput = {
    id?: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status?: $Enums.PassengerRequestStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    passenger: Prisma.UserCreateNestedOneWithoutPassengerRequestsInput;
    driverTrip?: Prisma.DriverTripCreateNestedOneWithoutPassengerRequestInput;
};
export type PassengerRequestUncheckedCreateInput = {
    id?: string;
    passengerId: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status?: $Enums.PassengerRequestStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    driverTripId?: string | null;
};
export type PassengerRequestUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    passenger?: Prisma.UserUpdateOneRequiredWithoutPassengerRequestsNestedInput;
    driverTrip?: Prisma.DriverTripUpdateOneWithoutPassengerRequestNestedInput;
};
export type PassengerRequestUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    passengerId?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    driverTripId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PassengerRequestCreateManyInput = {
    id?: string;
    passengerId: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status?: $Enums.PassengerRequestStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    driverTripId?: string | null;
};
export type PassengerRequestUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PassengerRequestUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    passengerId?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    driverTripId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PassengerRequestListRelationFilter = {
    every?: Prisma.PassengerRequestWhereInput;
    some?: Prisma.PassengerRequestWhereInput;
    none?: Prisma.PassengerRequestWhereInput;
};
export type PassengerRequestOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type PassengerRequestNullableScalarRelationFilter = {
    is?: Prisma.PassengerRequestWhereInput | null;
    isNot?: Prisma.PassengerRequestWhereInput | null;
};
export type PassengerRequestOrderByRelevanceInput = {
    fields: Prisma.PassengerRequestOrderByRelevanceFieldEnum | Prisma.PassengerRequestOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type PassengerRequestCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    passengerId?: Prisma.SortOrder;
    pickupLatitude?: Prisma.SortOrder;
    pickupLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    driverTripId?: Prisma.SortOrder;
};
export type PassengerRequestAvgOrderByAggregateInput = {
    pickupLatitude?: Prisma.SortOrder;
    pickupLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
};
export type PassengerRequestMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    passengerId?: Prisma.SortOrder;
    pickupLatitude?: Prisma.SortOrder;
    pickupLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    driverTripId?: Prisma.SortOrder;
};
export type PassengerRequestMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    passengerId?: Prisma.SortOrder;
    pickupLatitude?: Prisma.SortOrder;
    pickupLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    driverTripId?: Prisma.SortOrder;
};
export type PassengerRequestSumOrderByAggregateInput = {
    pickupLatitude?: Prisma.SortOrder;
    pickupLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
};
export type PassengerRequestCreateNestedManyWithoutPassengerInput = {
    create?: Prisma.XOR<Prisma.PassengerRequestCreateWithoutPassengerInput, Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput> | Prisma.PassengerRequestCreateWithoutPassengerInput[] | Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput[];
    connectOrCreate?: Prisma.PassengerRequestCreateOrConnectWithoutPassengerInput | Prisma.PassengerRequestCreateOrConnectWithoutPassengerInput[];
    createMany?: Prisma.PassengerRequestCreateManyPassengerInputEnvelope;
    connect?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
};
export type PassengerRequestUncheckedCreateNestedManyWithoutPassengerInput = {
    create?: Prisma.XOR<Prisma.PassengerRequestCreateWithoutPassengerInput, Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput> | Prisma.PassengerRequestCreateWithoutPassengerInput[] | Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput[];
    connectOrCreate?: Prisma.PassengerRequestCreateOrConnectWithoutPassengerInput | Prisma.PassengerRequestCreateOrConnectWithoutPassengerInput[];
    createMany?: Prisma.PassengerRequestCreateManyPassengerInputEnvelope;
    connect?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
};
export type PassengerRequestUpdateManyWithoutPassengerNestedInput = {
    create?: Prisma.XOR<Prisma.PassengerRequestCreateWithoutPassengerInput, Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput> | Prisma.PassengerRequestCreateWithoutPassengerInput[] | Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput[];
    connectOrCreate?: Prisma.PassengerRequestCreateOrConnectWithoutPassengerInput | Prisma.PassengerRequestCreateOrConnectWithoutPassengerInput[];
    upsert?: Prisma.PassengerRequestUpsertWithWhereUniqueWithoutPassengerInput | Prisma.PassengerRequestUpsertWithWhereUniqueWithoutPassengerInput[];
    createMany?: Prisma.PassengerRequestCreateManyPassengerInputEnvelope;
    set?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
    disconnect?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
    delete?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
    connect?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
    update?: Prisma.PassengerRequestUpdateWithWhereUniqueWithoutPassengerInput | Prisma.PassengerRequestUpdateWithWhereUniqueWithoutPassengerInput[];
    updateMany?: Prisma.PassengerRequestUpdateManyWithWhereWithoutPassengerInput | Prisma.PassengerRequestUpdateManyWithWhereWithoutPassengerInput[];
    deleteMany?: Prisma.PassengerRequestScalarWhereInput | Prisma.PassengerRequestScalarWhereInput[];
};
export type PassengerRequestUncheckedUpdateManyWithoutPassengerNestedInput = {
    create?: Prisma.XOR<Prisma.PassengerRequestCreateWithoutPassengerInput, Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput> | Prisma.PassengerRequestCreateWithoutPassengerInput[] | Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput[];
    connectOrCreate?: Prisma.PassengerRequestCreateOrConnectWithoutPassengerInput | Prisma.PassengerRequestCreateOrConnectWithoutPassengerInput[];
    upsert?: Prisma.PassengerRequestUpsertWithWhereUniqueWithoutPassengerInput | Prisma.PassengerRequestUpsertWithWhereUniqueWithoutPassengerInput[];
    createMany?: Prisma.PassengerRequestCreateManyPassengerInputEnvelope;
    set?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
    disconnect?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
    delete?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
    connect?: Prisma.PassengerRequestWhereUniqueInput | Prisma.PassengerRequestWhereUniqueInput[];
    update?: Prisma.PassengerRequestUpdateWithWhereUniqueWithoutPassengerInput | Prisma.PassengerRequestUpdateWithWhereUniqueWithoutPassengerInput[];
    updateMany?: Prisma.PassengerRequestUpdateManyWithWhereWithoutPassengerInput | Prisma.PassengerRequestUpdateManyWithWhereWithoutPassengerInput[];
    deleteMany?: Prisma.PassengerRequestScalarWhereInput | Prisma.PassengerRequestScalarWhereInput[];
};
export type PassengerRequestCreateNestedOneWithoutDriverTripInput = {
    create?: Prisma.XOR<Prisma.PassengerRequestCreateWithoutDriverTripInput, Prisma.PassengerRequestUncheckedCreateWithoutDriverTripInput>;
    connectOrCreate?: Prisma.PassengerRequestCreateOrConnectWithoutDriverTripInput;
    connect?: Prisma.PassengerRequestWhereUniqueInput;
};
export type PassengerRequestUncheckedCreateNestedOneWithoutDriverTripInput = {
    create?: Prisma.XOR<Prisma.PassengerRequestCreateWithoutDriverTripInput, Prisma.PassengerRequestUncheckedCreateWithoutDriverTripInput>;
    connectOrCreate?: Prisma.PassengerRequestCreateOrConnectWithoutDriverTripInput;
    connect?: Prisma.PassengerRequestWhereUniqueInput;
};
export type PassengerRequestUpdateOneWithoutDriverTripNestedInput = {
    create?: Prisma.XOR<Prisma.PassengerRequestCreateWithoutDriverTripInput, Prisma.PassengerRequestUncheckedCreateWithoutDriverTripInput>;
    connectOrCreate?: Prisma.PassengerRequestCreateOrConnectWithoutDriverTripInput;
    upsert?: Prisma.PassengerRequestUpsertWithoutDriverTripInput;
    disconnect?: Prisma.PassengerRequestWhereInput | boolean;
    delete?: Prisma.PassengerRequestWhereInput | boolean;
    connect?: Prisma.PassengerRequestWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PassengerRequestUpdateToOneWithWhereWithoutDriverTripInput, Prisma.PassengerRequestUpdateWithoutDriverTripInput>, Prisma.PassengerRequestUncheckedUpdateWithoutDriverTripInput>;
};
export type PassengerRequestUncheckedUpdateOneWithoutDriverTripNestedInput = {
    create?: Prisma.XOR<Prisma.PassengerRequestCreateWithoutDriverTripInput, Prisma.PassengerRequestUncheckedCreateWithoutDriverTripInput>;
    connectOrCreate?: Prisma.PassengerRequestCreateOrConnectWithoutDriverTripInput;
    upsert?: Prisma.PassengerRequestUpsertWithoutDriverTripInput;
    disconnect?: Prisma.PassengerRequestWhereInput | boolean;
    delete?: Prisma.PassengerRequestWhereInput | boolean;
    connect?: Prisma.PassengerRequestWhereUniqueInput;
    update?: Prisma.XOR<Prisma.XOR<Prisma.PassengerRequestUpdateToOneWithWhereWithoutDriverTripInput, Prisma.PassengerRequestUpdateWithoutDriverTripInput>, Prisma.PassengerRequestUncheckedUpdateWithoutDriverTripInput>;
};
export type EnumPassengerRequestStatusFieldUpdateOperationsInput = {
    set?: $Enums.PassengerRequestStatus;
};
export type PassengerRequestCreateWithoutPassengerInput = {
    id?: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status?: $Enums.PassengerRequestStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    driverTrip?: Prisma.DriverTripCreateNestedOneWithoutPassengerRequestInput;
};
export type PassengerRequestUncheckedCreateWithoutPassengerInput = {
    id?: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status?: $Enums.PassengerRequestStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    driverTripId?: string | null;
};
export type PassengerRequestCreateOrConnectWithoutPassengerInput = {
    where: Prisma.PassengerRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.PassengerRequestCreateWithoutPassengerInput, Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput>;
};
export type PassengerRequestCreateManyPassengerInputEnvelope = {
    data: Prisma.PassengerRequestCreateManyPassengerInput | Prisma.PassengerRequestCreateManyPassengerInput[];
    skipDuplicates?: boolean;
};
export type PassengerRequestUpsertWithWhereUniqueWithoutPassengerInput = {
    where: Prisma.PassengerRequestWhereUniqueInput;
    update: Prisma.XOR<Prisma.PassengerRequestUpdateWithoutPassengerInput, Prisma.PassengerRequestUncheckedUpdateWithoutPassengerInput>;
    create: Prisma.XOR<Prisma.PassengerRequestCreateWithoutPassengerInput, Prisma.PassengerRequestUncheckedCreateWithoutPassengerInput>;
};
export type PassengerRequestUpdateWithWhereUniqueWithoutPassengerInput = {
    where: Prisma.PassengerRequestWhereUniqueInput;
    data: Prisma.XOR<Prisma.PassengerRequestUpdateWithoutPassengerInput, Prisma.PassengerRequestUncheckedUpdateWithoutPassengerInput>;
};
export type PassengerRequestUpdateManyWithWhereWithoutPassengerInput = {
    where: Prisma.PassengerRequestScalarWhereInput;
    data: Prisma.XOR<Prisma.PassengerRequestUpdateManyMutationInput, Prisma.PassengerRequestUncheckedUpdateManyWithoutPassengerInput>;
};
export type PassengerRequestScalarWhereInput = {
    AND?: Prisma.PassengerRequestScalarWhereInput | Prisma.PassengerRequestScalarWhereInput[];
    OR?: Prisma.PassengerRequestScalarWhereInput[];
    NOT?: Prisma.PassengerRequestScalarWhereInput | Prisma.PassengerRequestScalarWhereInput[];
    id?: Prisma.StringFilter<"PassengerRequest"> | string;
    passengerId?: Prisma.StringFilter<"PassengerRequest"> | string;
    pickupLatitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    pickupLongitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    destinationLatitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    destinationLongitude?: Prisma.FloatFilter<"PassengerRequest"> | number;
    status?: Prisma.EnumPassengerRequestStatusFilter<"PassengerRequest"> | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFilter<"PassengerRequest"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"PassengerRequest"> | Date | string;
    driverTripId?: Prisma.StringNullableFilter<"PassengerRequest"> | string | null;
};
export type PassengerRequestCreateWithoutDriverTripInput = {
    id?: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status?: $Enums.PassengerRequestStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    passenger: Prisma.UserCreateNestedOneWithoutPassengerRequestsInput;
};
export type PassengerRequestUncheckedCreateWithoutDriverTripInput = {
    id?: string;
    passengerId: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status?: $Enums.PassengerRequestStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type PassengerRequestCreateOrConnectWithoutDriverTripInput = {
    where: Prisma.PassengerRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.PassengerRequestCreateWithoutDriverTripInput, Prisma.PassengerRequestUncheckedCreateWithoutDriverTripInput>;
};
export type PassengerRequestUpsertWithoutDriverTripInput = {
    update: Prisma.XOR<Prisma.PassengerRequestUpdateWithoutDriverTripInput, Prisma.PassengerRequestUncheckedUpdateWithoutDriverTripInput>;
    create: Prisma.XOR<Prisma.PassengerRequestCreateWithoutDriverTripInput, Prisma.PassengerRequestUncheckedCreateWithoutDriverTripInput>;
    where?: Prisma.PassengerRequestWhereInput;
};
export type PassengerRequestUpdateToOneWithWhereWithoutDriverTripInput = {
    where?: Prisma.PassengerRequestWhereInput;
    data: Prisma.XOR<Prisma.PassengerRequestUpdateWithoutDriverTripInput, Prisma.PassengerRequestUncheckedUpdateWithoutDriverTripInput>;
};
export type PassengerRequestUpdateWithoutDriverTripInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    passenger?: Prisma.UserUpdateOneRequiredWithoutPassengerRequestsNestedInput;
};
export type PassengerRequestUncheckedUpdateWithoutDriverTripInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    passengerId?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type PassengerRequestCreateManyPassengerInput = {
    id?: string;
    pickupLatitude: number;
    pickupLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    status?: $Enums.PassengerRequestStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    driverTripId?: string | null;
};
export type PassengerRequestUpdateWithoutPassengerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    driverTrip?: Prisma.DriverTripUpdateOneWithoutPassengerRequestNestedInput;
};
export type PassengerRequestUncheckedUpdateWithoutPassengerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    driverTripId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PassengerRequestUncheckedUpdateManyWithoutPassengerInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    pickupLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    pickupLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    status?: Prisma.EnumPassengerRequestStatusFieldUpdateOperationsInput | $Enums.PassengerRequestStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    driverTripId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type PassengerRequestSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    passengerId?: boolean;
    pickupLatitude?: boolean;
    pickupLongitude?: boolean;
    destinationLatitude?: boolean;
    destinationLongitude?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    driverTripId?: boolean;
    passenger?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    driverTrip?: boolean | Prisma.PassengerRequest$driverTripArgs<ExtArgs>;
}, ExtArgs["result"]["passengerRequest"]>;
export type PassengerRequestSelectScalar = {
    id?: boolean;
    passengerId?: boolean;
    pickupLatitude?: boolean;
    pickupLongitude?: boolean;
    destinationLatitude?: boolean;
    destinationLongitude?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    driverTripId?: boolean;
};
export type PassengerRequestOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "passengerId" | "pickupLatitude" | "pickupLongitude" | "destinationLatitude" | "destinationLongitude" | "status" | "createdAt" | "updatedAt" | "driverTripId", ExtArgs["result"]["passengerRequest"]>;
export type PassengerRequestInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    passenger?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    driverTrip?: boolean | Prisma.PassengerRequest$driverTripArgs<ExtArgs>;
};
export type $PassengerRequestPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "PassengerRequest";
    objects: {
        passenger: Prisma.$UserPayload<ExtArgs>;
        driverTrip: Prisma.$DriverTripPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        passengerId: string;
        pickupLatitude: number;
        pickupLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        status: $Enums.PassengerRequestStatus;
        createdAt: Date;
        updatedAt: Date;
        driverTripId: string | null;
    }, ExtArgs["result"]["passengerRequest"]>;
    composites: {};
};
export type PassengerRequestGetPayload<S extends boolean | null | undefined | PassengerRequestDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload, S>;
export type PassengerRequestCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<PassengerRequestFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: PassengerRequestCountAggregateInputType | true;
};
export interface PassengerRequestDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['PassengerRequest'];
        meta: {
            name: 'PassengerRequest';
        };
    };
    findUnique<T extends PassengerRequestFindUniqueArgs>(args: Prisma.SelectSubset<T, PassengerRequestFindUniqueArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends PassengerRequestFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, PassengerRequestFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends PassengerRequestFindFirstArgs>(args?: Prisma.SelectSubset<T, PassengerRequestFindFirstArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends PassengerRequestFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, PassengerRequestFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends PassengerRequestFindManyArgs>(args?: Prisma.SelectSubset<T, PassengerRequestFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends PassengerRequestCreateArgs>(args: Prisma.SelectSubset<T, PassengerRequestCreateArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends PassengerRequestCreateManyArgs>(args?: Prisma.SelectSubset<T, PassengerRequestCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends PassengerRequestDeleteArgs>(args: Prisma.SelectSubset<T, PassengerRequestDeleteArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends PassengerRequestUpdateArgs>(args: Prisma.SelectSubset<T, PassengerRequestUpdateArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends PassengerRequestDeleteManyArgs>(args?: Prisma.SelectSubset<T, PassengerRequestDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends PassengerRequestUpdateManyArgs>(args: Prisma.SelectSubset<T, PassengerRequestUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends PassengerRequestUpsertArgs>(args: Prisma.SelectSubset<T, PassengerRequestUpsertArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends PassengerRequestCountArgs>(args?: Prisma.Subset<T, PassengerRequestCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], PassengerRequestCountAggregateOutputType> : number>;
    aggregate<T extends PassengerRequestAggregateArgs>(args: Prisma.Subset<T, PassengerRequestAggregateArgs>): Prisma.PrismaPromise<GetPassengerRequestAggregateType<T>>;
    groupBy<T extends PassengerRequestGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: PassengerRequestGroupByArgs['orderBy'];
    } : {
        orderBy?: PassengerRequestGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, PassengerRequestGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetPassengerRequestGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: PassengerRequestFieldRefs;
}
export interface Prisma__PassengerRequestClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    passenger<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    driverTrip<T extends Prisma.PassengerRequest$driverTripArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.PassengerRequest$driverTripArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface PassengerRequestFieldRefs {
    readonly id: Prisma.FieldRef<"PassengerRequest", 'String'>;
    readonly passengerId: Prisma.FieldRef<"PassengerRequest", 'String'>;
    readonly pickupLatitude: Prisma.FieldRef<"PassengerRequest", 'Float'>;
    readonly pickupLongitude: Prisma.FieldRef<"PassengerRequest", 'Float'>;
    readonly destinationLatitude: Prisma.FieldRef<"PassengerRequest", 'Float'>;
    readonly destinationLongitude: Prisma.FieldRef<"PassengerRequest", 'Float'>;
    readonly status: Prisma.FieldRef<"PassengerRequest", 'PassengerRequestStatus'>;
    readonly createdAt: Prisma.FieldRef<"PassengerRequest", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"PassengerRequest", 'DateTime'>;
    readonly driverTripId: Prisma.FieldRef<"PassengerRequest", 'String'>;
}
export type PassengerRequestFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    where: Prisma.PassengerRequestWhereUniqueInput;
};
export type PassengerRequestFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    where: Prisma.PassengerRequestWhereUniqueInput;
};
export type PassengerRequestFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    where?: Prisma.PassengerRequestWhereInput;
    orderBy?: Prisma.PassengerRequestOrderByWithRelationInput | Prisma.PassengerRequestOrderByWithRelationInput[];
    cursor?: Prisma.PassengerRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PassengerRequestScalarFieldEnum | Prisma.PassengerRequestScalarFieldEnum[];
};
export type PassengerRequestFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    where?: Prisma.PassengerRequestWhereInput;
    orderBy?: Prisma.PassengerRequestOrderByWithRelationInput | Prisma.PassengerRequestOrderByWithRelationInput[];
    cursor?: Prisma.PassengerRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PassengerRequestScalarFieldEnum | Prisma.PassengerRequestScalarFieldEnum[];
};
export type PassengerRequestFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    where?: Prisma.PassengerRequestWhereInput;
    orderBy?: Prisma.PassengerRequestOrderByWithRelationInput | Prisma.PassengerRequestOrderByWithRelationInput[];
    cursor?: Prisma.PassengerRequestWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.PassengerRequestScalarFieldEnum | Prisma.PassengerRequestScalarFieldEnum[];
};
export type PassengerRequestCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PassengerRequestCreateInput, Prisma.PassengerRequestUncheckedCreateInput>;
};
export type PassengerRequestCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.PassengerRequestCreateManyInput | Prisma.PassengerRequestCreateManyInput[];
    skipDuplicates?: boolean;
};
export type PassengerRequestUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.PassengerRequestUpdateInput, Prisma.PassengerRequestUncheckedUpdateInput>;
    where: Prisma.PassengerRequestWhereUniqueInput;
};
export type PassengerRequestUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.PassengerRequestUpdateManyMutationInput, Prisma.PassengerRequestUncheckedUpdateManyInput>;
    where?: Prisma.PassengerRequestWhereInput;
    limit?: number;
};
export type PassengerRequestUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    where: Prisma.PassengerRequestWhereUniqueInput;
    create: Prisma.XOR<Prisma.PassengerRequestCreateInput, Prisma.PassengerRequestUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.PassengerRequestUpdateInput, Prisma.PassengerRequestUncheckedUpdateInput>;
};
export type PassengerRequestDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    where: Prisma.PassengerRequestWhereUniqueInput;
};
export type PassengerRequestDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.PassengerRequestWhereInput;
    limit?: number;
};
export type PassengerRequest$driverTripArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    where?: Prisma.DriverTripWhereInput;
};
export type PassengerRequestDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
};
