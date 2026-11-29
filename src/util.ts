import * as z from "zod";

// const TUserSchema = z.object({
//   id: z.number(),
//   name: z.string(),
//   age: z.number(),
// });

// type TUser = z.infer<typeof TUserSchema>;

// // type TUser = {
// //   id: number;
// //   name: string;
// //   age: number;
// // };

// const user: TUser = {
//   //   id: 1,
//   age: 24,
//   name: "Anna",
// };

// const printUser = (user: TUser) => {
//   const template = `id: ${user.id}, age: ${user.age}, name: ${user.name}`;
//   return template;
// };

// console.log(printUser(user));

const TColorsSchema = z.enum(["work", "error", "power", "any"]);

const TSamokatSchema = z.object({
  id: z.number(),
  model: z.string(),
  color: z.enum(["black", "white", "red"]),
  status: TColorsSchema,
  lastSeenAt: z.iso.datetime(),
});

const TSamokatUpdateSchema = TSamokatSchema.partial();

const TMonoSchema = z.object({
  id: z.number(),
  model: z.string().min(0).max(10).nullable(), // 'hethr' | null
  color: z.enum(["black"]).optional(),
  status: TColorsSchema,
  test: z.number().default(0),
});

type TSamokatDTO = z.infer<typeof TSamokatSchema>;

const mapSamokatToDomain = (dto: TSamokatDTO) => ({
  ...dto,
  lastSeenAt: new Date(dto.lastSeenAt),
});

type TSamokat = ReturnType<typeof mapSamokatToDomain>;

/* 

Data Transfer Object (DTO) — один из шаблонов проектирования, используется для передачи данных между подсистемами приложения[1], 
чтобы уменьшить количество вызовов методов (например, базы данных), снизить сетевую нагрузку

*/

/* 

контракт -> 4 частей
1. Схема
2. DTO - data transfer object
3. Мепперы (map) (опционально но желательно)
4. Доменный тип

*/

// DTO
const samokat1 = {
  id: 342,
  model: "t45rt",
  color: "black",
  status: "work",
  lastSeenAt: "2026-02-12T06:05:00Z",
};
