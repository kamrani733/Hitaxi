import http from '@/app/core/services/interceptor/index.interceptor';
import { ApiRoutes } from '../api-routs';

type ItemType = {
  Score: number;
  TripId: string;
  Mood: number;
};

async function UserReview(Obj: ItemType) {
  const Response = await http.post(ApiRoutes.UserReview, Obj);
  return Response;
}

export { UserReview };
