import { useEffect } from "react";
import styles from "./usersList.module.scss";
import {
  fetchUsers,
  selectUsersError,
  selectUsersIsLoading,
} from "../../services/slices/usersSlice";
import { useDispatch, useSelector } from "../../services/store";
import UserCard from "../UserCard/UserCard";
import { selectFilteredUsers } from "../../services/selectors/usersSelectors";

// const searchFields: (keyof TUser)[] = ["name", "username", "email"];

const UsersList = () => {
  const dispatch = useDispatch();
  // const nameValue = useSelector(selectNameValue);
  const filteredUsers = useSelector(selectFilteredUsers);
  const usersIsLoading = useSelector(selectUsersIsLoading);
  const usersError = useSelector(selectUsersError);

  // const predicate = createFilterPredicate<TUser>({
  //   _search: {
  //     query: nameValue.trim().toLowerCase(),
  //     fields: searchFields,
  //   },
  // });
  // const filteredUsers = users.filter(predicate);

  useEffect(() => {
    dispatch(fetchUsers());
  }, [dispatch]);

  if (usersIsLoading) {
    return <div>Loading...</div>;
  }

  if (usersError.length > 0) {
    return <div>Error...</div>;
  }

  return (
    <div className={styles["users-list"]}>
      {filteredUsers.map((user) => (
        <UserCard {...user} key={user.id} />
      ))}
    </div>
  );
};

export default UsersList;
