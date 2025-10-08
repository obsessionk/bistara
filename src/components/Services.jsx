import React from "react";

const services = [
  {
    title: "Bridal Makeup",
    price: "$350",
    description: "Your perfect wedding day look with long lasting, photo ready makeup that captures your unique beauty.",
    features: ["Trial session included", "Touch-up kit", "6+ hours coverage", "False lashes"],
    image: "https://i.ibb.co/2yK1ZsY/bridal.jpg",
  },
  {
    title: "Special Events",
    price: "$180",
    description: "Glamorous makeup for galas, parties, photoshoots, and any occasion where you want to look stunning.",
    features: ["Custom look design", "Premium products", "3+ hours coverage", "Touch-up included"],
    image: "https://i.ibb.co/RDVm9t1/events.jpg",
  },
  {
    title: "Editorial Shoots",
    price: "$250",
    description: "Creative and artistic makeup for fashion shoots, magazines, and commercial photography projects.",
    features: ["Creative concepts", "Multiple looks", "Professional products", "Collaboration with photographers"],
    image: "https://i.ibb.co/5B5Xj1y/editorial.jpg",
  },
  {
    title: "Makeup Lessons",
    price: "$120",
    description: "Learn professional techniques and discover the best products for your unique features and lifestyle.",
    features: ["Personalized tutorial", "Product recommendations", "Technique practice", "Take home guide"],
    image: "https://i.ibb.co/pzYwrhw/lessons.jpg",
  },
];

export default function Services() {
  return (
    <section id="services" className="py-16 bg-rose-50">
      <div className="container mx-auto px-6">
        {/* Section Heading */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Our <span className="text-rose-600">Services</span>
          </h2>
          <p className="mt-2 text-gray-600">
            Professional makeup artistry tailored to enhance your natural beauty for every occasion
          </p>
        </div>

        {/* Services Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {services.map((service, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg transition"
            >
              {/* Image */}
              <img
                src={service.image}
                alt={service.title}
                className="w-full h-56 object-cover"
              />

              {/* Content */}
              <div className="p-6">
                <div className="flex justify-between items-center mb-2">
                  <h3 className="text-lg font-semibold text-gray-800">
                    {service.title}
                  </h3>
                  <span className="text-rose-600 font-semibold text-sm">
                    Starting from {service.price}
                  </span>
                </div>

                <p className="text-gray-600 text-sm mb-4">{service.description}</p>

                {/* Features */}
                <ul className="space-y-1 mb-4 text-sm">
                  {service.features.map((feature, i) => (
                    <li key={i} className="flex items-center text-gray-700">
                      <span className="text-rose-500 mr-2">✔</span> {feature}
                    </li>
                  ))}
                </ul>

                {/* CTA Button */}
                <a
                  href="#contact"
                  className="block w-full text-center bg-rose-600 text-white py-2 rounded-full text-sm font-medium hover:bg-rose-700 transition"
                >
                  Book This Service
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
