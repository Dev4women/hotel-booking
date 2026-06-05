import { useState } from "react";

const DAYS = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
const MONTHS = ["January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December"];

function getDaysInMonth(year, month) {
  return new Date(year, month + 1, 0).getDate();
}

function getFirstDayOfMonth(year, month) {
  const day = new Date(year, month, 1).getDay();
  return day === 0 ? 6 : day - 1;
}

export default function Calendar({ selectedDate, onSelect, onClose }) {
  const [viewYear, setViewYear] = useState(selectedDate.getFullYear());
  const [viewMonth, setViewMonth] = useState(selectedDate.getMonth());

  const daysInMonth = getDaysInMonth(viewYear, viewMonth);
  const firstDay = getFirstDayOfMonth(viewYear, viewMonth);

  function prevMonth() {
    if (viewMonth === 0) { setViewMonth(11); setViewYear(viewYear - 1); }
    else setViewMonth(viewMonth - 1);
  }

  function nextMonth() {
    if (viewMonth === 11) { setViewMonth(0); setViewYear(viewYear + 1); }
    else setViewMonth(viewMonth + 1);
  }

  function isSelected(day) {
    return selectedDate.getFullYear() === viewYear &&
      selectedDate.getMonth() === viewMonth &&
      selectedDate.getDate() === day;
  }

  const cells = [];
  for (let i = 0; i < firstDay; i++) cells.push(null);
  for (let d = 1; d <= daysInMonth; d++) cells.push(d);

  return (
    <div className="absolute top-full left-0 bg-white rounded-2xl shadow-xl z-20 p-4 mt-2 w-72 border" style={{ borderColor: "#E5E7EB" }}>
      {/* Header */}
      <div className="flex items-center justify-between mb-4">
        <button onClick={prevMonth} className="p-1 hover:opacity-60">◀</button>
        <span className="font-semibold">{MONTHS[viewMonth]} {viewYear}</span>
        <button onClick={nextMonth} className="p-1 hover:opacity-60">▶</button>
      </div>

      {/* Jours de la semaine */}
      <div className="grid grid-cols-7 mb-2">
        {DAYS.map((d) => (
          <div key={d} className="text-center text-xs font-semibold py-1" style={{ color: "#6B7280" }}>{d}</div>
        ))}
      </div>

      {/* Cases du calendrier */}
      <div className="grid grid-cols-7 gap-y-1">
        {cells.map((day, index) => (
          <div key={index} className="flex items-center justify-center">
            {day ? (
              <button
                onClick={() => { onSelect(new Date(viewYear, viewMonth, day)); onClose(); }}
                className="w-8 h-8 rounded-full text-sm flex items-center justify-center transition"
                style={{
                  backgroundColor: isSelected(day) ? "#E07B39" : "transparent",
                  color: isSelected(day) ? "white" : "#1A1A1A",
                  fontWeight: isSelected(day) ? "700" : "400",
                }}
              >
                {day}
              </button>
            ) : null}
          </div>
        ))}
      </div>
    </div>
  );
}