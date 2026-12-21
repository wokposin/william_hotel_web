import OrderItem from "../models/OrderItem";
import Bill from "../models/Bill";
import Order from "../models/Order";

// allow exactly one of these three shapes
type Identifier =
  | { customerName: string }
  | { orderNumber: string }
  | { bookedRoomId: string };

export interface CreateOrderBody {
  identifier: Identifier;
  order: Order & { forceOrder: boolean }; // ✅ extend Order with forceOrder
  bill: Bill;
  items: OrderItem[];
}

export interface ItemToRemove extends OrderItem {
  name: string;
  isOrder: boolean;
  duration?: number;
};

export interface OrderHistoryDisplay {
  id: string;
  customerName: string;
  paymentStatus: "Paid" | "Pending";
  paymentMethod: "Cash" | "POS" | "Transfer";
  discount: number;
  amount: string;
  room:string;
}

export interface OrderDetailModal {
  guestName: string;
  purchaseDate: string;
  purchaseTime: string;
  paymentMethod: string;
  isPaidByGuest?: boolean;
  paymentStatus: string;
  orderNumber: string;
  description?: string
  discount: number;
  orderedBy: { name: string, portfolio: string };
  clearedBy: { name: string, portfolio: string } | null;
  amount: number;
  items: OrderItem[];
};
