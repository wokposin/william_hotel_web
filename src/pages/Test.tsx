import React, { useMemo, useState } from "react";

type Room = {
  number: string;
  price: number;
  checkedIn?: boolean;
};

type Booking = {
  bookingNumber: string;
  rooms: Room[];
};

type Guest = {
  name: string;
  email: string;
  phone: string;
};

type Data = {
  billId: string;
  guest: Guest;
  checkIn: string;
  checkOut: string;
  nights: number;
  bookings: Booking[];
};

const mockData: Data = {
  billId: "WCHS-234-442-2026",
  guest: {
    name: "Williams Court Guest",
    email: "guest@example.com",
    phone: "08123456789",
  },
  checkIn: "2026-04-20",
  checkOut: "2026-04-23",
  nights: 3,
  bookings: [
    {
      bookingNumber: "234",
      rooms: [
        { number: "101", price: 20000 },
        { number: "102", price: 20000 },
      ],
    },
    {
      bookingNumber: "442",
      rooms: [{ number: "301", price: 30000 }],
    },
  ],
};

export default function CheckInPage() {
  return <></>
}