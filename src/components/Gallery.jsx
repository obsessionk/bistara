import React, { useState } from "react";

const categories = ["All Work", "Bridal", "Editorial", "Events", "Beauty"];

const portfolioItems = [
  { category: "Bridal", image: "https://i.ibb.co/2yK1ZsY/bridal.jpg" },
  { category: "Editorial", image: "https://i.ibb.co/RDVm9t1/events.jpg" },
  { category: "Events", image: "https://i.ibb.co/5B5Xj1y/editorial.jpg" },
  { category: "Beauty", image: "https://i.ibb.co/pzYwrhw/lessons.jpg" },
  { category: "Bridal", image: "https://i.ibb.co/2yK1ZsY/bridal.jpg" },
  { category: "Editorial", image: "https://i.ibb.co/RDVm9t1/events.jpg" },
  { category: "Events", image: "https://i.ibb.co/5B5Xj1y/editorial.jpg" },
  { category: "Beauty", image: "https://i.ibb.co/pzYwrhw/lessons.jpg" },
];

export default function Portfolio() {
  const [activeCategory, setActiveCategory] = useState("All Work");

  // Filtered items
  const filteredItems =
    activeCategory === "All Work"
      ? portfolioItems
      : portfolioItems.filter((item) => item.category === activeCategory);

  return (
    <section id="portfolio" className="py-16 bg-white">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-8">
          <h2 className="text-3xl font-bold">
            Our <span className="text-rose-600">Portfolio</span>
          </h2>
          <p className="mt-2 text-gray-600">
            Discover our artistry through a collection of stunning transformations
          </p>
        </div>

        {/* Category Filter */}
        <div className="flex justify-center flex-wrap gap-3 mb-10">
          {categories.map((cat) => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-full text-sm font-medium transition ${
                activeCategory === cat
                  ? "bg-rose-600 text-white shadow"
                  : "bg-gray-100 hover:bg-gray-200 text-gray-700"
              }`}
            >
              {cat}
            </button>
          ))}
        </div>

        {/* Portfolio Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
          {filteredItems.map((item, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-xl shadow-md hover:shadow-lg transition"
            >
              <img
                src={item.image}
                alt={item.category}
                className="w-full h-64 object-cover transform hover:scale-105 transition duration-300"
              />
            </div>
          ))}
        </div>

        {/* CTA Button */}
        <div className="text-center mt-10">
          <a
            href="#contact"
            className="inline-block px-6 py-3 rounded-full bg-rose-600 text-white font-semibold shadow hover:bg-rose-700 transition"
          >
            View Full Portfolio
          </a>
        </div>
      </div>
    </section>
  );
}
