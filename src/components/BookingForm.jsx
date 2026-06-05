import { useState } from "react";
import Calendar from "./Calendar";
import Dropdown from "./Dropdown";

function formatDate(date) {
  return date.toLocaleDateString("en-GB", { day: "numeric", month: "long", year: "numeric" });
}

export default function BookingForm({ checkIn, setCheckIn, checkOut, setCheckOut, adults, setAdults, children, setChildren }) {
  const [showCheckIn, setShowCheckIn] = useState(false);
  const [showCheckOut, setShowCheckOut] = useState(false);
  const [openDropdown, setOpenDropdown] = useState(null);

  return (
    <div className="w-1/2 p-8 flex flex-col justify-between gap-6 overflow-visible">
      <div className="flex flex-col gap-6">
        {/* Check In */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm" style={{ color: "#1A1A1A" }}>Check In</label>
          <div className="relative">
            <button
              onClick={() => { setShowCheckIn(!showCheckIn); setShowCheckOut(false); setOpenDropdown(null); }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl border bg-white text-left"
              style={{ borderColor: "#E5E7EB" }}
            >
              <span style={{ color: "#1A1A1A" }}>{formatDate(checkIn)}</span>
              <span>📅</span>
            </button>
            {showCheckIn && (
              <Calendar
                selectedDate={checkIn}
                onSelect={setCheckIn}
                onClose={() => setShowCheckIn(false)}
              />
            )}
          </div>
        </div>

        {/* Check Out */}
        <div className="flex flex-col gap-2">
          <label className="font-semibold text-sm" style={{ color: "#1A1A1A" }}>Check Out</label>
          <div className="relative">
            <button
              onClick={() => { setShowCheckOut(!showCheckOut); setShowCheckIn(false); setOpenDropdown(null); }}
              className="w-full flex items-center justify-between px-4 py-3 rounded-xl border bg-white text-left"
              style={{ borderColor: "#E5E7EB" }}
            >
              <span style={{ color: "#1A1A1A" }}>{formatDate(checkOut)}</span>
              <span>📅</span>
            </button>
            {showCheckOut && (
              <Calendar
                selectedDate={checkOut}
                onSelect={setCheckOut}
                onClose={() => setShowCheckOut(false)}
              />
            )}
          </div>
        </div>

        {/* Adults + Children */}
        <div className="flex gap-4">
          <Dropdown
            label="Adults"
            value={adults}
            setValue={setAdults}
            options={[1, 2, 3, 4]}
            isOpen={openDropdown === "adults"}
            onToggle={() => setOpenDropdown(openDropdown === "adults" ? null : "adults")}
          />
          <Dropdown
            label="Children"
            value={children}
            setValue={setChildren}
            options={[0, 1, 2, 3, 4]}
            isOpen={openDropdown === "children"}
            onToggle={() => setOpenDropdown(openDropdown === "children" ? null : "children")}
          />
        </div>
      </div>

      {/* Bouton */}
      <button
        className="w-full py-4 rounded-full text-white font-bold text-lg transition hover:opacity-75"
        style={{ backgroundColor: "#E07B39" }}
      >
        Book a room
      </button>
    </div>
  );
}