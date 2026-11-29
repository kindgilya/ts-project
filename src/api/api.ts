import type { TUsers } from "../types/user";
import usersData from "../users.json";

export const getUsers = async () => {
  try {
    // const response = await fetch("https://apimocker.com/users");

    // if (!response.ok) {
    //   throw new Error(`error server. fetch users`);
    // }

    // const users: TUsers = await response.json();

    return new Promise((res) => {
      setTimeout(() => {
        const users: TUsers = usersData;
        res(users);
      }, 1500);
    });
  } catch (error) {
    return error;
  }
};
