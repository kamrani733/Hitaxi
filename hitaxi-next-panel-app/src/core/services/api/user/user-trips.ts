import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

const statusCodes: { [key: string]: number } = {
  Completed: 5,
  Canceled: 6,
};

async function getUserTrips({
  page,
  perPage,
  status,
  userId,
}: {
  page: number;
  perPage: number;
  status?: string | null;
  userId: string;
}) {
  const params = {
    pageNumber: page,
    pageSize: perPage,
    status: status && statusCodes[status],
  };

  const response = await http.get(ApiRoutes.userTrips + `/${userId}`, {
    params,
  });

  return response.data;
}

export { getUserTrips };
