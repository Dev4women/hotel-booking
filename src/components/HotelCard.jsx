export default function HotelCard() {
  const photos = [
    "https://images.unsplash.com/photo-1571896349842-33c89424de2d?w=300&q=80",
    "https://images.unsplash.com/photo-1520250497591-112f2f40a3f4?w=300&q=80",
    "https://images.unsplash.com/photo-1551882547-ff40c63fe5fa?w=300&q=80",
  ];

  return (
    <div className="w-1/2 flex flex-col">
      {/* Image principale */}
      <div className="relative flex-1">
        <img
          src="https://images.unsplash.com/photo-1566073771259-6a8506099945?w=800&q=80"
          alt="Hotel"
          className="w-full h-64 object-cover"
        />
        <div className="absolute bottom-0 left-0 right-0 p-4" style={{ background: "linear-gradient(transparent, rgba(0,0,0,0.6))" }}>
          <h2 className="text-white font-bold text-xl">Golden Apartments</h2>
          <div className="flex items-center gap-1 mt-1">
            <span className="text-white text-sm">📍</span>
            <span className="text-white text-sm">Punta Cana, Dominican Republic</span>
          </div>
        </div>
      </div>

      {/* 3 petites photos */}
      <div className="flex">
        {photos.map((photo, index) => (
          <img
            key={index}
            src={photo}
            alt={`Hotel photo ${index + 1}`}
            className="w-1/3 h-28 object-cover"
          />
        ))}
      </div>
    </div>
  );
}