import type { ScootersResponse, TScooter } from "../../types";
import { baseApi } from "./baseApi";

export const scootersApi = baseApi.injectEndpoints({
  endpoints: (builder) => ({
    getScooters: builder.query<ScootersResponse, { page: number }>({
      query: ({ page }) => `skuters?_page=${page}&_per_page=8`,

      // 1. Единый ключ кэша для всех страниц этого запроса
      serializeQueryArgs: ({ endpointName }) => {
        return endpointName;
      },

      // 2. Объединение кэша
      merge: (currentCache, newItems, { arg }) => {
        // Если запросили 1-ю страницу (например, сброс или рестарт), перезаписываем кэш
        if (arg.page === 1) {
          return newItems;
        }
        // Иначе склеиваем старый список с новым
        return {
          ...newItems,
          data: [...currentCache.data, ...newItems.data],
        };
      },

      // 3. Делать сетевой запрос каждый раз, когда меняется page
      forceRefetch({ currentArg, previousArg }) {
        return currentArg?.page !== previousArg?.page;
      },
    }),
    getScooterById: builder.query<TScooter, string>({
      query: (id) => `skuters/${id}`,
      // providesTags: (result, _, id) => [
      //   { type: "Scooters", id },
      //   { type: "Scooters", id: "LIST" },
      // ],
    }),
    updateScooter: builder.mutation<TScooter, TScooter>({
      // query: (data) => `skuters/${data.id}`,

      query: (data) => ({
        url: `skuters/${data.id}`,
        method: "PATCH",
        body: data,
      }),
      invalidatesTags: ["Scooters"],
    }),

    // Список всех пользователей
    // getUsers: builder.query<User[], void>({
    //   query: () => "users",
    //   providesTags: (result) =>
    //     result
    //       ? [
    //           // Тег на КАЖДОГО пользователя по его id
    //           ...result.map(({ id }) => ({ type: "Users" as const, id })),
    //           // Общий тег на сам список
    //           { type: "Users", id: "LIST" },
    //         ]
    //       : [{ type: "Users", id: "LIST" }],
    // }),

    //  // Один пользователь по id
    // getUserById: builder.query<User, number>({
    //   query: (id) => `users/${id}`,
    //   providesTags: (result, error, id) => [{ type: "Users", id }],
    // }),

    // // Обновление одного пользователя
    // updateUser: builder.mutation<User, Partial<User> & { id: number }>({
    //   query: ({ id, ...body }) => ({
    //     url: `users/${id}`,
    //     method: "PATCH",
    //     body,
    //   }),
    //   // Инвалидируем ТОЛЬКО тег этого пользователя (и список, если нужно)
    //   invalidatesTags: (result, error, { id }) => [
    //     { type: "Users", id },
    //     { type: "Users", id: "LIST" },
    //   ],
    // }),
  }),
});

// кеш
// 1 ["Scooters"] ьро кершл кеьр   2 ["Users"] кертоектрлкер  ["Cars"] 3оотеклрор

// // 10
// const {} = useGetScootersQuery();
// const {} = useGetScootersQuery();
// const {} = useGetScootersQuery();
// const {} = useGetScootersQuery();
// const {} = useGetScootersQuery();
// const {} = useGetScootersQuery();

export const {
  useGetScootersQuery,
  useUpdateScooterMutation,
  useGetScooterByIdQuery,
} = scootersApi;

/* 

Redux, Zustand — иммутабельность + сравнение по ссылке (pull-модель: компонент сам забирает данные).
MobX — мутабельность + граф зависимостей (push-модель: данные сами говорят «я изменилось»).
RTK Query / React Query — надстройка для серверного кеша, а не стейта как такового.

*/

// GraphQL

/* 

Один запрос вместо трёх: в REST пришлось бы звать /users/5, потом /users/5/scooters, потом /users/5/trips. В GraphQL — один round-trip.
Плоский ответ: Apollo нормализует вложенные объекты в кеше по их id, поэтому один и тот же самокат из разных запросов — это одна запись в кеше, а не дубли.
Сервер сам решает, как достать связанные данные — на бэкенде это «резолверы», фронтенду про это думать не нужно.


*/

// query GetUser($id: ID!) {
//   user(id: $id) {
//     id
//     name
//     scooters {
//       id
//       model
//       battery
//     }
//     trips {
//       id
//       distance
//       startedAt
//     }
//   }
// }

// {
//   "data": {
//     "user": {
//       "id": "5",
//       "name": "Алексей",
//       "scooters": [
//         {
//           "id": "s101",
//           "model": "Scooter X-Pro",
//           "battery": 87
//         },
//         {
//           "id": "s102",
//           "model": "CityRide Lite",
//           "battery": 43
//         }
//       ],
//       "trips": [
//         {
//           "id": "t205",
//           "distance": 3.2,
//           "startedAt": "2024-11-20T10:15:00Z"
//         },
//         {
//           "id": "t206",
//           "distance": 1.8,
//           "startedAt": "2024-11-20T14:30:00Z"
//         },
//         {
//           "id": "t207",
//           "distance": 5.4,
//           "startedAt": "2024-11-21T09:00:00Z"
//         }
//       ]
//     }
//   }
// }
