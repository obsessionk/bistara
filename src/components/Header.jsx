import React from "react";

export default function Header() {
  return (
    <header className="fixed top-0 left-0 w-full z-50 bg-white/90 backdrop-blur-md shadow-sm">
      <nav className="flex items-center justify-between px-8 py-4 max-w-7xl mx-auto">
        {/* Logo */}
        <div className="text-2xl font-bold text-rose-800 tracking-wide">
          Bistara
        </div>

        {/* Navigation Links */}
        <div className="hidden md:flex gap-8 text-gray-800 font-medium">
          <a href="#home" className="hover:text-rose-600 transition">
            Home
          </a>
          <a href="#services" className="hover:text-rose-600 transition">
            Services
          </a>
          <a href="#portfolio" className="hover:text-rose-600 transition">
            Portfolio
          </a>
          <a href="#about" className="hover:text-rose-600 transition">
            About
          </a>
          <a href="#reviews" className="hover:text-rose-600 transition">
            Reviews
          </a>
        </div>

        {/* CTA Button */}
        <a
          href="#book-session"
          className="bg-rose-600 text-white px-5 py-2 rounded-full font-semibold hover:bg-rose-700 shadow transition-all"
        >
          Book Now
        </a>
      </nav>
    </header>
  );
}
