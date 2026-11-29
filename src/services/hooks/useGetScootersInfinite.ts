import { useInfiniteQuery } from "@reduxjs/toolkit/query/react";
import { scootersApi } from "../api/skutersApi";

export function useGetScootersInfinite() {
  return useInfiniteQuery(scootersApi.endpoints.getScooters, {
    queryParamName: "page",
    initialPageParam: 1,
    hasNextPage: (lastPage: []) => lastPage.length > 0,
  });
}
