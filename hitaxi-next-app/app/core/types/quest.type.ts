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
  id: string;
  status: number;
  startedAt: string | null;
  finishedAt: string | null;
  distance: number;
  totalCost: number;
  tip: number | null;
  userId: string;
  fullName: string;
  userImgUrl: string;
  driverId: string;
  carId: string;
  finalCost: number;
  pickupId: string;
  dropOffId: string;
  promos: any[];
};
