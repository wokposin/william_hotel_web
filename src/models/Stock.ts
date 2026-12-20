export default interface Stock {
    id: string,
    createdAt: string,
    updatedAt: string,
    opening: number,
    stockIn: number,
    stockOut: number,
    closing:number;
}