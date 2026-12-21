
import { useMemo, useState } from "react";
import { FaTimes } from "react-icons/fa";
import { padNumber } from "../utils/string";

interface AdvancePaymentModalProps {
    show: boolean;
    bookingNo: string | number;
    bookingId: string;
    guestName: string;
    totalAmount: number;
    amountPaid: number;
    onClose: () => void;
    onSubmit: (payment: {
        amount: number;
        bookingId: string;
        // paymentMethod: string;
        // reference?: string;
    }) => void;
}

const formatCurrency = (amount: number) =>
    `₦${amount.toLocaleString("en-NG", {
        minimumFractionDigits: 2,
        maximumFractionDigits: 2,
    })}`;

const AdvancePaymentModal = ({
    show,
    bookingId,
    bookingNo,
    guestName,
    totalAmount,
    amountPaid,
    onClose,
    onSubmit,
}: AdvancePaymentModalProps) => {
    const [amount, setAmount] = useState("");
    const [paymentMethod, setPaymentMethod] = useState("CASH");
    const [reference, setReference] = useState("");

    const balance = useMemo(
        () => Math.max(totalAmount - amountPaid, 0),
        [totalAmount, amountPaid]
    );

    const paymentAmount = Number(amount);

    const isValid =
        Number.isFinite(paymentAmount) &&
        paymentAmount > 0 &&
        paymentAmount <= balance;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();

        if (!isValid) return;

        onSubmit({
            amount: paymentAmount,
            bookingId,
            // paymentMethod,
            // reference: reference.trim() || undefined,
        });

        setAmount("");
        setPaymentMethod("CASH");
        setReference("");
    };

    if (!show) return null;

    return (
        <div className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/50 p-4">
            <div className="my-auto flex max-h-[90dvh] w-full max-w-lg flex-col overflow-hidden rounded-2xl bg-white shadow-2xl">

                <div className="flex items-center justify-between border-b px-6 py-5">
                    <div>
                        <h2 className="text-lg font-bold text-slate-800">
                            Record Advance Payment
                        </h2>
                        <p className="mt-1 text-sm text-slate-500">
                            Record a payment received from this guest.
                        </p>
                    </div>

                    <button
                        type="button"
                        onClick={onClose}
                        className="rounded-lg px-3 py-2 text-xl text-slate-500 hover:bg-slate-100"
                    >
                       {FaTimes({})}
                    </button>
                </div>

             <form
  onSubmit={handleSubmit}
  className="min-h-0 space-y-5 overflow-y-auto p-6"
>

                    <div className="rounded-xl bg-slate-50 p-4">
                        <div className="mb-3">
                            <p className="text-xs font-medium uppercase text-slate-400">
                                Booking Information
                            </p>
                            <p className="mt-1 font-semibold text-slate-800">
                                Booking #{padNumber(Number(bookingNo))}
                            </p>
                            <p className="text-sm text-slate-500">{guestName}</p>
                        </div>

                        <div className="space-y-3 border-t border-slate-200 pt-3">
                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Total Booking Amount</span>
                                <span className="font-semibold text-slate-800">
                                    {formatCurrency(totalAmount)}
                                </span>
                            </div>

                            <div className="flex justify-between text-sm">
                                <span className="text-slate-500">Amount Already Paid</span>
                                <span className="font-semibold text-green-600">
                                    {formatCurrency(amountPaid)}
                                </span>
                            </div>

                            <div className="flex justify-between border-t border-slate-200 pt-3">
                                <span className="font-semibold text-slate-700">
                                    Outstanding Balance
                                </span>
                                <span className="text-lg font-bold text-red-600">
                                    {formatCurrency(balance)}
                                </span>
                            </div>
                        </div>
                    </div>

                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Advance Amount *
                        </label>
                        <input
                            type="number"
                            min="0.01"
                            max={balance}
                            step="0.01"
                            required
                            value={amount}
                            onChange={(e) => setAmount(e.target.value)}
                            placeholder="Enter amount"
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-lg font-semibold outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                        />

                        {paymentAmount > balance && (
                            <p className="mt-1 text-xs text-red-500">
                                Payment cannot exceed the outstanding balance.
                            </p>
                        )}
                    </div>

                    {/* <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Payment Method *
                        </label>
                        <select
                            value={paymentMethod}
                            onChange={(e) => setPaymentMethod(e.target.value)}
                            className="w-full rounded-xl border border-slate-300 bg-white px-4 py-3 outline-none focus:border-blue-500"
                        >
                            <option value="CASH">Cash</option>
                            <option value="TRANSFER">Bank Transfer</option>
                            <option value="POS">POS</option>
                            <option value="CARD">Card</option>
                        </select>
                    </div> */}
{/* 
                    <div>
                        <label className="mb-2 block text-sm font-medium text-slate-700">
                            Payment Reference
                            <span className="font-normal text-slate-400"> (Optional)</span>
                        </label>
                        <input
                            type="text"
                            value={reference}
                            onChange={(e) => setReference(e.target.value)}
                            placeholder="Transaction reference or receipt number"
                            className="w-full rounded-xl border border-slate-300 px-4 py-3 outline-none focus:border-blue-500"
                        />
                    </div> */}

                    <div className="flex gap-3 border-t pt-5">
                        <button
                            type="button"
                            onClick={onClose}
                            className="flex-1 rounded-xl border border-slate-300 px-4 py-3 font-medium text-slate-600 hover:bg-slate-50"
                        >
                            Cancel
                        </button>

                        <button
                            type="submit"
                            disabled={!isValid || balance <= 0}
                            className="flex-1 rounded-xl bg-blue-600 px-4 py-3 font-semibold text-white hover:bg-blue-700 disabled:cursor-not-allowed disabled:opacity-50"
                        >
                            Record Payment
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default AdvancePaymentModal;

