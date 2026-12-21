import User from "./User";

export default interface Loan {
  id: string;
  createdAt: string;
  staffName: string;
  amount: string;
  status: string;
  month: number;
  reason: string;
  decisionDate: string;
  staffId?: string;
  user?: User;
  decidedBy?: User;
}