export interface BookingUi {
    id: string;
    name: string;
    bookingNo: string;
    bookingType: string;
    paymentStatus: PaymentStatus;
    isPaid: boolean;
    duration: number;
    discount: string;
    amount: string,
    amountPaid: number;
}