// export const selectUsersByBetweenAge = createSelector(
//   [selectUsers, selectFilter],
//   (users, filter) => {
//     return users.filter(
//       (user) => user.age < filter.age.min && user.age > filter.age.max,
//     );
//   },
// );

import { createSelector } from "@reduxjs/toolkit";
import { selectUsers } from "../slices/usersSlice";
import { selectNameValue } from "../slices/filterSlice";

export const selectFilteredUsers = createSelector(
  [selectUsers, selectNameValue],
  (users, name) => {
    if (name.length === 0) return users;

    return users.filter((user) =>
      user.name.toLowerCase().includes(name.toLowerCase()),
    );
  },
);

// система по продаже квартир

/* 

comp A -> показать все 
comp A1

comp B -> показать все на карте
  --------
    comp B1
    comp B2
    comp B3

    проблемы:
    1. много компонентов хочет обращаться к одному end api
      useEf -> dis(fetchUsers())
      useEf -> dis(fetchUsers())
      useEf -> dis(fetchUsers())
      useEf -> dis(fetchUsers())
    2. данные становятся не актуальны, требуется перезапрос
      механизм чтобы точечно говорить что устарело (tags)
    3. кеш
    4. надо вручную отслеживать data loader error

    Решение боли:
    RTK Query

    А что если хочется кещ и тд но не хочется писать на redux
    Решение боли:
    Tanstack Query 
     react -> react-query

*/
