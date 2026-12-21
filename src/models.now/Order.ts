import Bill from "./Bill";
import Customer from "./Customer";
import OrderItem from "./OrderItem";

export default interface Order {
  id: string;
  createdAt: Date;
  updatedAt: Date;
  isPaid: boolean;
  isPaidByGuest?: boolean;
  paymentMethod: PaymentType;
  discount: number;
  description: string;
  amount: number;
  terminal: string;
  orderNo?: number;
  refNo: string;
  bookedRoomId?: string;
  orderedById: string;
  clearedById: string | null;
  orderItems?: OrderItem[];
  customer?: Customer;
  bookedRoom?: any;
  bill?: Bill;
}