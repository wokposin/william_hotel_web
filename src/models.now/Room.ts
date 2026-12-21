export default interface Room {
  id: string;
  number: string;
  name: string;
  cashPrice: number;
  isOccupied: boolean;
  terminal?: "t1" | "t2";
  passKey?: string;
  headline?: string;
}
