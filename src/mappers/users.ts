import type { TUserDTO } from "../schemas/userSchema";

export const mapUsersToDomain = (DTO: TUserDTO) => ({
  ...DTO,
  registrationDate: new Date(DTO.registrationDate),
});
