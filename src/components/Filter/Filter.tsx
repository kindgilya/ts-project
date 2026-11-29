import { useDispatch, useSelector } from "../../services/store";
import { setFilterItem } from "../../services/slices/filterSlice";
import { selectFilterAll } from "../../services/slices/filterSlice";
import Input from "../Input/Input";

const Filter = () => {
  const dispatch = useDispatch();
  const { nameValue } = useSelector(selectFilterAll);

  /* 
  
  {
    nameValue: name,
    age: {
      min: 0,
      max: 20
    },
    games: ['game1', 'game2']
  }
  
  */

  const nameSearchHandler = (name: string) => {
    dispatch(setFilterItem({ nameValue: name }));
  };

  // type TFormInitialState = {
  //   name: string,
  //   colors: "red" | "green" | "blue"[]
  // }

  // const formHandler = (formInitialState: TFormInitialState) => {
  //   // clear empty filelds
  //   dispatch(setFilterItem({ key: "nameValue", value: name }));
  // };

  return (
    <div className="filter">
      <Input
        value={nameValue}
        handler={nameSearchHandler}
        placeholder="Поиск..."
      />
      {/* <checkbox name="red">red</checkbox>
      <checkbox name="green">green</checkbox>
      <checkbox name="blue">blue</checkbox> */}
    </div>
  );
};

export default Filter;
