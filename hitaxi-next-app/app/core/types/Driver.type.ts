export type Driver = {
  userName: string;
  carModel: string;
  rating: string;
  plateNum: string;
  id: string;
  profileImageUrl: string;
  memberSince: string;
  licenseNumber: string;
  licenseImgUrl: string;
};

export type DriverProfile = {
  id: string;
  profileImageUrl: string | null;
  subscription: number;
  memberSince: string;
  numTrips: number;
  rating: number;
  licenseNumber: string;
  licenseImgUrl: string;
  userName: string;
  phoneNumber: string;
  carModel: string | null;
  plateNum: string | null;
  yearsOfMembership: number;
};
