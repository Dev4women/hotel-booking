export default function Dropdown({ label, value, setValue, options, isOpen, onToggle }) {
  return (
    <div className="flex flex-col gap-2 flex-1">
      <label className="font-semibold text-sm" style={{ color: "#1A1A1A" }}>{label}</label>
      <div className="relative">
        <button
          onClick={onToggle}
          className="w-full flex items-center justify-between px-4 py-3 rounded-xl border bg-white text-left"
          style={{ borderColor: "#E5E7EB" }}
        >
          <span style={{ color: "#1A1A1A" }}>{value}</span>
          <span style={{ color: "#6B7280" }}>{isOpen ? "▲" : "▼"}</span>
        </button>
        {isOpen && (
          <div className="absolute top-full left-0 right-0 bg-white rounded-xl shadow-lg z-10 mt-1 border" style={{ borderColor: "#E5E7EB" }}>
            {options.map((option) => (
              <button
                key={option}
                onClick={() => { setValue(option); onToggle(); }}
                className="w-full text-left px-4 py-2 hover:bg-gray-50 first:rounded-t-xl last:rounded-b-xl"
                style={{ color: option === value ? "#E07B39" : "#1A1A1A", fontWeight: option === value ? "600" : "400" }}
              >
                {option}
              </button>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}