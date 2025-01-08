export type PromoType = {
  id: string;
  expireAt: string;
  code: string;
  discountType: number;
  usageCount: number;
  maxUsage: number;
  status: number;
  offPercentage: number;
};
