import React from "react";
import { CheckCircle, Star } from "lucide-react";

export default function About() {
  return (
    <section id="about" className="py-20 bg-rose-50">
      <div className="container mx-auto px-6 lg:px-16 grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        
        {/* Left Content */}
        <div>
          <h2 className="text-3xl font-bold mb-4">
            Meet <span className="text-rose-600">Sarah</span>
          </h2>
          <p className="text-gray-700 mb-4">
            With over 8 years of experience in the beauty industry, I am
            passionate about enhancing natural beauty and creating stunning looks
            that make every client feel confident and radiant.
          </p>
          <p className="text-gray-700 mb-6">
            My journey began with a deep love for artistry and color theory.
            I’ve had the privilege of working with brides on their special day,
            collaborating with photographers on editorial shoots, and helping
            clients look their absolute best for life’s most important moments.
          </p>

          {/* Certifications */}
          <h3 className="font-semibold mb-3">Certifications & Training</h3>
          <ul className="space-y-2 mb-6">
            {[
              "Certified Professional Makeup Artist",
              "Advanced Bridal Makeup Specialist",
              "Editorial & Fashion Makeup Certificate",
              "Airbrush Makeup Certification",
              "Color Theory & Skin Analysis Expert",
            ].map((cert, i) => (
              <li key={i} className="flex items-center text-gray-700">
                <CheckCircle className="text-rose-600 w-5 h-5 mr-2" />
                {cert}
              </li>
            ))}
          </ul>

          {/* Stats */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-6 text-center">
            <div>
              <p className="text-2xl font-bold text-rose-600">500+</p>
              <p className="text-gray-600 text-sm">Happy Clients</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-rose-600">8+</p>
              <p className="text-gray-600 text-sm">Years Experience</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-rose-600">200+</p>
              <p className="text-gray-600 text-sm">Weddings</p>
            </div>
            <div>
              <p className="text-2xl font-bold text-rose-600">50+</p>
              <p className="text-gray-600 text-sm">Editorial Shoots</p>
            </div>
          </div>
        </div>

        {/* Right Image Section */}
        <div className="relative">
          <img
            src="https://i.ibb.co/pzYwrhw/lessons.jpg"
            alt="Makeup Artist"
            className="rounded-3xl shadow-xl w-full object-cover"
          />
          <div className="absolute bottom-4 right-4 bg-white px-4 py-3 rounded-xl shadow-lg flex items-center">
            <Star className="text-rose-600 w-5 h-5 mr-2" />
            <div>
              <p className="font-semibold text-gray-900 text-sm">
                Premium Products
              </p>
              <p className="text-xs text-gray-500">
                Only the finest cosmetics
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
