import User from "./User";

export default interface Expenditure {
  id: string;
  createdAt: string;
  updatedAt: string;
  amount: number;
  expenditureCategoryId: string;
  title: string;
  terminal?: string;
  category?: string;
  description?: string;
  recordBy?: User;
}