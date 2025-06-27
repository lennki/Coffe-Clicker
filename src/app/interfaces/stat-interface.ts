import { FavoriteCoffee } from "./favorite-coffee-interface";

export interface IStat {
  id: number;
  first_name: string;
  last_name: string;
  email: string;
  fav_coffee: FavoriteCoffee[];
  total_count: number;
}