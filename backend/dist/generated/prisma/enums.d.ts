export declare const AppRole: {
    readonly DRIVER: "DRIVER";
    readonly PASSENGER: "PASSENGER";
};
export type AppRole = (typeof AppRole)[keyof typeof AppRole];
export declare const DriverTripStatus: {
    readonly AVAILABLE: "AVAILABLE";
    readonly MATCHED: "MATCHED";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly COMPLETED: "COMPLETED";
    readonly CANCELLED: "CANCELLED";
};
export type DriverTripStatus = (typeof DriverTripStatus)[keyof typeof DriverTripStatus];
export declare const PassengerRequestStatus: {
    readonly AVAILABLE: "AVAILABLE";
    readonly MATCHED: "MATCHED";
    readonly IN_PROGRESS: "IN_PROGRESS";
    readonly COMPLETED: "COMPLETED";
    readonly CANCELLED: "CANCELLED";
};
export type PassengerRequestStatus = (typeof PassengerRequestStatus)[keyof typeof PassengerRequestStatus];
