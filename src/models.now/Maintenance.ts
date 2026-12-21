export interface Maintenance {
    id: string;
    createdAt?: string;
    title: string;
    description: string;
    isResolved?: boolean;
    status?: string;
    createdBy?: string;
    createdById?: string;
    // visibility: Visibility;
    // date: string;
}