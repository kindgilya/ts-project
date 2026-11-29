// import React, { useState } from "react";
import Form from "../Form/Form";
import Input from "../Input/Input";
// import { TUserSchema, type TUserDTO } from "../../schemas/userSchema";
// import Button from "../Button/Button";
import { useForm, type FieldValues } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { Button } from "antd";

// type Test = {
//   key: string;
//   value: string | number;
// };

// type Test = {
//   [K in keyof TUserDTO]: {
//     key: K;
//     // Если свойство — это массив, то значение должно быть типом элемента массива,
//     // иначе — типом самого свойства
//     value: TUserDTO[K] extends Array<infer U> ? U : TUserDTO[K];
//   };
// }[keyof TUserDTO];

const UserForm = () => {
  // const [userData, setUserData] = useState<TUserDTO>({
  //   id: "",
  //   age: 0,
  //   name: "",
  //   registrationDate: "",
  //   sex: "male",
  //   hobby: [],
  //   status: "1",
  // });

  // const [isSend, setIsSend] = useState(false);

  // const [errors, setErrors] = useState({
  //   id: "",
  //   age: "",
  //   name: "",
  //   registrationDate: "",
  //   sex: "",
  //   hobby: "",
  //   status: "",
  // });

  /* 
  
  + 1. блокировка кнопки сенд
  + 2. хранение ошибок
  + 3. сброс формы при успехе

  */

  // const setUserDataHandler = ({ key, value }: Test) => {
  //   if (userData[key] === undefined) {
  //     return;
  //   }

  //   if ((key === "age" && value < 0) || (value as number) > 99) {
  //     setErrors({
  //       ...errors,
  //       [key]: "age error age",
  //     });

  //     return;
  //   }

  //   // errors

  //   if (Array.isArray(userData[key])) {
  //     setUserData({
  //       ...userData,
  //       [key]: [...userData[key], value],
  //     });
  //     return;
  //   }

  //   setUserData({
  //     ...userData,
  //     [key]: value,
  //   });

  //   // clear errors
  //   setErrors({
  //     ...errors,
  //     id: "",
  //     age: "",
  //     name: "",
  //     registrationDate: "",
  //     sex: "",
  //     hobby: "",
  //     status: "",
  //   });
  // };

  // const formSubmit = async () => {
  //   setIsSend(true);
  //   // const result = TUserSchema.safeParse(userData);

  //   // if (!result.success) {
  //   //   console.log(result);

  //   //   // error
  //   //   return;
  //   // }

  //   await new Promise((res) => setTimeout(res, 2000));
  //   // fetch
  //   console.log(JSON.stringify(userData));
  //   setUserData({
  //     id: "",
  //     age: 0,
  //     name: "",
  //     registrationDate: "",
  //     sex: "male",
  //     hobby: [],
  //     status: "1",
  //   });
  //   setIsSend(false);
  // };

  // type TUserData = {
  //   id: string;
  //   age: string;
  //   name: string;
  //   registrationDate: string;
  //   sex: string;
  //   hobby: string;
  //   status: string;
  // };

  const TUserSchema = z.object({
    id: z.string(),
    age: z.string(),
    name: z.string(),
    registrationDate: z.string(),
    sex: z.string(),
    hobby: z.string(),
    status: z.string(),
  });

  type TUserData = z.infer<typeof TUserSchema>;

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<TUserData>({ resolver: zodResolver(TUserSchema) });

  const formSubmit = async (userData: FieldValues) => {
    await new Promise((res) => setTimeout(res, 2000));
    // fetch
    console.log(userData);
  };

  // const id = watch("id");

  return (
    <>
      <Form use="primary" onSubmit={handleSubmit(formSubmit)}>
        <Input type="text" use="primary" {...register("id")} />
        <Input
          type="number"
          use="primary"
          placeholder="age"
          {...register("age", {
            required: "Это поле обязательно",
            min: { value: 0, message: "age error 0" },
            max: { value: 100, message: "age error 100" },
          })}
        />
        {errors.age && <p style={{ color: "red" }}>{errors.age.message}</p>}
        <Input type="text" use="primary" {...register("name")} />
        <Input type="text" use="primary" {...register("registrationDate")} />
        <Input type="text" use="primary" {...register("sex")} />
        <Input type="text" use="primary" {...register("hobby")} />
        <Input type="text" use="primary" {...register("status")} />
        <Button type="primary" htmlType="submit">
          ok
        </Button>
      </Form>
    </>
  );
};

export default UserForm;
