import React, { useState } from "react";

const Navbar = () => {
  const [open, setOpen] = useState(false);

  return (
    <nav className="bg-[#1D1E26] fixed w-full top-0 z-50 shadow-md">
      <div className="max-w-7xl mx-auto px-6 py-4 flex justify-between items-center">
        {/* Logo */}
        <a href="/" className="inline-flex items-center gap-2">
          <h1 className="text-2xl font-bold">
            <span className="text-white">Mi</span>
            <span className="text-brand">Ticket</span>
          </h1>
        </a>

        {/* Botón hamburguesa (mobile) */}
        <button
          className="sm:hidden text-white"
          aria-label="Abrir menú"
          onClick={() => setOpen((v) => !v)}
        >
          {/* Ícono simple */}
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white mb-1.5" />
          <div className="w-6 h-0.5 bg-white" />
        </button>

        {/* Enlaces desktop */}
        <ul className="hidden sm:flex gap-6 text-white/90">
          <li><a href="#" className="hover:text-brand transition">Eventos</a></li>
          <li><a href="#" className="hover:text-brand transition">Mis Tickets</a></li>
          <li><a href="#" className="hover:text-brand transition">Ayuda</a></li>
        </ul>

        {/* CTA desktop */}
        <a
          href="#"
          className="hidden sm:inline-flex bg-brand text-black font-semibold px-4 py-2 rounded-lg hover:bg-brand-600 transition"
        >
          Crear cuenta
        </a>
      </div>

      {/* Menú mobile desplegable */}
      {open && (
        <div className="sm:hidden border-t border-[#2A2B33] bg-[#1D1E26]">
          <ul className="px-6 py-3 space-y-3 text-white/90">
            <li><a href="#" className="block hover:text-brand" onClick={() => setOpen(false)}>Eventos</a></li>
            <li><a href="#" className="block hover:text-brand" onClick={() => setOpen(false)}>Mis Tickets</a></li>
            <li><a href="#" className="block hover:text-brand" onClick={() => setOpen(false)}>Ayuda</a></li>
            <li>
              <a
                href="#"
                className="block text-center bg-brand text-black font-semibold px-4 py-2 rounded-lg hover:bg-brand-600 transition"
                onClick={() => setOpen(false)}
              >
                Crear cuenta
              </a>
            </li>
          </ul>
        </div>
      )}
    </nav>
  );
};

export default Navbar;
