import { List } from 'lodash';

export type TripType = {
  id: string;
  Status: number;
  Distance: number;
  DriverId: string;
  DropOffId: string;
  PickupId: string;
  StartedAt: Date;
  FinshedAt: Date;
  TotalCost: number;
  Tip: number;
  UserId: string;
  CarId: string;
  FinalCost: number;
  Promos: List<string>;
};
export type TripTypeRes = {
  id: string;
  status: number;
  distance: number;
  driverId: string;
  dropOffId: string;
  pickupId: string;
  startedAt: Date;
  finshedAt: Date;
  totalCost: number;
  tip: number;
  userId: string;
  carId: string;
  finalCost: number;
  promos: List<string>;
};
