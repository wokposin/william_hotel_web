import type Category from "./Category";

export default interface Laundry{
  id: string;
  name: string;
  isAvailable: boolean;
  cashPrice: number;
  laundryCategory: Category;
  descriptioon?: string;
}