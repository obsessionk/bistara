import React from "react";
import { Instagram, Facebook, MessageCircle } from "lucide-react";

export default function Footer() {
  return (
    <footer className="bg-gray-900 text-gray-300 py-12">
      <div className="container mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {/* Left - Logo & Social */}
          <div>
            <h2 className="text-2xl font-bold text-white">Bistara</h2>
            <p className="mt-3 text-sm">
              Professional makeup artistry dedicated to enhancing your natural
              beauty for life’s most important moments.
            </p>
            <div className="flex gap-4 mt-4">
              <a href="#" className="bg-rose-600 p-2 rounded-full hover:bg-rose-700">
                <Instagram className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="bg-green-600 p-2 rounded-full hover:bg-green-700">
                <MessageCircle className="w-5 h-5 text-white" />
              </a>
              <a href="#" className="bg-blue-600 p-2 rounded-full hover:bg-blue-700">
                <Facebook className="w-5 h-5 text-white" />
              </a>
            </div>
          </div>

          {/* Middle - Quick Links */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Quick Links</h3>
            <ul className="space-y-2">
              <li><a href="#home" className="hover:text-white">Home</a></li>
              <li><a href="#services" className="hover:text-white">Services</a></li>
              <li><a href="#gallery" className="hover:text-white">Portfolio</a></li>
              <li><a href="#about" className="hover:text-white">About</a></li>
              <li><a href="#contact" className="hover:text-white">Contact</a></li>
            </ul>
          </div>

          {/* Right - Services */}
          <div>
            <h3 className="text-lg font-semibold text-white mb-4">Services</h3>
            <ul className="space-y-2">
              <li><a href="#" className="hover:text-white">Bridal Makeup</a></li>
              <li><a href="#" className="hover:text-white">Special Events</a></li>
              <li><a href="#" className="hover:text-white">Editorial Shoots</a></li>
              <li><a href="#" className="hover:text-white">Makeup Lessons</a></li>
              <li><a href="#" className="hover:text-white">Group Sessions</a></li>
            </ul>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-700 mt-10 pt-6 flex flex-col md:flex-row justify-between text-sm text-gray-400">
          <p>© 2024 Bistara. All rights reserved.</p>
          <div className="flex gap-6 mt-3 md:mt-0">
            <a href="#" className="hover:text-white">Privacy Policy</a>
            <a href="#" className="hover:text-white">Terms of Service</a>
            <a href="#" className="hover:text-white">Website Builder</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
