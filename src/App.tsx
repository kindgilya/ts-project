import { Provider } from "react-redux";
import { store } from "./services/store";
import UsersList from "./components/UsersList/UsersList";
import Filter from "./components/Filter/Filter";
import UserForm from "./components/UserForm/UserForm";
import CardExample from "./components/Card/CardExample";
import WorkForm from "./components/WorkForm/WorkForm";
import AdminDashboard from "./components/AdminDashboard/AdminDashboard";

const App = () => {
  return (
    <Provider store={store}>
      {/* <Filter />
      <UsersList />
      <UserForm /> */}
      {/* <CardExample /> */}
      {/* <WorkForm /> */}
      <AdminDashboard />
    </Provider>
  );
};

export default App;
