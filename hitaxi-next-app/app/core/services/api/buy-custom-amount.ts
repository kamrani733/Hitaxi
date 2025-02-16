import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

async function BuyCustomAmount(email: string, amount: number, currency: string) {
  const url = `${ApiRoutes.BuyCustomAmount}`;

  const response = await http.post(url, {
    Amount: amount,
    Email: email,
    Currency: currency,
  });

  return response;
}

export { BuyCustomAmount };
