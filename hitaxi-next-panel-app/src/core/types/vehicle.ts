export interface Vehicle {
  id: string;
  plateNum: string;
  vehicleType: number;
  numTrip: number;
  status: number;
  vehicleImgUrl: string | null;
  driverId: string;
  confirmedStatus: number;
  model: string;
}
