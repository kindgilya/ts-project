import type { TGeo } from "./geo";

export type TAddress = {
  geo: TGeo;
  city: string;
  suite: string;
  street: string;
  zipcode: string;
};
