import User from "./User";

export default interface BookedRoom {
  headline?: string;
  id: string;
  createdAt: string;
  updatedAt?: string;
  guestName: string;
  bookingId: string;
  checkedInById?: string;
  discount: number;
  bookingType: string;
  duration: number;
  amount: number;
  isUse: boolean;
  checkInDate: string;
  checkOutDate: string;
  guestNumber?: string;
  paymentMethod: PaymentType;
  paymentStatus?: PaymentStatus;
  terminal?: string,
  roomId: string;
  isPaid: boolean;
  isPaidByGuest?: boolean;
  roomNumber?: string;
  checkedInBy?: User;
  checkoutBy?: User;

  clearedById?: string;
  clearedBy?: User;
}