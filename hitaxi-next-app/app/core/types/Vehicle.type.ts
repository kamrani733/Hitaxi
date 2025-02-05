export type Vehicle = {
    id: string;
    plateNum: string;
    model: string;
    vehicleType: VehicleType;
    driverId: string;
  };
  
  export enum VehicleType {
    Sedan = 0,
    SUV = 1,
    Truck = 2,
    Van = 3,
    Other = 4,
  }
  
  export type VehicleInput = {
    plateNum: string;
    model: string;
    vehicleType: VehicleType;
    driverId: string;
  };
  export type VehicleDelete = {
    VehicleId: any;
    driverId: string;
  };
  