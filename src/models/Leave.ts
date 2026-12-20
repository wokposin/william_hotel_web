import User from "./User";

export default interface Leave {
    id: string;
    createdAt: string;
    staffName: string;
    status: string;
    start: string;
    end: string;
    year: string;
    decisionDate: string;
    reason: string;
    user?: User;
    staffId?: string;
    decidedBy?: User;
}