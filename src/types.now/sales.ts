export interface OrderSummary {
  totals: Record<string, number>;
  quantities: Record<string, number>;
  orderDiscount: number;
  orderUnpaidDiscount: number;
  orderCash: number;
  orderPos: number;
  orderTransfer: number;
  orderPending: number;
  items: Record<string, Record<string, { quantity: number; amount: number }>>;
}

export interface BookingSummary {
  bookPos: number;
  bookCash: number;
  bookDiscount: number;
  bookUnpaidDiscount: number;
  bookPending: number;
  bookTransfer: number;
  bookOnline: number;
  guestCount: number;
  // bookPaidDiscount: number;
}

export interface SaleItem {
  id: string;
  createdAt?: string;
  name: string;
  unitPrice: number;
  category: string;
  stockIn?: number;
  stockOut?: number;
  spoilage?: number;
  closing:number;
  remaining?: number;
  opening?: number;
  paymentStatus: PaymentStatus;
  quantitySold: number;
  amount: number;
}

export interface RecentTransaction {
  id?: string | number;
  customerName: string;
  roomNo: string;
  discount: number | string;
  amount: number | string;
  paymentStatus: "Paid" | "Unpaid" | string;
}
