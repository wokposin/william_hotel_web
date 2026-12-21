import Permission from "./Permission";

// type PayRollIncome = { title: string, }
// Customer type
export default interface User {
  id: string;
  firstName: string;
  middleName?: string;
  lastName: string;
  gender: Gender;
  phone: string;
  email: string;
  role: string;
  portfolio: string;
  isActive?: boolean;
  isDelete?: boolean;
  forceReset?: boolean;
  dob?: string;
  userName?: string;
  address?: string;
  state?: string;
  nationality?: string;
  nokName?: string;
  nokAddress?: string;
  nokEmail?: string;
  nokPhone?: string;
  nokRelation?: string;
  startDate?: string;
  salary?: number;
  bank?: string;
  accountNo?: string;
  password?: string;
  staffId?: string;
  leaveQuota?: number;
  leaveUsedDays?: number;
  settings?: { name: string, value: string }[];
  permissions?: Permission[];
  payroll?: {
    deductions: Record<string, number>,
    earnings: Record<string, number>,
  }
}