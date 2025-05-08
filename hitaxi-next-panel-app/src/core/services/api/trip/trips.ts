import http from "@/core/services/interceptor/index.interceptor";
import { ApiRoutes } from "@/core/services/api-routs";

const statusCodes: { [key: string]: number } = {
  Pending: 0,
  "Searching For Driver": 1,
  "Not Found Driver": 2,
  "In Progress": 3,
  Started: 4,
  Completed: 5,
  Canceled: 6,
};
const typeCodes: { [key: string]: number } = {
  Standard: 0,
  Comfort: 1,
  Business: 2,
  Minibus: 3,
};

async function getTrips({
  page,
  perPage,
  StatusFilter,
  TypeFilter,
  startDate,
  endDate,
}: {
  page: number;
  perPage: number;
  StatusFilter?: string | null;
  TypeFilter?: string | null;
  startDate?: string | null;
  endDate?: string | null;
}) {
  const params = {
    pageNumber: page,
    pageSize: perPage,
    startDate: startDate,
    endDate: endDate,
    status: StatusFilter && statusCodes[StatusFilter],
    tripType: TypeFilter && typeCodes[TypeFilter],
  };

  const response = await http.get(ApiRoutes.trips, { params });

  return response.data;
}

export { getTrips };
