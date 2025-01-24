export type ReasonsType = {
  DriverDeniedGoDestination: boolean;
  WaitingLong: boolean;
  DriverDeniedPickup: boolean;
  PriceNotReasonable: boolean;
  UnableContactDriver: boolean;
};

export type CancelTripType = {
  CancelReason: ReasonsType;
  Others: string;
};
