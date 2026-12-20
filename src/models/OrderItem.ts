import Stock from "./Stock";

// export type Service = "foods" | "drinks"  | "games" | "laundries";
export default interface OrderItem {
  id: string;
  createdAt?: string | Date;
  itemName: string;
  amount: number;
  quantity: number;
  // category: string;
  // type: Service;
  itemType: ServiceType;
  itemId?: string;
  stock?: Stock;
}