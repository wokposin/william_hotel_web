import User from "./User";

export default interface Payroll {
    name: any;
    position: any;
    id: string;
    createdAt: string;
    updatedAt: string;
    earnings: Record<string, number>;
    deductions: Record<string, number>;
    totalDeductions: string;
    totalEarnings: string;
    netPay: string;
    user: User;
}