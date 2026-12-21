// interface Room {
//   id: string;
//   number: string;
//   guest: string;
//   checkIn: string;
//   checkOut: string;
//   price: number;
//   status: "Active" | "Checked-out";
//   checkInBy?: string;
//   checkOutBy?: string;
// }

import BookedRoom from "../models/BookedRoom";

export interface GuestBooking {
  bookingNo: string;
  guest: string;
  bookingType: string;
  createdAt: string;
  bookedRooms: BookedRoom[];
  totalBeforeDiscount: number;
  discount: number;
  totalAfterDiscount: number;
}