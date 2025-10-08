import React, { useState } from "react";
import { Phone, Mail, MapPin, Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    service: "",
    date: "",
    message: "",
  });

  const [loading, setLoading] = useState(false);
  const [status, setStatus] = useState("");

  // ✅ Replace this with your Google Apps Script Web App URL
  const GOOGLE_SCRIPT_URL =
    "https://script.google.com/macros/s/AKfycbyIC6hMVGlAaU32elcVSQjS9bOI-q8MKR980t5_Ffh2bsBTOUOSEwuqn5QNN8JzTV9h/exec";

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setStatus("");

    try {
      const response = await fetch(GOOGLE_SCRIPT_URL, {
        method: "POST",
        headers: {
          "Content-Type": "text/plain",
        },
        body: JSON.stringify(formData),
      });

      // ✅ Parse JSON response from Google Apps Script
      const result = await response.json();

      if (result.status === "success") {
        setStatus("✅ Your booking has been submitted successfully!");
        setFormData({
          name: "",
          email: "",
          phone: "",
          service: "",
          date: "",
          message: "",
        });
      } else {
        setStatus("❌ Something went wrong: " + (result.message || "Unknown error"));
      }
    } catch (error) {
      console.error("Fetch error:", error);
      setStatus("❌ Network error. Please try again later.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="book-session" className="py-16 bg-rose-50">
      <div className="container mx-auto px-6 lg:px-8">
        {/* Section Title */}
        <div className="text-center mb-12">
          <h2 className="text-3xl font-bold">
            Book Your <span className="text-rose-600">Session</span>
          </h2>
          <p className="text-gray-600 mt-2">
            Ready to enhance your natural beauty? Let’s create something beautiful together
          </p>
        </div>

        {/* Grid Layout */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10">
          {/* Left - Form */}
          <div className="bg-white p-6 rounded-xl shadow-md">
            <form className="space-y-4" onSubmit={handleSubmit}>
              {/* Full Name & Email */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="text"
                  name="name"
                  placeholder="Full Name *"
                  value={formData.name}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                  required
                />
                <input
                  type="email"
                  name="email"
                  placeholder="Email *"
                  value={formData.email}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                  required
                />
              </div>

              {/* Phone & Service */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <input
                  type="tel"
                  name="phone"
                  placeholder="Phone Number"
                  value={formData.phone}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                />
                <select
                  name="service"
                  value={formData.service}
                  onChange={handleChange}
                  className="w-full border rounded-lg px-4 py-2"
                  required
                >
                  <option value="">Select a service *</option>
                  <option>Bridal Makeup</option>
                  <option>Special Events</option>
                  <option>Editorial Shoots</option>
                  <option>Makeup Lessons</option>
                </select>
              </div>

              {/* Date */}
              <input
                type="date"
                name="date"
                value={formData.date}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
                required
              />

              {/* Message */}
              <textarea
                name="message"
                placeholder="Message"
                rows="4"
                value={formData.message}
                onChange={handleChange}
                className="w-full border rounded-lg px-4 py-2"
              ></textarea>

              {/* Button */}
              <button
                type="submit"
                disabled={loading}
                className={`w-full ${
                  loading ? "bg-gray-400" : "bg-rose-600 hover:bg-rose-700"
                } text-white py-3 rounded-lg font-semibold transition-all`}
              >
                {loading ? "Booking..." : "Book Your Session"}
              </button>

              {status && (
                <p className="text-center text-gray-700 mt-3">{status}</p>
              )}
            </form>
          </div>

          {/* Right - Contact Info */}
          <div className="space-y-6">
            {/* Get in Touch */}
            <div>
              <h3 className="text-lg font-bold mb-4">Get in Touch</h3>
              <div className="space-y-3 text-gray-700">
                <p className="flex items-center gap-3">
                  <Phone className="w-5 h-5 text-rose-600" /> (555) 123-4567
                </p>
                <p className="flex items-center gap-3">
                  <Mail className="w-5 h-5 text-rose-600" /> hello@bistara.com
                </p>
                <p className="flex items-center gap-3">
                  <MapPin className="w-5 h-5 text-rose-600" /> Beverly Hills, CA
                </p>
              </div>
            </div>

            {/* Social Links */}
            <div>
              <h3 className="text-lg font-bold mb-4">Follow Us</h3>
              <div className="flex gap-4">
                <a href="#" className="bg-rose-100 p-3 rounded-full hover:bg-rose-200">
                  <Instagram className="w-5 h-5 text-rose-600" />
                </a>
                <a href="#" className="bg-green-100 p-3 rounded-full hover:bg-green-200">
                  <MessageCircle className="w-5 h-5 text-green-600" />
                </a>
                <a href="#" className="bg-blue-100 p-3 rounded-full hover:bg-blue-200">
                  <Facebook className="w-5 h-5 text-blue-600" />
                </a>
              </div>
            </div>

            {/* Business Hours */}
            <div className="bg-white shadow-md p-4 rounded-xl">
              <h3 className="text-sm font-bold mb-2">Business Hours</h3>
              <ul className="text-gray-700 text-sm space-y-1">
                <li className="flex justify-between">
                  <span>Monday - Friday</span> <span>9:00 AM - 7:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Saturday</span> <span>8:00 AM - 6:00 PM</span>
                </li>
                <li className="flex justify-between">
                  <span>Sunday</span> <span>10:00 AM - 4:00 PM</span>
                </li>
              </ul>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
