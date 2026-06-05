import { useState } from "react";
import BookingForm from "./components/BookingForm";
import HotelCard from "./components/HotelCard";

export default function App() {
  const [checkIn, setCheckIn] = useState(new Date());
const [checkOut, setCheckOut] = useState(new Date(new Date().setDate(new Date().getDate() + 4)));
  const [adults, setAdults] = useState(1);
  const [children, setChildren] = useState(1);

  return (
    <div className="min-h-screen flex items-center justify-center p-8" style={{ backgroundColor: "#F0EBE3" }}>
      <div className="bg-white rounded-3xl shadow-xl overflow-visible flex w-full max-w-4xl">
        <BookingForm
          checkIn={checkIn}
          setCheckIn={setCheckIn}
          checkOut={checkOut}
          setCheckOut={setCheckOut}
          adults={adults}
          setAdults={setAdults}
          children={children}
          setChildren={setChildren}
        />
        <HotelCard />
      </div>
    </div>
  );
}