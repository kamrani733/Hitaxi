export type Vehicle = {
    id: string;
    plateNum: string;
    model: string;
    vehicleType: VehicleType;
    driverId: string;
  };
  export type ItemObjType={
    id: string;
    driverId: string;
    model: string;
    plateNum: string;
    vehicleType: number;
    numTrip: number;
    status: number;
    confirmedStatus: number;
  }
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
    vehicleId:string;
  };
  export type VehicleDelete = {
    VehicleId: any;
   };
  