import Bill from "./Bill";
import BookedRoom from "./BookedRoom";
import Customer from "./Customer";

export default interface Booking {
  id: string;
  createdAt: string;
  updatedAt: string;
  amount: number | string;
  bookingNo: number;
  isPaid: boolean;
  duration: string;
  refNo?: string;
  customerId?: string;
  billId?: string;
  customer?: Customer;
  description?: string;
  discount?: number;

  bill: Bill;
  bookedRooms?: BookedRoom[];
}