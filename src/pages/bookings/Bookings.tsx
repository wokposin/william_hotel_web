import { useState, useEffect, useCallback } from "react";
import { useNavigate } from "react-router-dom";
import { Table, TableMenu, TableColumn, MenuOption } from "../../components/Table";
import { DashboardHeader } from "../../components/DashboardHeader";
import { initAllStores } from "../../utils/cache";
import { syncBillHistory } from "../../utils/sync";
import BookingDetailsModal from "../../Modal/bookings/BookingDetailModal";
import FullPageSpinner from "../../components/FullPageSpinner";

import Booking from "../../models/Booking";
import BookedRoom from "../../models/BookedRoom";
import { BookingUi } from "../../types/booking";
// import { sendRequest, } from "../../utils/api";
import Bill from "../../Modal/accounting/BillModal";
import { BillData } from "../../types/bill";
import { attachRoomDataToBookings, } from "../../utils/booking-helper";
import { PAGINATION_PAGE_NUMBER } from "../../constants";
import { formatDateTime } from "../../utils/date";
import { capitalizeFirst, capitalizeWords, padNumber } from "../../utils/string";
import AdvancePaymentModal from "../../Modal/AdvancePaymentModal";
import { sendRequest } from "../../utils/api";
import { useToast } from "../../context/ToastContext";
import { useModal } from "../../context/ConfirmModalContext";
import User from "../../models/User";
import { getUserHotel } from "../../utils/user-helper";

// const columns: TableColumn[] = [
//   { key: "bookingNo", label: "Book No.", },
//   { key: "date", label: "Created At", responsive: "md" },
//   { key: "name", label: "Guest", responsive: "md" },
//   {
//     key: "paymentStatus",
//     label: "Payment Status",
//     getClassName: (value) =>
//       value === "Paid"
//         ? "text-green-600 font-semibold"
//         : "text-red-500 font-semibold",
//     responsive: "md"
//   },
//   { key: "discount", label: "Discount", },
//   { key: "amount", label: "Amount" }
// ];

const columns: TableColumn[] = [
  { key: "bookingNo", label: "Book No." },
  { key: "date", label: "Created At", responsive: "md" },
  { key: "name", label: "Guest", responsive: "md" },
  {
    key: "paymentStatus",
    label: "Payment Status",
    getClassName: (value) => {
      switch (value) {
        case "Paid":
          return "text-green-600 font-semibold";
        case "Partially Paid":
          return "text-amber-600 font-semibold";
        default:
          return "text-red-500 font-semibold";
      }
    },
    responsive: "md"
  },
  { key: "discount", label: "Discount", responsive: "lg" },
  { key: "amount", label: "Total Amount" },
  { key: "amountPaid", label: "Amount Paid", responsive: "md" },
  {
    key: "balance",
    label: "Outstanding",
    getClassName: (value) =>
      Number(String(value).replace(/,/g, "")) > 0
        ? "text-red-600 font-semibold"
        : "text-green-600 font-semibold",
  },
];

const title = "Bookings";
const categories = ["Pending", "Paid"];

const BookingPage = () => {
  const navigate = useNavigate();
  const { openModal, } = useModal();
  const { showToast } = useToast();

  // const { handleApiConflict } = useHandleApiConflict({
  //   onReload: () => syncBooking(),
  // });

  const [search, setSearch] = useState("");
  const [bookings, setBookings] = useState<BookingUi[]>([] as BookingUi[]);
  const [loading, setLoading] = useState(false);
  const [showModal, setShowModal] = useState(false);
  const [showBill, setShowBill] = useState(false);
  const [bookingBill, setBookingBill] = useState<BillData>({
    issuedBy: "",
    bookings: [],
    discount: 0,
    hotel: {
      id: "",
      name: "",
      email: "",
      phone: "",
      address: "",
      preference: { vatRate: 0, serviceCharge: 0 } as any
    },
    guestName: "",
    billNumber: ""
  });

  const [user, setUser] = useState<User>({} as User)

  // const [selectedGuest, setSelectedGuest] = useState<Customer>({} as Customer);
  const [selectedCategory, setSelectedCategory] = useState<string | null>(null);
  const [lastSyncedAt, setLastSyncedAt] = useState<Date | null>(null);

  const [bookingData, setBookingData] = (
    useState<Booking & { totalBeforeDiscount: number }>({} as Booking & { totalBeforeDiscount: number })
  );
  const [bookedRoomsData, setBookedRoomsData] = useState<BookedRoom[]>({} as BookedRoom[]);
  const [showAdvancePayment, setShowAdvancePayment] = useState(false);

  const [selectedPaymentBooking, setSelectedPaymentBooking] = useState<{
    id: string;
    bookingNo: number;
    guestName: string;
    totalAmount: number;
    amountPaid: number;
  } | null>(null);


  const syncBooking = useCallback(
    async (date?: { start: string; end: string }, search?: string) => {
      setLoading(true);

      try {
        const cache = await initAllStores();

        const unsyncBookingData = await cache.getAllBy("bookings", {
          isSynced: false,
        });

        const unsyncBookedRoomsData = await cache.getAllBy("bookedRooms", {
          isSynced: false,
        });

        const { bookings } = await syncBillHistory(
          {
            bookings: unsyncBookingData,
            bookedRooms: unsyncBookedRoomsData,
          },
          date,
          search
        );

        if (!bookings) return;

        const allTodayHistory = await Promise.all(
          bookings.map(async (booking) => {
            const bookedRooms: BookedRoom[] = await cache.getAllBy(
              "bookedRooms",
              { bookingId: booking.id }
            );

            const { totalAmount, totalDiscount } = bookedRooms.reduce(
              (acc, room) => {
                acc.totalAmount += Number(room.amount) || 0;
                acc.totalDiscount += Number(room.discount) || 0;

                return acc;
              },
              { totalAmount: 0, totalDiscount: 0 }
            );

            // Total amount after discount
            const payableAmount = Math.max(
              totalAmount - totalDiscount,
              0
            );

            // Get cumulative amount paid
            // const amountPaid =
            //   Number(booking.amountPaid) ||
            //   bookedRooms.reduce((total, room) => {
            //     if (!room.isPaid) return total;

            //     return (
            //       total +
            //       Math.max(
            //         (Number(room.amount) || 0) -
            //         (Number(room.discount) || 0),
            //         0
            //       )
            //     );
            //   }, 0);

            const isAllPaid = bookedRooms.every((bk) => bk.isPaid);

            const amountPaid = isAllPaid
              ? payableAmount
              : booking.amountPaid !== undefined && booking.amountPaid !== null
                ? Number(booking.amountPaid)
                : bookedRooms.reduce((total, room) => {
                  if (!room.isPaid) return total;
                  
                  return (
                    total +
                    Math.max(
                      (Number(room.amount) || 0) -
                      (Number(room.discount) || 0),
                      0
                    )
                  );
                }, 0);
            // Calculate outstanding balance
            const balance = Math.max(payableAmount - amountPaid, 0);

            // Determine payment status
            const paymentStatus =
              balance <= 0
                ? "Paid"
                : amountPaid > 0
                  ? "Partially Paid"
                  : "Pending";

            const isPaid = paymentStatus === "Paid";

            return {
              createdAt: booking.createdAt,
              id: booking.id,
              name: capitalizeWords(
                booking.customer?.name ?? bookedRooms[0]?.guestName ?? ""
              ),
              bookingNo: padNumber(booking.bookingNo),
              date: formatDateTime(booking.updatedAt),

              paymentStatus,
              isPaid,
              duration: booking.duration,

              discount: totalDiscount.toLocaleString(),
              amount: payableAmount.toLocaleString(),
              amountPaid: amountPaid.toLocaleString(),
              balance: balance.toLocaleString(),
            };
          })
        );

        setBookings(allTodayHistory as any);
        setLastSyncedAt(new Date());
      } catch (err: any) {
        console.log(err);
      } finally {
        setLoading(false);
      }
    },
    []
  );

  const fetchUser = async () => {
    try {
      const data = await getUserHotel();

      if (!data) return;

      const { user } = data;
      setUser(user);
    } catch (error) {
      console.error("Failed to fetch user:", error);
    }
  };
  useEffect(() => {
    syncBooking();
    fetchUser();
  }, []);

  // const [showGuestModal, setShowGuestModal] = useState(false);
  // const [access, setAccess] = useState({ forceDeleteBooking: false, updateBooking: false });


  const openAdvancePayment = async (bookingId: string) => {
    try {
      setLoading(true);

      const cache = await initAllStores();

      const booking: Booking | null = await cache.getBy("bookings", {
        id: bookingId,
      });

      if (!booking) return;

      const bookedRooms: BookedRoom[] = await cache.getAllBy(
        "bookedRooms",
        { bookingId }
      );

      const totalAmount = bookedRooms.reduce(
        (total, room) => total + (room.amount || 0) - (room.discount || 0),
        0
      );

      // Prefer the actual cumulative payment amount returned by the backend.
      // Fallback supports the existing all-or-nothing payment structure.
      const amountPaid =
        booking.amountPaid ??
        bookedRooms.reduce(
          (total, room) =>
            total +
            (room.isPaid
              ? Math.max((room.amount || 0) - (room.discount || 0), 0)
              : 0),
          0
        );

      setSelectedPaymentBooking({
        id: booking.id,
        bookingNo: booking.bookingNo,
        guestName: booking.customer?.name || bookedRooms[0]?.guestName || "Guest",
        totalAmount,
        amountPaid,
      });

      setShowAdvancePayment(true);
    } catch (error) {
      console.error("Failed to load booking payment details:", error);
    } finally {
      setLoading(false);
    }
  };

  const handleAdvancePayment = async (payment: {
    amount: number;
    bookingId: string;
  }) => {
    if (!payment.bookingId) {
      showToast("Invalid booking selected.", { type: "error" });
      return;
    }

    if (!payment.amount || payment.amount <= 0) {
      showToast("Please enter a valid payment amount.", {
        type: "error",
      });
      return;
    }

    const data = {
      amountPaid: payment.amount,
    };

    console.log(data)
    setShowAdvancePayment(false);

    return openModal(
      "Record Advance Payment",
      `Are you sure you want to record an advance payment of ₦${payment.amount.toLocaleString(
        "en-NG",
        {
          minimumFractionDigits: 2,
          maximumFractionDigits: 2,
        }
      )} for this booking?`,
      async () => {
        setLoading(true);

        try {
          await sendRequest("PUT", `/bookings/${payment.bookingId}/update-booking`, data);

          showToast("Advance payment recorded successfully.", {
            type: "success",
          });

          setShowAdvancePayment(false);
          setSelectedPaymentBooking(null);

          // Refresh booking records to update payment status and balance.
          await syncBooking();
        } catch (err: any) {
          console.error("Advance payment error:", err.response || err);

          showToast(
            err?.response?.data?.message ||
            err?.message ||
            "Failed to record advance payment. Please check your network connection and try again.",
            { type: "error" }
          );
        } finally {
          setLoading(false);
          // setSubmitting(false);
        }
      },
      true,
      "Yes, Proceed",
      "Cancel"
    );
  };

  const showBookingModal = async (bookingId: string) => {
    const cache = await initAllStores();
    try {
      setLoading(true);
      const booking: Booking | null = await cache.getBy("bookings", { id: bookingId });
      if (!booking) return;

      let bookedRooms: BookedRoom[] = await cache.getAllBy("bookedRooms", { bookingId }, "createdAt");

      bookedRooms = await attachRoomDataToBookings(bookedRooms);

      const { totalAmount, totalDiscount } = bookedRooms?.reduce(
        (acc, room: { amount?: number; discount?: number }) => {
          acc.totalAmount += room.amount || 0;
          acc.totalDiscount += room.discount || 0;
          return acc;
        },
        { totalAmount: 0, totalDiscount: 0 }
      ) || { totalAmount: 0, totalDiscount: 0 };

      if (!bookedRooms) return;

      const mapBooking = {
        ...booking,
        discount: totalDiscount,
        totalBeforeDiscount: totalAmount,
      };

      setBookingData(mapBooking);
      setBookedRoomsData(bookedRooms.reverse());
      setShowModal(true);

    } catch (err: any) {
      console.log(err);
    } finally {
      setLoading(false);
    }
  };

  // const cancelBooking = async (bookingId: string) => {
  //   setLoading(true);
  //   try {
  //     const cache = await initAllStores();

  //     await sendRequest("DELETE", `/bookings/${bookingId}/delete-all`);
  //     setBookings((prevBookings) =>
  //       prevBookings
  //         .filter((b: BookingUi) => b.id !== bookingId)
  //     )

  //     const bookings = await cache.getAllBy("bookedRooms", { bookingId });
  //     const allBookedRoomsId = bookings.map(b => b.roomId);
  //     Promise.all([
  //       cache.deleteOne("bookings", bookingId),
  //       cache.updateManyBy("rooms", allBookedRoomsId, { isOccupied: false }),
  //     ]);

  //     showToast(
  //       "The booking and all related room records have been successfully deleted.",
  //       { type: "success" }
  //     );

  //   } catch (error: any) {
  //     if (error.status === 404) {
  //       openModal(
  //         "Booking Not Found ❗",
  //         "We couldn’t find this booking. It may have already been deleted.",
  //         closeModal,
  //         false,
  //         "Close",
  //       );
  //     } else if (error.status === 409) {
  //       showToast("An error occurred while deleting booking. Please try again later.", { type: "error" });
  //       setTimeout(() => {
  //         syncBooking();
  //       }, DELAY_BEFORE_RELOAD);
  //     } else {
  //       openModal(
  //         "Cancellation Failed ❌",
  //         "An unexpected error occurred while cancelling the booking. Please try again later.",
  //         closeModal,
  //         false,
  //         "Close",
  //       );
  //     }

  //   } finally {
  //     setLoading(false);
  //   }
  // };


  const bookingsByDate = async (start: string, end: string) => {
    syncBooking({ start, end });
  }


  const searchBookings = () => {
    syncBooking(undefined, search)
  }


  const filteredData = bookings.filter((b: BookingUi) => {
    const matchesSearch = (
      b.name.toLowerCase().includes(search.toLowerCase()) ||
      b.bookingNo.includes(search)
    );
    if (selectedCategory) {
      const matchesCategory =
        (selectedCategory === "Pending" && b.paymentStatus === "Pending") ||
        (selectedCategory === "Paid" && b.paymentStatus === "Paid");
      return matchesSearch && matchesCategory;
    }
    return matchesSearch;
  });

  return (
    <div className="p-4">
      <DashboardHeader
        title={title}
        categories={categories}
        search={search}
        onClickSearch={searchBookings}
        filterByDate={true}
        onCategorySelect={setSelectedCategory}
        onDateFilterApply={(start, end) => bookingsByDate(start, end)}
        setSearch={setSearch}
        onSync={() => {
          setSearch("");
          syncBooking();
        }}
        lastSyncedAt={lastSyncedAt}
      />

      {/* Bill Modal */}
      {showBill && (
        <Bill
          billNumber={bookingBill.billNumber}
          hotel={bookingBill.hotel}
          discount={bookingBill.discount}
          guestName={bookingBill.guestName}
          issuedBy={bookingBill.issuedBy}
          bookings={bookingBill.bookings}
          orders={bookingBill.orders}
          onClose={() => setShowBill(false)}
        />
      )}

      <FullPageSpinner show={loading} />

      {showModal && (<BookingDetailsModal
        show={showModal}
        onClose={() => setShowModal(false)}
        booking={bookingData}
        bookedRooms={bookedRoomsData}
        setBookings={setBookings}
        syncBooking={syncBooking}
      // onAddRoom={() => }

      />)}

      {/* {showGuestModal && (
        <GuestInfoModal
          guest={selectedGuest}
          onClose={() => setShowGuestModal(false)}
          onSave={(data: Customer) => updateGuestData(data)}
        />
      )} */}

      {selectedPaymentBooking && (
        <AdvancePaymentModal
          show={showAdvancePayment}
          bookingId={selectedPaymentBooking.id}
          bookingNo={selectedPaymentBooking.bookingNo}
          guestName={selectedPaymentBooking.guestName}
          totalAmount={selectedPaymentBooking.totalAmount}
          amountPaid={selectedPaymentBooking.amountPaid}
          onClose={() => {
            setShowAdvancePayment(false);
            setSelectedPaymentBooking(null);
          }}
          onSubmit={handleAdvancePayment}
        />
      )}

      {filteredData.length >= 0 && (
        <Table
          columns={columns}
          data={filteredData}
          rowsPerPage={PAGINATION_PAGE_NUMBER}
          tableMenu={(row: BookingUi, closeMenu) => (
            <TableMenu
              row={row}
              options={[
                {
                  label: "Rebook",
                  onClick: (b: BookingUi) => { navigate(`/rooms/book?bookingId=${b.id}`) },
                },
                row.paymentStatus !== "Paid" &&
                  (Number(String(row.amountPaid).replace(/,/g, "")) === 0 ||
                    user?.role === "admin" || user?.role === "superAdmin")
                  ? {
                    label: "Advance Payment",
                    onClick: (b: BookingUi) => {
                      openAdvancePayment(b.id);
                    },
                  }
                  : null,
                // {
                //   label: "Guest Detail",
                //   onClick: (b: BookingUi) => guestDetail(b.id),
                // },
                // {
                //   label: "Guest Bill",
                //   onClick: (b: BookingUi) => guestBill(b.id),
                // },
                {
                  label: "Booked Rooms",
                  onClick: async (b: BookingUi) => {
                    await showBookingModal(b.id);
                    setShowModal(true);
                  },
                },
                // {
                //   label: "Delete",
                //   color: "text-red-500",
                //   onClick: (b: BookingUi) => {
                //     if (b.paymentStatus === "Paid" || b.isPaid) {
                //       if (!checkAccess("forceDeleteBooking", access, openModal, closeModal)) return;
                //     }

                // TODO: Also check if any of rooms booked isUse = false,
                //  then user need to delete individulally

                //     return openModal(
                //       "Delete Booking ⚠️",
                //       "This will cancel all rooms under this booking and cannot be undone. "
                //       + "Are you sure you want to continue?",
                //       () => cancelBooking(b.id),
                //       true, "Yes, Delete", "Cancel", "red"
                //     );
                //   },
                // },

              ].filter(Boolean) as MenuOption[]}
              closeMenu={closeMenu}
            />
          )}
        />
      )}
    </div>
  );
};
export default BookingPage;