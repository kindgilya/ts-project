import * as z from "zod";

export const TUserStatusSchema = z.enum(["1", "2"]);

export const TUserSchema = z.object({
  id: z.uuid(),
  age: z
    .number()
    .min(0)
    .max(99)
    .nullable()
    .transform((val) => val ?? 0),
  name: z.string(),
  registrationDate: z.iso.datetime(),
  sex: z.enum(["male", "female"]),
  hobby: z.array(z.string()),
  status: TUserStatusSchema,
});

export type TUserStatusDTO = z.infer<typeof TUserStatusSchema>;
export type TUserDTO = z.infer<typeof TUserSchema>;

/* 

work with forms

1. new FormData(linkToform)
2. управляемые компоненты

input onChange -> useState("")
input onChange -> useState("")
input onChange -> useState("")

3. react hook form, formik.org

4. uikit -> form


*/
