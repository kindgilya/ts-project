import { createAsyncThunk, createSlice } from "@reduxjs/toolkit";
import type { RootState } from "../store";
import { getUsers } from "../../api/api";
import type { TUser } from "../../types";

type TInitialState = {
  list: TUser[];
  isLoading: boolean;
  error: string;
};

const initialState: TInitialState = {
  list: [],
  isLoading: false,
  error: "",
};

export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      return (await getUsers()) as TUser[];
    } catch (error) {
      const errorMessage =
        error instanceof Error
          ? error.message
          : "error createAsyncThunk fetchUsers";
      return rejectWithValue(errorMessage);
    }
  },
);

// rejectWithValue - эт офункция  для выбрасывания и передачи ошибки в extraReducers
// usersList userCard компоненты создать и чтобы данные порендерелись

export const usersSlice = createSlice({
  name: "users",
  initialState,
  reducers: {},
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.isLoading = true;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.isLoading = false;
        state.list = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.isLoading = false;
        state.error = action.payload as string;
      });
  },
});

// export const usersReducer = usersSlice.reducer
export const { reducer: usersReducer } = usersSlice;
// export default usersSlice.reducer;
export const selectUsers = (state: RootState) => state.users.list;
export const selectUsersIsLoading = (state: RootState) => state.users.isLoading;
export const selectUsersError = (state: RootState) => state.users.error;

// export const selectUsersByBetweenAge = (state: RootState) => state.users.list.filter(user => user.age < min && user.age > max);
// export const selectUsersByBetweenAge = createSelector(
//   [selectUsers, selectFilter],
//   (users, filter) => {
//     return users.filter(
//       (user) => user.age < filter.age.min && user.age > filter.age.max,
//     );
//   },
// );

/* 

btn click -> toggleTheme
  export const selectUsersByBetweenAge = (state: RootState) => state.users.list.filter(user => user.age < min && user.age > max);

*/
