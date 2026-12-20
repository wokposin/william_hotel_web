import Booking from "./Booking";
import Order from "./Order";

// Customer type
export default interface Bill {
  id: string;
  createdAt?: string;
  billNo?: number;
  billNumber?: string;
  orderedById: string;
  bookings?: Booking[];
  orders?: Order[];
}