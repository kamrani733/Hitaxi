export type QuestType = {
  id: string;
  image: string | null;
  ClientName: string;
  ClientId: string;
  distance: number;
  time: string;
  cost: number;
  date: string;
};

export type QuestResponseType = {
  plateNumber?: null;
  carModel?: null;
  driverName: string;
  driverProfileImgUrl?: null | string;
  userProfileImgUrl?: null | string;
  userImgUrl?: null | string;
  userName: null | string;
  id: string;
  status: number;
  startedAt?: null;
  finshedAt?: null;
  distance: number;
  totalCost: number;
  tip?: null;
  userId: string;
  driverId: string;
  carId: string;
  fullName: string;
  finalCost: number;
  pickupId: string;
  dropOffId: string;
  promos?: null[] | null;
};
