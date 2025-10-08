import React from "react";

export default function Hero() {
  return (
    <section
      id="home"
      className="relative h-screen bg-cover bg-center flex items-center justify-center text-center"
      style={{ backgroundImage: "url('/Backgroung_Hero.jpg')" }} // put image in public/hero.jpg
    >
      {/* Overlay */}
      <div className="absolute inset-0 bg-black bg-opacity-50"></div>

      {/* Content */}
      <div className="relative z-10 text-white px-6 max-w-3xl">
        <h1 className="text-4xl md:text-6xl font-bold leading-tight">
          Elevate Your <span className="text-rose-400">Natural Beauty</span>
        </h1>
        <p className="mt-4 text-lg md:text-xl text-gray-200">
          Professional makeup artistry for your most important moments
        </p>

        <div className="mt-8 flex flex-wrap justify-center gap-4">
          <a
            href="#book-session"
            className="px-6 py-3 bg-rose-600 hover:bg-rose-700 text-white rounded-full font-semibold shadow"
          >
            Book Your Session
          </a>
          <a
            href="#portfolio"
            className="px-6 py-3 border border-white text-white rounded-full font-semibold hover:bg-white hover:text-rose-600 transition"
          >
            View Portfolio
          </a>
        </div>
      </div>

      {/* Scroll Indicator */}
      <div className="absolute bottom-6 w-full flex justify-center">
        <span className="text-white text-2xl animate-bounce">↓</span>
      </div>
    </section>
  );
}
