import Customer from "../models/Customer";
import User from "../models/User";
import Hotel from "../models/Hotel";
import Order from "../models/Order";
import  Bill from "../models/Bill";
import OrderItem from "../models/OrderItem";
import Booking from "../models/Booking";
import BookedRoom from "../models/BookedRoom";

export interface BillResponseItem {
    // [x: string]: any; add any key
    id: string;
    amount: string;
    orderedById: string;
    customerId: string;
    paymentMethod: string;
    paymentStatus: "Paid" | "Pending";
    isPaid: boolean;
    orderNo: number;
    bookingNo: number;
    bookingType: string;

    checkInDate: Date;

    description?: string;
    discount: number;
    clearedById?: string;

    customer: Customer;
    bookedRoom: {
      guestName: string;
      room: {
        number: string;
      }
    },
    bookedRooms: any[];
    orderItems?: OrderItem[]
};

export interface BillHistoryResponse {
  orders?: Order[];
  bookings?: Booking[];
  bookedRooms?: BookedRoom[];
};

export type BillData = {
  bookings?: BookedRoom[];
  orders?: Order[];
  discount?: number;
  hotel: Hotel;
  guestName?: string;
  issuedBy?: string;
  issuedAt?: string;
  billNumber: string;
  // vatRate?: number; // e.g. 0.075 for 7.5%
  // serviceRate?: number; // e.g. 0.1 for 10%
  // onClose: () => void;
};
