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
