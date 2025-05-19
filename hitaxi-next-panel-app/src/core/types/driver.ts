export interface Driver {
  id: string;
  profileImageUrl: string | null;
  driveInfoDocUrl: string | null;
  subscription: number;
  memberSince: string;
  numTrips: number;
  rating: number;
  licenseNumber: string | null;
  licenseImgUrl: string | null;
  userName: string;
  phoneNumber: string;
  carModel: string;
  plateNum: string;
  yearsOfMembership: number;
}
