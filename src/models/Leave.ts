import Approval from "./Approval";
import User from "./User";

export default interface Leave {
    id: string;
    updatedAt?: string;
    createdAt: string;
    staffName: string;
    status: string;
    start: string;
    end: string;
    year: string;
    decisionDate: string;
    reason: string;
    staffId?: string;
    staffRole?: string;
    staffPortfolio?: string;
    user?: User;
    approvals?: Approval[];
}