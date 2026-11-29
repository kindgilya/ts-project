import type { TUser, TUserDetail, TUsers } from "../../types";
import { baseApi } from "./baseApi";

export const usersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getUsers: builder.query<TUsers, null>({
      query: () => `users`,
      providesTags: ["Users"],
    }),
    getUserById: builder.query<TUserDetail, string>({
      query: (id) => `users/${id}`,
      providesTags: ["Users"],
    }),
  }),
});

export const { useGetUsersQuery, useGetUserByIdQuery } = usersApi;
