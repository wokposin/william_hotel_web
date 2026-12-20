import type Category from "./Category";

export default interface Drink {
  id: string;
  updatedAt?: string;
  name: string;
  quantity: number;
  cashPrice: number;
  openBar: number;
  gameHouse: number;
  vipLounge: number;
  privateLounge: number;
  clubHouse: number;
  description?: string;
  drinkCategory: Category;
  descriptioon?: string;
}