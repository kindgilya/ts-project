import { createSlice, type PayloadAction } from "@reduxjs/toolkit";
import type { RootState } from "../store";

/** Значение фильтра: число, строка, массив или диапазон { min, max } */
// type FilterValue<T> =
//   | T
//   | T[]
//   | (T extends number ? { min: number; max: number } : never);

// /** Поиск подстроки в нескольких полях (хотя бы одно совпадает). */
// export type SearchInFields<T> = {
//   query: string;
//   fields: (keyof T)[];
// };

// /** Объект фильтров по ключам (ключ — поле элемента, значение — условие фильтра) */
// export type FilterCriteria<T extends Record<string, unknown>> = {
//   [K in keyof T]?: FilterValue<T[K]> | null | undefined;
// } & {
//   /** Спец. критерий: строка query ищется в полях fields (совпадение по любому полю). */
//   _search?: SearchInFields<T> | null | undefined;
// };

// /**
//  * Создаёт функцию-предикат для фильтрации массива по объекту критериев.
//  * — Пустые значения (null/undefined/''/0) в критериях игнорируются.
//  * — _search: { query, fields } — подстрока query ищется в полях fields (совпадение по любому).
//  * — Объект { min, max } — проверка диапазона (для чисел).
//  * — Массив в критерии — проверка вхождения (или пересечения, если у элемента массив).
//  * — Остальное — строгое равенство.
//  */
// export function createFilterPredicate<T extends Record<string, unknown>>(
//   filteredData: FilterCriteria<T>,
// ): (item: T) => boolean {
//   return (item: T) => {
//     return (Object.keys(filteredData) as (keyof T)[]).every((key) => {
//       const criteria = filteredData[key];
//       if (criteria == null || criteria === "") return true;

//       if (
//         key === "_search" &&
//         typeof criteria === "object" &&
//         "query" in criteria &&
//         "fields" in criteria
//       ) {
//         const { query, fields } = criteria as SearchInFields<T>;
//         const q = (query ?? "").trim().toLowerCase();
//         if (!q) return true;
//         return (fields as (keyof T)[]).some((field) => {
//           const val = item[field];
//           return val != null && String(val).toLowerCase().includes(q);
//         });
//       }

//       const itemVal = item[key];

//       if (
//         typeof criteria === "object" &&
//         criteria !== null &&
//         !Array.isArray(criteria) &&
//         "min" in criteria &&
//         "max" in criteria
//       ) {
//         const range = criteria as { min: number; max: number };
//         const num = Number(itemVal);
//         return !Number.isNaN(num) && range.min <= num && range.max >= num;
//       }

//       if (Array.isArray(criteria)) {
//         if (Array.isArray(itemVal)) {
//           return (itemVal as unknown[]).some((val) =>
//             (criteria as unknown[]).includes(val),
//           );
//         }
//         return (criteria as unknown[]).includes(itemVal as never);
//       }

//       return criteria === itemVal;
//     });
//   };
// }

type TInitialState = {
  nameValue: string;
};

const initialState: TInitialState = {
  nameValue: "",
};

export const filterSlice = createSlice({
  name: "filter",
  initialState,
  reducers: {
    setFilterItem(
      state,
      action: PayloadAction<Record<keyof TInitialState, string>>,
    ) {
      // const formState = action.payload;
      state.nameValue = action.payload.nameValue;
    },
  },
});

export const { reducer: filterReducer } = filterSlice;
export const { setFilterItem } = filterSlice.actions;
export const selectFilterAll = (state: RootState) => state.filter;
export const selectNameValue = (state: RootState) => state.filter.nameValue;

/* 

page users -> filter
1 filter: (ui kit)
  - age 0 100 -> range -> {min: 20, max: 30}
  - money 0 10000 -> range -> 0
  - workStatus [] "free", "" -> []
  button -> filter

2 сбор данных со всех полей фильтра
3. очистить большой объект собранных данных от пустышек(от дефолтов)
const filters = {
age: {min: 20, max: 30},
money: 0,
workStatus: [],
}

if(filters.money === 0) delete filters.money
4. сохрание итогового очищенного filters в filterSlice.ts dispatch(setFilterItem(filters))

*/
