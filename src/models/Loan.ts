import { number } from "framer-motion";
import Approval from "./Approval";
import User from "./User";

export default interface Loan {
  id: string;
  createdAt: string;
  updatedAt?: string;
  staffName: string;
  amount: string;
  status: string;
  month: number;
  startMonth: string;
  endMonth: string;
  monthlyDeduction?: number;
  reason: string;
  decisionDate: string;
  staffId?: string;
  staffRole?: string;
  staffPortfolio?: string;
  user?: User;
  approvals?: Approval[];
}