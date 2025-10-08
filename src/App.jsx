import React from 'react';
import Header from './components/Header';
import Hero from './components/Hero';
import Services from './components/Services';
import Gallery from './components/Gallery';
import About from './components/About';
import Reviews from './components/Reviews'; 
import Contact from './components/Contact';
import Footer from './components/Footer';

export default function App() {
  return (
    <div className="min-h-screen bg-gray-50 text-gray-800 flex flex-col justify-between">
      <div>
        <Header />
        <Hero />
        <main className="container mx-auto px-6 lg:px-8 -mt-12">
          <Services />
          <Gallery />
          <About />
          <Reviews />   {/* 👈 added here */}
          <Contact />
        </main>
      </div>
      <Footer />
    </div>
  );
}
