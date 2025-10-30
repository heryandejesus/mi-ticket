import React from "react";

const EventCard = ({ event }) => {
  const img =
    event.image_url ||
    event.image ||
    "https://via.placeholder.com/640x360?text=Evento";

  return (
    <div className="bg-[#1D1E26] border border-[#2A2B33] rounded-xl overflow-hidden shadow-lg hover:scale-[1.02] transition-transform">
      {/* Imagen */}
      <img
        src={img}
        alt={event.title}
        className="h-48 w-full object-cover opacity-90 hover:opacity-100 transition"
      />

      {/* Contenido */}
      <div className="p-4 text-left">
        <h3 className="text-lg font-semibold text-white line-clamp-2">
          {event.title}
        </h3>

        <p className="text-sm text-gray-400 mt-1">{event.location}</p>
        <p className="text-sm text-gray-400">{event.date}</p>

        {/* Precio y botón */}
        <div className="mt-4 flex justify-between items-center">
          <p className="text-brand font-bold text-lg">
            ${Number(event.price).toLocaleString("es-AR")}
          </p>

          <button className="bg-brand text-black font-semibold py-2 px-4 rounded-lg hover:bg-brand-600 active:scale-95 transition">
            Comprar Ticket
          </button>
        </div>
      </div>
    </div>
  );
};

export default EventCard;
