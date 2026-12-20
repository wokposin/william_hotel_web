import type Category from "./Category";

export default interface Game {
  id: string;
  name: string;
  isAvailable: boolean;
  cashPrice: number;
  gameCategory: Category;
  descriptioon?: string;
}