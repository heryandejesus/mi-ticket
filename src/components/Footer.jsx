import React from "react";

const Footer = () => {
  return (
    <footer className="bg-[#1D1E26] border-t border-[#2A2B33] text-gray-300 mt-16">
      <div className="max-w-7xl mx-auto px-6 py-8 flex flex-col sm:flex-row items-center justify-between gap-4">
        
        {/* Logo / Marca */}
        <h1 className="text-xl font-bold">
          <span className="text-white">Mi</span>
          <span className="text-brand">Ticket</span>
        </h1>

        {/* Enlaces */}
        <nav className="flex gap-6 text-sm">
          <a href="#" className="hover:text-brand transition">Términos</a>
          <a href="#" className="hover:text-brand transition">Privacidad</a>
          <a href="#" className="hover:text-brand transition">Contacto</a>
        </nav>

        {/* Derechos */}
        <p className="text-xs text-gray-500 text-center sm:text-right">
          © {new Date().getFullYear()} MiTicket. Todos los derechos reservados.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
