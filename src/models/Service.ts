import type Category from "./Category";

export default interface Service {
  id: string;
  name: string;
  cashPrice: number;
  quantity?: number;
  category: string;
  description?: string;
}