import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function BuySubscription(priceId: string, email: string) {
  const url = `${ApiRoutes.BuySubscription}`;

  const response = await http.post(url, {
    PriceId: priceId,
    Email: email,
  });

  return response;
}

export { BuySubscription };
