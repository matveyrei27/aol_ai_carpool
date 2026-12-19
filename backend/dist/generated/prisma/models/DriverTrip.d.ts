import type * as runtime from "@prisma/client/runtime/client";
import type * as $Enums from "../enums.js";
import type * as Prisma from "../internal/prismaNamespace.js";
export type DriverTripModel = runtime.Types.Result.DefaultSelection<Prisma.$DriverTripPayload>;
export type AggregateDriverTrip = {
    _count: DriverTripCountAggregateOutputType | null;
    _avg: DriverTripAvgAggregateOutputType | null;
    _sum: DriverTripSumAggregateOutputType | null;
    _min: DriverTripMinAggregateOutputType | null;
    _max: DriverTripMaxAggregateOutputType | null;
};
export type DriverTripAvgAggregateOutputType = {
    startLatitude: number | null;
    startLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
    originalDistance: number | null;
    originalTravelTime: number | null;
};
export type DriverTripSumAggregateOutputType = {
    startLatitude: number | null;
    startLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
    originalDistance: number | null;
    originalTravelTime: number | null;
};
export type DriverTripMinAggregateOutputType = {
    id: string | null;
    driverId: string | null;
    startLatitude: number | null;
    startLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
    originalDistance: number | null;
    originalTravelTime: number | null;
    status: $Enums.DriverTripStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    passengerRequestId: string | null;
};
export type DriverTripMaxAggregateOutputType = {
    id: string | null;
    driverId: string | null;
    startLatitude: number | null;
    startLongitude: number | null;
    destinationLatitude: number | null;
    destinationLongitude: number | null;
    originalDistance: number | null;
    originalTravelTime: number | null;
    status: $Enums.DriverTripStatus | null;
    createdAt: Date | null;
    updatedAt: Date | null;
    passengerRequestId: string | null;
};
export type DriverTripCountAggregateOutputType = {
    id: number;
    driverId: number;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: number;
    status: number;
    createdAt: number;
    updatedAt: number;
    passengerRequestId: number;
    _all: number;
};
export type DriverTripAvgAggregateInputType = {
    startLatitude?: true;
    startLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
    originalDistance?: true;
    originalTravelTime?: true;
};
export type DriverTripSumAggregateInputType = {
    startLatitude?: true;
    startLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
    originalDistance?: true;
    originalTravelTime?: true;
};
export type DriverTripMinAggregateInputType = {
    id?: true;
    driverId?: true;
    startLatitude?: true;
    startLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
    originalDistance?: true;
    originalTravelTime?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    passengerRequestId?: true;
};
export type DriverTripMaxAggregateInputType = {
    id?: true;
    driverId?: true;
    startLatitude?: true;
    startLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
    originalDistance?: true;
    originalTravelTime?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    passengerRequestId?: true;
};
export type DriverTripCountAggregateInputType = {
    id?: true;
    driverId?: true;
    startLatitude?: true;
    startLongitude?: true;
    destinationLatitude?: true;
    destinationLongitude?: true;
    originalDistance?: true;
    originalTravelTime?: true;
    routeGeometry?: true;
    status?: true;
    createdAt?: true;
    updatedAt?: true;
    passengerRequestId?: true;
    _all?: true;
};
export type DriverTripAggregateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DriverTripWhereInput;
    orderBy?: Prisma.DriverTripOrderByWithRelationInput | Prisma.DriverTripOrderByWithRelationInput[];
    cursor?: Prisma.DriverTripWhereUniqueInput;
    take?: number;
    skip?: number;
    _count?: true | DriverTripCountAggregateInputType;
    _avg?: DriverTripAvgAggregateInputType;
    _sum?: DriverTripSumAggregateInputType;
    _min?: DriverTripMinAggregateInputType;
    _max?: DriverTripMaxAggregateInputType;
};
export type GetDriverTripAggregateType<T extends DriverTripAggregateArgs> = {
    [P in keyof T & keyof AggregateDriverTrip]: P extends '_count' | 'count' ? T[P] extends true ? number : Prisma.GetScalarType<T[P], AggregateDriverTrip[P]> : Prisma.GetScalarType<T[P], AggregateDriverTrip[P]>;
};
export type DriverTripGroupByArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DriverTripWhereInput;
    orderBy?: Prisma.DriverTripOrderByWithAggregationInput | Prisma.DriverTripOrderByWithAggregationInput[];
    by: Prisma.DriverTripScalarFieldEnum[] | Prisma.DriverTripScalarFieldEnum;
    having?: Prisma.DriverTripScalarWhereWithAggregatesInput;
    take?: number;
    skip?: number;
    _count?: DriverTripCountAggregateInputType | true;
    _avg?: DriverTripAvgAggregateInputType;
    _sum?: DriverTripSumAggregateInputType;
    _min?: DriverTripMinAggregateInputType;
    _max?: DriverTripMaxAggregateInputType;
};
export type DriverTripGroupByOutputType = {
    id: string;
    driverId: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: runtime.JsonValue;
    status: $Enums.DriverTripStatus;
    createdAt: Date;
    updatedAt: Date;
    passengerRequestId: string | null;
    _count: DriverTripCountAggregateOutputType | null;
    _avg: DriverTripAvgAggregateOutputType | null;
    _sum: DriverTripSumAggregateOutputType | null;
    _min: DriverTripMinAggregateOutputType | null;
    _max: DriverTripMaxAggregateOutputType | null;
};
export type GetDriverTripGroupByPayload<T extends DriverTripGroupByArgs> = Prisma.PrismaPromise<Array<Prisma.PickEnumerable<DriverTripGroupByOutputType, T['by']> & {
    [P in ((keyof T) & (keyof DriverTripGroupByOutputType))]: P extends '_count' ? T[P] extends boolean ? number : Prisma.GetScalarType<T[P], DriverTripGroupByOutputType[P]> : Prisma.GetScalarType<T[P], DriverTripGroupByOutputType[P]>;
}>>;
export type DriverTripWhereInput = {
    AND?: Prisma.DriverTripWhereInput | Prisma.DriverTripWhereInput[];
    OR?: Prisma.DriverTripWhereInput[];
    NOT?: Prisma.DriverTripWhereInput | Prisma.DriverTripWhereInput[];
    id?: Prisma.StringFilter<"DriverTrip"> | string;
    driverId?: Prisma.StringFilter<"DriverTrip"> | string;
    startLatitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    startLongitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    destinationLatitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    destinationLongitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    originalDistance?: Prisma.FloatFilter<"DriverTrip"> | number;
    originalTravelTime?: Prisma.FloatFilter<"DriverTrip"> | number;
    routeGeometry?: Prisma.JsonFilter<"DriverTrip">;
    status?: Prisma.EnumDriverTripStatusFilter<"DriverTrip"> | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFilter<"DriverTrip"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"DriverTrip"> | Date | string;
    passengerRequestId?: Prisma.StringNullableFilter<"DriverTrip"> | string | null;
    driver?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    passengerRequest?: Prisma.XOR<Prisma.PassengerRequestNullableScalarRelationFilter, Prisma.PassengerRequestWhereInput> | null;
};
export type DriverTripOrderByWithRelationInput = {
    id?: Prisma.SortOrder;
    driverId?: Prisma.SortOrder;
    startLatitude?: Prisma.SortOrder;
    startLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    originalDistance?: Prisma.SortOrder;
    originalTravelTime?: Prisma.SortOrder;
    routeGeometry?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    passengerRequestId?: Prisma.SortOrderInput | Prisma.SortOrder;
    driver?: Prisma.UserOrderByWithRelationInput;
    passengerRequest?: Prisma.PassengerRequestOrderByWithRelationInput;
    _relevance?: Prisma.DriverTripOrderByRelevanceInput;
};
export type DriverTripWhereUniqueInput = Prisma.AtLeast<{
    id?: string;
    AND?: Prisma.DriverTripWhereInput | Prisma.DriverTripWhereInput[];
    OR?: Prisma.DriverTripWhereInput[];
    NOT?: Prisma.DriverTripWhereInput | Prisma.DriverTripWhereInput[];
    driverId?: Prisma.StringFilter<"DriverTrip"> | string;
    startLatitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    startLongitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    destinationLatitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    destinationLongitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    originalDistance?: Prisma.FloatFilter<"DriverTrip"> | number;
    originalTravelTime?: Prisma.FloatFilter<"DriverTrip"> | number;
    routeGeometry?: Prisma.JsonFilter<"DriverTrip">;
    status?: Prisma.EnumDriverTripStatusFilter<"DriverTrip"> | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFilter<"DriverTrip"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"DriverTrip"> | Date | string;
    passengerRequestId?: Prisma.StringNullableFilter<"DriverTrip"> | string | null;
    driver?: Prisma.XOR<Prisma.UserScalarRelationFilter, Prisma.UserWhereInput>;
    passengerRequest?: Prisma.XOR<Prisma.PassengerRequestNullableScalarRelationFilter, Prisma.PassengerRequestWhereInput> | null;
}, "id">;
export type DriverTripOrderByWithAggregationInput = {
    id?: Prisma.SortOrder;
    driverId?: Prisma.SortOrder;
    startLatitude?: Prisma.SortOrder;
    startLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    originalDistance?: Prisma.SortOrder;
    originalTravelTime?: Prisma.SortOrder;
    routeGeometry?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    passengerRequestId?: Prisma.SortOrderInput | Prisma.SortOrder;
    _count?: Prisma.DriverTripCountOrderByAggregateInput;
    _avg?: Prisma.DriverTripAvgOrderByAggregateInput;
    _max?: Prisma.DriverTripMaxOrderByAggregateInput;
    _min?: Prisma.DriverTripMinOrderByAggregateInput;
    _sum?: Prisma.DriverTripSumOrderByAggregateInput;
};
export type DriverTripScalarWhereWithAggregatesInput = {
    AND?: Prisma.DriverTripScalarWhereWithAggregatesInput | Prisma.DriverTripScalarWhereWithAggregatesInput[];
    OR?: Prisma.DriverTripScalarWhereWithAggregatesInput[];
    NOT?: Prisma.DriverTripScalarWhereWithAggregatesInput | Prisma.DriverTripScalarWhereWithAggregatesInput[];
    id?: Prisma.StringWithAggregatesFilter<"DriverTrip"> | string;
    driverId?: Prisma.StringWithAggregatesFilter<"DriverTrip"> | string;
    startLatitude?: Prisma.FloatWithAggregatesFilter<"DriverTrip"> | number;
    startLongitude?: Prisma.FloatWithAggregatesFilter<"DriverTrip"> | number;
    destinationLatitude?: Prisma.FloatWithAggregatesFilter<"DriverTrip"> | number;
    destinationLongitude?: Prisma.FloatWithAggregatesFilter<"DriverTrip"> | number;
    originalDistance?: Prisma.FloatWithAggregatesFilter<"DriverTrip"> | number;
    originalTravelTime?: Prisma.FloatWithAggregatesFilter<"DriverTrip"> | number;
    routeGeometry?: Prisma.JsonWithAggregatesFilter<"DriverTrip">;
    status?: Prisma.EnumDriverTripStatusWithAggregatesFilter<"DriverTrip"> | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeWithAggregatesFilter<"DriverTrip"> | Date | string;
    updatedAt?: Prisma.DateTimeWithAggregatesFilter<"DriverTrip"> | Date | string;
    passengerRequestId?: Prisma.StringNullableWithAggregatesFilter<"DriverTrip"> | string | null;
};
export type DriverTripCreateInput = {
    id?: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    driver: Prisma.UserCreateNestedOneWithoutDriverTripsInput;
    passengerRequest?: Prisma.PassengerRequestCreateNestedOneWithoutDriverTripsInput;
};
export type DriverTripUncheckedCreateInput = {
    id?: string;
    driverId: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    passengerRequestId?: string | null;
};
export type DriverTripUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    driver?: Prisma.UserUpdateOneRequiredWithoutDriverTripsNestedInput;
    passengerRequest?: Prisma.PassengerRequestUpdateOneWithoutDriverTripsNestedInput;
};
export type DriverTripUncheckedUpdateInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    driverId?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    passengerRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DriverTripCreateManyInput = {
    id?: string;
    driverId: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    passengerRequestId?: string | null;
};
export type DriverTripUpdateManyMutationInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DriverTripUncheckedUpdateManyInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    driverId?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    passengerRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DriverTripListRelationFilter = {
    every?: Prisma.DriverTripWhereInput;
    some?: Prisma.DriverTripWhereInput;
    none?: Prisma.DriverTripWhereInput;
};
export type DriverTripOrderByRelationAggregateInput = {
    _count?: Prisma.SortOrder;
};
export type DriverTripOrderByRelevanceInput = {
    fields: Prisma.DriverTripOrderByRelevanceFieldEnum | Prisma.DriverTripOrderByRelevanceFieldEnum[];
    sort: Prisma.SortOrder;
    search: string;
};
export type DriverTripCountOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    driverId?: Prisma.SortOrder;
    startLatitude?: Prisma.SortOrder;
    startLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    originalDistance?: Prisma.SortOrder;
    originalTravelTime?: Prisma.SortOrder;
    routeGeometry?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    passengerRequestId?: Prisma.SortOrder;
};
export type DriverTripAvgOrderByAggregateInput = {
    startLatitude?: Prisma.SortOrder;
    startLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    originalDistance?: Prisma.SortOrder;
    originalTravelTime?: Prisma.SortOrder;
};
export type DriverTripMaxOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    driverId?: Prisma.SortOrder;
    startLatitude?: Prisma.SortOrder;
    startLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    originalDistance?: Prisma.SortOrder;
    originalTravelTime?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    passengerRequestId?: Prisma.SortOrder;
};
export type DriverTripMinOrderByAggregateInput = {
    id?: Prisma.SortOrder;
    driverId?: Prisma.SortOrder;
    startLatitude?: Prisma.SortOrder;
    startLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    originalDistance?: Prisma.SortOrder;
    originalTravelTime?: Prisma.SortOrder;
    status?: Prisma.SortOrder;
    createdAt?: Prisma.SortOrder;
    updatedAt?: Prisma.SortOrder;
    passengerRequestId?: Prisma.SortOrder;
};
export type DriverTripSumOrderByAggregateInput = {
    startLatitude?: Prisma.SortOrder;
    startLongitude?: Prisma.SortOrder;
    destinationLatitude?: Prisma.SortOrder;
    destinationLongitude?: Prisma.SortOrder;
    originalDistance?: Prisma.SortOrder;
    originalTravelTime?: Prisma.SortOrder;
};
export type DriverTripCreateNestedManyWithoutDriverInput = {
    create?: Prisma.XOR<Prisma.DriverTripCreateWithoutDriverInput, Prisma.DriverTripUncheckedCreateWithoutDriverInput> | Prisma.DriverTripCreateWithoutDriverInput[] | Prisma.DriverTripUncheckedCreateWithoutDriverInput[];
    connectOrCreate?: Prisma.DriverTripCreateOrConnectWithoutDriverInput | Prisma.DriverTripCreateOrConnectWithoutDriverInput[];
    createMany?: Prisma.DriverTripCreateManyDriverInputEnvelope;
    connect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
};
export type DriverTripUncheckedCreateNestedManyWithoutDriverInput = {
    create?: Prisma.XOR<Prisma.DriverTripCreateWithoutDriverInput, Prisma.DriverTripUncheckedCreateWithoutDriverInput> | Prisma.DriverTripCreateWithoutDriverInput[] | Prisma.DriverTripUncheckedCreateWithoutDriverInput[];
    connectOrCreate?: Prisma.DriverTripCreateOrConnectWithoutDriverInput | Prisma.DriverTripCreateOrConnectWithoutDriverInput[];
    createMany?: Prisma.DriverTripCreateManyDriverInputEnvelope;
    connect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
};
export type DriverTripUpdateManyWithoutDriverNestedInput = {
    create?: Prisma.XOR<Prisma.DriverTripCreateWithoutDriverInput, Prisma.DriverTripUncheckedCreateWithoutDriverInput> | Prisma.DriverTripCreateWithoutDriverInput[] | Prisma.DriverTripUncheckedCreateWithoutDriverInput[];
    connectOrCreate?: Prisma.DriverTripCreateOrConnectWithoutDriverInput | Prisma.DriverTripCreateOrConnectWithoutDriverInput[];
    upsert?: Prisma.DriverTripUpsertWithWhereUniqueWithoutDriverInput | Prisma.DriverTripUpsertWithWhereUniqueWithoutDriverInput[];
    createMany?: Prisma.DriverTripCreateManyDriverInputEnvelope;
    set?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    disconnect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    delete?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    connect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    update?: Prisma.DriverTripUpdateWithWhereUniqueWithoutDriverInput | Prisma.DriverTripUpdateWithWhereUniqueWithoutDriverInput[];
    updateMany?: Prisma.DriverTripUpdateManyWithWhereWithoutDriverInput | Prisma.DriverTripUpdateManyWithWhereWithoutDriverInput[];
    deleteMany?: Prisma.DriverTripScalarWhereInput | Prisma.DriverTripScalarWhereInput[];
};
export type DriverTripUncheckedUpdateManyWithoutDriverNestedInput = {
    create?: Prisma.XOR<Prisma.DriverTripCreateWithoutDriverInput, Prisma.DriverTripUncheckedCreateWithoutDriverInput> | Prisma.DriverTripCreateWithoutDriverInput[] | Prisma.DriverTripUncheckedCreateWithoutDriverInput[];
    connectOrCreate?: Prisma.DriverTripCreateOrConnectWithoutDriverInput | Prisma.DriverTripCreateOrConnectWithoutDriverInput[];
    upsert?: Prisma.DriverTripUpsertWithWhereUniqueWithoutDriverInput | Prisma.DriverTripUpsertWithWhereUniqueWithoutDriverInput[];
    createMany?: Prisma.DriverTripCreateManyDriverInputEnvelope;
    set?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    disconnect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    delete?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    connect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    update?: Prisma.DriverTripUpdateWithWhereUniqueWithoutDriverInput | Prisma.DriverTripUpdateWithWhereUniqueWithoutDriverInput[];
    updateMany?: Prisma.DriverTripUpdateManyWithWhereWithoutDriverInput | Prisma.DriverTripUpdateManyWithWhereWithoutDriverInput[];
    deleteMany?: Prisma.DriverTripScalarWhereInput | Prisma.DriverTripScalarWhereInput[];
};
export type FloatFieldUpdateOperationsInput = {
    set?: number;
    increment?: number;
    decrement?: number;
    multiply?: number;
    divide?: number;
};
export type EnumDriverTripStatusFieldUpdateOperationsInput = {
    set?: $Enums.DriverTripStatus;
};
export type DriverTripCreateNestedManyWithoutPassengerRequestInput = {
    create?: Prisma.XOR<Prisma.DriverTripCreateWithoutPassengerRequestInput, Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput> | Prisma.DriverTripCreateWithoutPassengerRequestInput[] | Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput[];
    connectOrCreate?: Prisma.DriverTripCreateOrConnectWithoutPassengerRequestInput | Prisma.DriverTripCreateOrConnectWithoutPassengerRequestInput[];
    createMany?: Prisma.DriverTripCreateManyPassengerRequestInputEnvelope;
    connect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
};
export type DriverTripUncheckedCreateNestedManyWithoutPassengerRequestInput = {
    create?: Prisma.XOR<Prisma.DriverTripCreateWithoutPassengerRequestInput, Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput> | Prisma.DriverTripCreateWithoutPassengerRequestInput[] | Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput[];
    connectOrCreate?: Prisma.DriverTripCreateOrConnectWithoutPassengerRequestInput | Prisma.DriverTripCreateOrConnectWithoutPassengerRequestInput[];
    createMany?: Prisma.DriverTripCreateManyPassengerRequestInputEnvelope;
    connect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
};
export type DriverTripUpdateManyWithoutPassengerRequestNestedInput = {
    create?: Prisma.XOR<Prisma.DriverTripCreateWithoutPassengerRequestInput, Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput> | Prisma.DriverTripCreateWithoutPassengerRequestInput[] | Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput[];
    connectOrCreate?: Prisma.DriverTripCreateOrConnectWithoutPassengerRequestInput | Prisma.DriverTripCreateOrConnectWithoutPassengerRequestInput[];
    upsert?: Prisma.DriverTripUpsertWithWhereUniqueWithoutPassengerRequestInput | Prisma.DriverTripUpsertWithWhereUniqueWithoutPassengerRequestInput[];
    createMany?: Prisma.DriverTripCreateManyPassengerRequestInputEnvelope;
    set?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    disconnect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    delete?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    connect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    update?: Prisma.DriverTripUpdateWithWhereUniqueWithoutPassengerRequestInput | Prisma.DriverTripUpdateWithWhereUniqueWithoutPassengerRequestInput[];
    updateMany?: Prisma.DriverTripUpdateManyWithWhereWithoutPassengerRequestInput | Prisma.DriverTripUpdateManyWithWhereWithoutPassengerRequestInput[];
    deleteMany?: Prisma.DriverTripScalarWhereInput | Prisma.DriverTripScalarWhereInput[];
};
export type DriverTripUncheckedUpdateManyWithoutPassengerRequestNestedInput = {
    create?: Prisma.XOR<Prisma.DriverTripCreateWithoutPassengerRequestInput, Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput> | Prisma.DriverTripCreateWithoutPassengerRequestInput[] | Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput[];
    connectOrCreate?: Prisma.DriverTripCreateOrConnectWithoutPassengerRequestInput | Prisma.DriverTripCreateOrConnectWithoutPassengerRequestInput[];
    upsert?: Prisma.DriverTripUpsertWithWhereUniqueWithoutPassengerRequestInput | Prisma.DriverTripUpsertWithWhereUniqueWithoutPassengerRequestInput[];
    createMany?: Prisma.DriverTripCreateManyPassengerRequestInputEnvelope;
    set?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    disconnect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    delete?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    connect?: Prisma.DriverTripWhereUniqueInput | Prisma.DriverTripWhereUniqueInput[];
    update?: Prisma.DriverTripUpdateWithWhereUniqueWithoutPassengerRequestInput | Prisma.DriverTripUpdateWithWhereUniqueWithoutPassengerRequestInput[];
    updateMany?: Prisma.DriverTripUpdateManyWithWhereWithoutPassengerRequestInput | Prisma.DriverTripUpdateManyWithWhereWithoutPassengerRequestInput[];
    deleteMany?: Prisma.DriverTripScalarWhereInput | Prisma.DriverTripScalarWhereInput[];
};
export type DriverTripCreateWithoutDriverInput = {
    id?: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    passengerRequest?: Prisma.PassengerRequestCreateNestedOneWithoutDriverTripsInput;
};
export type DriverTripUncheckedCreateWithoutDriverInput = {
    id?: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    passengerRequestId?: string | null;
};
export type DriverTripCreateOrConnectWithoutDriverInput = {
    where: Prisma.DriverTripWhereUniqueInput;
    create: Prisma.XOR<Prisma.DriverTripCreateWithoutDriverInput, Prisma.DriverTripUncheckedCreateWithoutDriverInput>;
};
export type DriverTripCreateManyDriverInputEnvelope = {
    data: Prisma.DriverTripCreateManyDriverInput | Prisma.DriverTripCreateManyDriverInput[];
    skipDuplicates?: boolean;
};
export type DriverTripUpsertWithWhereUniqueWithoutDriverInput = {
    where: Prisma.DriverTripWhereUniqueInput;
    update: Prisma.XOR<Prisma.DriverTripUpdateWithoutDriverInput, Prisma.DriverTripUncheckedUpdateWithoutDriverInput>;
    create: Prisma.XOR<Prisma.DriverTripCreateWithoutDriverInput, Prisma.DriverTripUncheckedCreateWithoutDriverInput>;
};
export type DriverTripUpdateWithWhereUniqueWithoutDriverInput = {
    where: Prisma.DriverTripWhereUniqueInput;
    data: Prisma.XOR<Prisma.DriverTripUpdateWithoutDriverInput, Prisma.DriverTripUncheckedUpdateWithoutDriverInput>;
};
export type DriverTripUpdateManyWithWhereWithoutDriverInput = {
    where: Prisma.DriverTripScalarWhereInput;
    data: Prisma.XOR<Prisma.DriverTripUpdateManyMutationInput, Prisma.DriverTripUncheckedUpdateManyWithoutDriverInput>;
};
export type DriverTripScalarWhereInput = {
    AND?: Prisma.DriverTripScalarWhereInput | Prisma.DriverTripScalarWhereInput[];
    OR?: Prisma.DriverTripScalarWhereInput[];
    NOT?: Prisma.DriverTripScalarWhereInput | Prisma.DriverTripScalarWhereInput[];
    id?: Prisma.StringFilter<"DriverTrip"> | string;
    driverId?: Prisma.StringFilter<"DriverTrip"> | string;
    startLatitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    startLongitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    destinationLatitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    destinationLongitude?: Prisma.FloatFilter<"DriverTrip"> | number;
    originalDistance?: Prisma.FloatFilter<"DriverTrip"> | number;
    originalTravelTime?: Prisma.FloatFilter<"DriverTrip"> | number;
    routeGeometry?: Prisma.JsonFilter<"DriverTrip">;
    status?: Prisma.EnumDriverTripStatusFilter<"DriverTrip"> | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFilter<"DriverTrip"> | Date | string;
    updatedAt?: Prisma.DateTimeFilter<"DriverTrip"> | Date | string;
    passengerRequestId?: Prisma.StringNullableFilter<"DriverTrip"> | string | null;
};
export type DriverTripCreateWithoutPassengerRequestInput = {
    id?: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    driver: Prisma.UserCreateNestedOneWithoutDriverTripsInput;
};
export type DriverTripUncheckedCreateWithoutPassengerRequestInput = {
    id?: string;
    driverId: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type DriverTripCreateOrConnectWithoutPassengerRequestInput = {
    where: Prisma.DriverTripWhereUniqueInput;
    create: Prisma.XOR<Prisma.DriverTripCreateWithoutPassengerRequestInput, Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput>;
};
export type DriverTripCreateManyPassengerRequestInputEnvelope = {
    data: Prisma.DriverTripCreateManyPassengerRequestInput | Prisma.DriverTripCreateManyPassengerRequestInput[];
    skipDuplicates?: boolean;
};
export type DriverTripUpsertWithWhereUniqueWithoutPassengerRequestInput = {
    where: Prisma.DriverTripWhereUniqueInput;
    update: Prisma.XOR<Prisma.DriverTripUpdateWithoutPassengerRequestInput, Prisma.DriverTripUncheckedUpdateWithoutPassengerRequestInput>;
    create: Prisma.XOR<Prisma.DriverTripCreateWithoutPassengerRequestInput, Prisma.DriverTripUncheckedCreateWithoutPassengerRequestInput>;
};
export type DriverTripUpdateWithWhereUniqueWithoutPassengerRequestInput = {
    where: Prisma.DriverTripWhereUniqueInput;
    data: Prisma.XOR<Prisma.DriverTripUpdateWithoutPassengerRequestInput, Prisma.DriverTripUncheckedUpdateWithoutPassengerRequestInput>;
};
export type DriverTripUpdateManyWithWhereWithoutPassengerRequestInput = {
    where: Prisma.DriverTripScalarWhereInput;
    data: Prisma.XOR<Prisma.DriverTripUpdateManyMutationInput, Prisma.DriverTripUncheckedUpdateManyWithoutPassengerRequestInput>;
};
export type DriverTripCreateManyDriverInput = {
    id?: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
    passengerRequestId?: string | null;
};
export type DriverTripUpdateWithoutDriverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    passengerRequest?: Prisma.PassengerRequestUpdateOneWithoutDriverTripsNestedInput;
};
export type DriverTripUncheckedUpdateWithoutDriverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    passengerRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DriverTripUncheckedUpdateManyWithoutDriverInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    passengerRequestId?: Prisma.NullableStringFieldUpdateOperationsInput | string | null;
};
export type DriverTripCreateManyPassengerRequestInput = {
    id?: string;
    driverId: string;
    startLatitude: number;
    startLongitude: number;
    destinationLatitude: number;
    destinationLongitude: number;
    originalDistance: number;
    originalTravelTime: number;
    routeGeometry: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: $Enums.DriverTripStatus;
    createdAt?: Date | string;
    updatedAt?: Date | string;
};
export type DriverTripUpdateWithoutPassengerRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    driver?: Prisma.UserUpdateOneRequiredWithoutDriverTripsNestedInput;
};
export type DriverTripUncheckedUpdateWithoutPassengerRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    driverId?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DriverTripUncheckedUpdateManyWithoutPassengerRequestInput = {
    id?: Prisma.StringFieldUpdateOperationsInput | string;
    driverId?: Prisma.StringFieldUpdateOperationsInput | string;
    startLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    startLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLatitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    destinationLongitude?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalDistance?: Prisma.FloatFieldUpdateOperationsInput | number;
    originalTravelTime?: Prisma.FloatFieldUpdateOperationsInput | number;
    routeGeometry?: Prisma.JsonNullValueInput | runtime.InputJsonValue;
    status?: Prisma.EnumDriverTripStatusFieldUpdateOperationsInput | $Enums.DriverTripStatus;
    createdAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
    updatedAt?: Prisma.DateTimeFieldUpdateOperationsInput | Date | string;
};
export type DriverTripSelect<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetSelect<{
    id?: boolean;
    driverId?: boolean;
    startLatitude?: boolean;
    startLongitude?: boolean;
    destinationLatitude?: boolean;
    destinationLongitude?: boolean;
    originalDistance?: boolean;
    originalTravelTime?: boolean;
    routeGeometry?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    passengerRequestId?: boolean;
    driver?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    passengerRequest?: boolean | Prisma.DriverTrip$passengerRequestArgs<ExtArgs>;
}, ExtArgs["result"]["driverTrip"]>;
export type DriverTripSelectScalar = {
    id?: boolean;
    driverId?: boolean;
    startLatitude?: boolean;
    startLongitude?: boolean;
    destinationLatitude?: boolean;
    destinationLongitude?: boolean;
    originalDistance?: boolean;
    originalTravelTime?: boolean;
    routeGeometry?: boolean;
    status?: boolean;
    createdAt?: boolean;
    updatedAt?: boolean;
    passengerRequestId?: boolean;
};
export type DriverTripOmit<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = runtime.Types.Extensions.GetOmit<"id" | "driverId" | "startLatitude" | "startLongitude" | "destinationLatitude" | "destinationLongitude" | "originalDistance" | "originalTravelTime" | "routeGeometry" | "status" | "createdAt" | "updatedAt" | "passengerRequestId", ExtArgs["result"]["driverTrip"]>;
export type DriverTripInclude<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    driver?: boolean | Prisma.UserDefaultArgs<ExtArgs>;
    passengerRequest?: boolean | Prisma.DriverTrip$passengerRequestArgs<ExtArgs>;
};
export type $DriverTripPayload<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    name: "DriverTrip";
    objects: {
        driver: Prisma.$UserPayload<ExtArgs>;
        passengerRequest: Prisma.$PassengerRequestPayload<ExtArgs> | null;
    };
    scalars: runtime.Types.Extensions.GetPayloadResult<{
        id: string;
        driverId: string;
        startLatitude: number;
        startLongitude: number;
        destinationLatitude: number;
        destinationLongitude: number;
        originalDistance: number;
        originalTravelTime: number;
        routeGeometry: runtime.JsonValue;
        status: $Enums.DriverTripStatus;
        createdAt: Date;
        updatedAt: Date;
        passengerRequestId: string | null;
    }, ExtArgs["result"]["driverTrip"]>;
    composites: {};
};
export type DriverTripGetPayload<S extends boolean | null | undefined | DriverTripDefaultArgs> = runtime.Types.Result.GetResult<Prisma.$DriverTripPayload, S>;
export type DriverTripCountArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = Omit<DriverTripFindManyArgs, 'select' | 'include' | 'distinct' | 'omit'> & {
    select?: DriverTripCountAggregateInputType | true;
};
export interface DriverTripDelegate<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> {
    [K: symbol]: {
        types: Prisma.TypeMap<ExtArgs>['model']['DriverTrip'];
        meta: {
            name: 'DriverTrip';
        };
    };
    findUnique<T extends DriverTripFindUniqueArgs>(args: Prisma.SelectSubset<T, DriverTripFindUniqueArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "findUnique", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findUniqueOrThrow<T extends DriverTripFindUniqueOrThrowArgs>(args: Prisma.SelectSubset<T, DriverTripFindUniqueOrThrowArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findFirst<T extends DriverTripFindFirstArgs>(args?: Prisma.SelectSubset<T, DriverTripFindFirstArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "findFirst", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    findFirstOrThrow<T extends DriverTripFindFirstOrThrowArgs>(args?: Prisma.SelectSubset<T, DriverTripFindFirstOrThrowArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "findFirstOrThrow", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    findMany<T extends DriverTripFindManyArgs>(args?: Prisma.SelectSubset<T, DriverTripFindManyArgs<ExtArgs>>): Prisma.PrismaPromise<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "findMany", GlobalOmitOptions>>;
    create<T extends DriverTripCreateArgs>(args: Prisma.SelectSubset<T, DriverTripCreateArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "create", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    createMany<T extends DriverTripCreateManyArgs>(args?: Prisma.SelectSubset<T, DriverTripCreateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    delete<T extends DriverTripDeleteArgs>(args: Prisma.SelectSubset<T, DriverTripDeleteArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "delete", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    update<T extends DriverTripUpdateArgs>(args: Prisma.SelectSubset<T, DriverTripUpdateArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "update", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    deleteMany<T extends DriverTripDeleteManyArgs>(args?: Prisma.SelectSubset<T, DriverTripDeleteManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    updateMany<T extends DriverTripUpdateManyArgs>(args: Prisma.SelectSubset<T, DriverTripUpdateManyArgs<ExtArgs>>): Prisma.PrismaPromise<Prisma.BatchPayload>;
    upsert<T extends DriverTripUpsertArgs>(args: Prisma.SelectSubset<T, DriverTripUpsertArgs<ExtArgs>>): Prisma.Prisma__DriverTripClient<runtime.Types.Result.GetResult<Prisma.$DriverTripPayload<ExtArgs>, T, "upsert", GlobalOmitOptions>, never, ExtArgs, GlobalOmitOptions>;
    count<T extends DriverTripCountArgs>(args?: Prisma.Subset<T, DriverTripCountArgs>): Prisma.PrismaPromise<T extends runtime.Types.Utils.Record<'select', any> ? T['select'] extends true ? number : Prisma.GetScalarType<T['select'], DriverTripCountAggregateOutputType> : number>;
    aggregate<T extends DriverTripAggregateArgs>(args: Prisma.Subset<T, DriverTripAggregateArgs>): Prisma.PrismaPromise<GetDriverTripAggregateType<T>>;
    groupBy<T extends DriverTripGroupByArgs, HasSelectOrTake extends Prisma.Or<Prisma.Extends<'skip', Prisma.Keys<T>>, Prisma.Extends<'take', Prisma.Keys<T>>>, OrderByArg extends Prisma.True extends HasSelectOrTake ? {
        orderBy: DriverTripGroupByArgs['orderBy'];
    } : {
        orderBy?: DriverTripGroupByArgs['orderBy'];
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
    }[OrderFields]>(args: Prisma.SubsetIntersection<T, DriverTripGroupByArgs, OrderByArg> & InputErrors): {} extends InputErrors ? GetDriverTripGroupByPayload<T> : Prisma.PrismaPromise<InputErrors>;
    readonly fields: DriverTripFieldRefs;
}
export interface Prisma__DriverTripClient<T, Null = never, ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs, GlobalOmitOptions = {}> extends Prisma.PrismaPromise<T> {
    readonly [Symbol.toStringTag]: "PrismaPromise";
    driver<T extends Prisma.UserDefaultArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.UserDefaultArgs<ExtArgs>>): Prisma.Prisma__UserClient<runtime.Types.Result.GetResult<Prisma.$UserPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | Null, Null, ExtArgs, GlobalOmitOptions>;
    passengerRequest<T extends Prisma.DriverTrip$passengerRequestArgs<ExtArgs> = {}>(args?: Prisma.Subset<T, Prisma.DriverTrip$passengerRequestArgs<ExtArgs>>): Prisma.Prisma__PassengerRequestClient<runtime.Types.Result.GetResult<Prisma.$PassengerRequestPayload<ExtArgs>, T, "findUniqueOrThrow", GlobalOmitOptions> | null, null, ExtArgs, GlobalOmitOptions>;
    then<TResult1 = T, TResult2 = never>(onfulfilled?: ((value: T) => TResult1 | PromiseLike<TResult1>) | undefined | null, onrejected?: ((reason: any) => TResult2 | PromiseLike<TResult2>) | undefined | null): runtime.Types.Utils.JsPromise<TResult1 | TResult2>;
    catch<TResult = never>(onrejected?: ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null): runtime.Types.Utils.JsPromise<T | TResult>;
    finally(onfinally?: (() => void) | undefined | null): runtime.Types.Utils.JsPromise<T>;
}
export interface DriverTripFieldRefs {
    readonly id: Prisma.FieldRef<"DriverTrip", 'String'>;
    readonly driverId: Prisma.FieldRef<"DriverTrip", 'String'>;
    readonly startLatitude: Prisma.FieldRef<"DriverTrip", 'Float'>;
    readonly startLongitude: Prisma.FieldRef<"DriverTrip", 'Float'>;
    readonly destinationLatitude: Prisma.FieldRef<"DriverTrip", 'Float'>;
    readonly destinationLongitude: Prisma.FieldRef<"DriverTrip", 'Float'>;
    readonly originalDistance: Prisma.FieldRef<"DriverTrip", 'Float'>;
    readonly originalTravelTime: Prisma.FieldRef<"DriverTrip", 'Float'>;
    readonly routeGeometry: Prisma.FieldRef<"DriverTrip", 'Json'>;
    readonly status: Prisma.FieldRef<"DriverTrip", 'DriverTripStatus'>;
    readonly createdAt: Prisma.FieldRef<"DriverTrip", 'DateTime'>;
    readonly updatedAt: Prisma.FieldRef<"DriverTrip", 'DateTime'>;
    readonly passengerRequestId: Prisma.FieldRef<"DriverTrip", 'String'>;
}
export type DriverTripFindUniqueArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    where: Prisma.DriverTripWhereUniqueInput;
};
export type DriverTripFindUniqueOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    where: Prisma.DriverTripWhereUniqueInput;
};
export type DriverTripFindFirstArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    where?: Prisma.DriverTripWhereInput;
    orderBy?: Prisma.DriverTripOrderByWithRelationInput | Prisma.DriverTripOrderByWithRelationInput[];
    cursor?: Prisma.DriverTripWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DriverTripScalarFieldEnum | Prisma.DriverTripScalarFieldEnum[];
};
export type DriverTripFindFirstOrThrowArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    where?: Prisma.DriverTripWhereInput;
    orderBy?: Prisma.DriverTripOrderByWithRelationInput | Prisma.DriverTripOrderByWithRelationInput[];
    cursor?: Prisma.DriverTripWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DriverTripScalarFieldEnum | Prisma.DriverTripScalarFieldEnum[];
};
export type DriverTripFindManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    where?: Prisma.DriverTripWhereInput;
    orderBy?: Prisma.DriverTripOrderByWithRelationInput | Prisma.DriverTripOrderByWithRelationInput[];
    cursor?: Prisma.DriverTripWhereUniqueInput;
    take?: number;
    skip?: number;
    distinct?: Prisma.DriverTripScalarFieldEnum | Prisma.DriverTripScalarFieldEnum[];
};
export type DriverTripCreateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DriverTripCreateInput, Prisma.DriverTripUncheckedCreateInput>;
};
export type DriverTripCreateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.DriverTripCreateManyInput | Prisma.DriverTripCreateManyInput[];
    skipDuplicates?: boolean;
};
export type DriverTripUpdateArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    data: Prisma.XOR<Prisma.DriverTripUpdateInput, Prisma.DriverTripUncheckedUpdateInput>;
    where: Prisma.DriverTripWhereUniqueInput;
};
export type DriverTripUpdateManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    data: Prisma.XOR<Prisma.DriverTripUpdateManyMutationInput, Prisma.DriverTripUncheckedUpdateManyInput>;
    where?: Prisma.DriverTripWhereInput;
    limit?: number;
};
export type DriverTripUpsertArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    where: Prisma.DriverTripWhereUniqueInput;
    create: Prisma.XOR<Prisma.DriverTripCreateInput, Prisma.DriverTripUncheckedCreateInput>;
    update: Prisma.XOR<Prisma.DriverTripUpdateInput, Prisma.DriverTripUncheckedUpdateInput>;
};
export type DriverTripDeleteArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
    where: Prisma.DriverTripWhereUniqueInput;
};
export type DriverTripDeleteManyArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    where?: Prisma.DriverTripWhereInput;
    limit?: number;
};
export type DriverTrip$passengerRequestArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.PassengerRequestSelect<ExtArgs> | null;
    omit?: Prisma.PassengerRequestOmit<ExtArgs> | null;
    include?: Prisma.PassengerRequestInclude<ExtArgs> | null;
    where?: Prisma.PassengerRequestWhereInput;
};
export type DriverTripDefaultArgs<ExtArgs extends runtime.Types.Extensions.InternalArgs = runtime.Types.Extensions.DefaultArgs> = {
    select?: Prisma.DriverTripSelect<ExtArgs> | null;
    omit?: Prisma.DriverTripOmit<ExtArgs> | null;
    include?: Prisma.DriverTripInclude<ExtArgs> | null;
};
