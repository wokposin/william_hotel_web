import User from "./User";

// Customer type
export default interface Approval {
  updatedAt: string | Date;
  id: string;
  createdAt?: string;
  status: string;
  approvedById: string;
  approveBy: User;
}