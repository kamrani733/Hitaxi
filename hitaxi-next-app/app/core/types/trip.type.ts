import { List } from 'lodash';

export type TripType = {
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
