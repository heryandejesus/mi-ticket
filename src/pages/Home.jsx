import React from "react";
import { events } from "../data/events";
import EventCard from "../components/EventCard";

const Home = () => {
  return (
    <div className="min-h-screen bg-gray-50 px-6 py-28">
      <h1 className="text-3xl font-bold mb-6 text-center text-black">
        Eventos disponibles
      </h1>
      <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
        {events.map(event => (
          <EventCard key={event.id} event={event} />
        ))}
      </div>
    </div>
  );
};

export default Home;
