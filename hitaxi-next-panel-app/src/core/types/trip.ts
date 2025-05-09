export interface Trip {
  createdAt: string;
  pickupLocation: string;
  dropoffLocation: string;
  plateNumber: string;
  carModel: string;
  driverName: string;
  driverProfileImgUrl: string;
  id: string;
  status: number;
  startedAt: string | null;
  finshedAt: string | null;
  distance: number;
  totalCost: number | null;
  tip: number | null;
  userId: string;
  driverId: string;
  userProfileImgUrl: string | null;
  carId: string | null;
  userName: string;
  finalCost: number | null;
  rating: number | null;
  carType: string | null;
  pickupId: string;
  dropOffId: string;
  promos: string[];
}
