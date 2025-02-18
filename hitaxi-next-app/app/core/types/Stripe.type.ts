export interface StripeProduct {
  id: string;
  name: string;
  description?: string;
  defaultPrice?: {
    id: string;
    unitAmount: number;
    currency: string;
  };
}
