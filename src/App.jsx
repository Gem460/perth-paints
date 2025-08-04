import React from "react";
import heroImg from "./assets/hero.jpg";
import livingRoom from "./assets/living-room.jpg";
import painter from "./assets/painter.jpg";
import tools from "./assets/tools.jpg";

function App() {
  return (
    <div className="font-sans">
      {/* WhatsApp Widget */}
      <a
        href="https://wa.me/61412345678"
        className="fixed bottom-6 right-6 z-50 bg-green-500 p-3 rounded-full shadow-lg hover:bg-green-600"
        target="_blank"
        rel="noopener noreferrer"
      >
        <img src="https://img.icons8.com/ios-filled/50/ffffff/whatsapp.png" alt="WhatsApp" className="w-6 h-6" />
      </a>

      {/* Navbar */}
      <nav className="fixed top-0 left-0 right-0 bg-white shadow z-50">
        <div className="max-w-7xl mx-auto px-4 py-4 flex justify-between items-center">
          <h1 className="text-2xl font-bold text-blue-700">Perth Paints</h1>
          <div className="space-x-6">
            <a href="#services" className="text-gray-700 hover:text-blue-700 font-semibold">Services</a>
            <a href="#gallery" className="text-gray-700 hover:text-blue-700 font-semibold">Gallery</a>
            <a href="#why" className="text-gray-700 hover:text-blue-700 font-semibold">Why Us</a>
            <a href="#testimonials" className="text-gray-700 hover:text-blue-700 font-semibold">Testimonials</a>
            <a href="#contact" className="text-gray-700 hover:text-blue-700 font-semibold">Contact</a>
          </div>
        </div>
      </nav>

      <main className="pt-20">
        {/* Hero Section */}
        <section
          className="h-screen bg-cover bg-center flex flex-col justify-center items-center text-white text-center"
          style={{ backgroundImage: `url(${heroImg})` }}
        >
          <div className="bg-black bg-opacity-50 p-8 rounded">
            <h2 className="text-5xl font-bold mb-4">Transforming Homes & Workspaces</h2>
            <p className="text-xl">Expert painting solutions in Perth, WA — Reliable, Affordable, Professional</p>
          </div>
        </section>

        {/* Services Section */}
        <section id="services" className="py-16 px-4 bg-white">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10">Our Services</h2>
            <div className="grid md:grid-cols-3 gap-8">
              <div className="p-6 border rounded shadow hover:shadow-lg">
                <h3 className="text-xl font-semibold text-blue-800 mb-2">Residential Painting</h3>
                <p>Interior and exterior painting services for homes — refreshing, reliable, and tailored to your vision.</p>
              </div>
              <div className="p-6 border rounded shadow hover:shadow-lg">
                <h3 className="text-xl font-semibold text-blue-800 mb-2">Commercial Painting</h3>
                <p>Professional-grade finishes for offices, retail, and industrial spaces to make lasting impressions.</p>
              </div>
              <div className="p-6 border rounded shadow hover:shadow-lg">
                <h3 className="text-xl font-semibold text-blue-800 mb-2">Custom Projects</h3>
                <p>Feature walls, heritage restorations, spray painting, and more — we'll bring your ideas to life.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Gallery Section */}
        <section id="gallery" className="py-16 px-4 bg-gray-100">
          <div className="max-w-6xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-10">Our Work</h2>
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
              {[heroImg, livingRoom, painter, tools].map((src, idx) => (
                <img
                  key={idx}
                  src={src}
                  alt={`Work example ${idx + 1}`}
                  className="rounded shadow object-cover w-full h-48 hover:scale-105 transition-transform cursor-pointer"
                />
              ))}
            </div>
          </div>
        </section>

        {/* Why Choose Us Section */}
        <section id="why" className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">Why Choose Perth Paints?</h2>
            <p className="mb-4">We combine top-quality materials, skilled painters, and timely service to give you stunning results that last.</p>
            <ul className="list-disc list-inside text-left mt-6">
              <li>Over 10 years of painting experience in WA</li>
              <li>Fully licensed & insured</li>
              <li>Eco-friendly paint options available</li>
              <li>Free quotes & color consultations</li>
              <li>Satisfaction guaranteed</li>
            </ul>
          </div>
        </section>

        {/* Testimonials Section */}
        <section id="testimonials" className="py-16 px-4 bg-gray-100">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-6">What Our Clients Say</h2>
            <div className="space-y-6">
              <div className="bg-white p-6 rounded shadow">
                <p>"Perth Paints did an amazing job on our home. Very professional and clean! Highly recommended."</p>
                <p className="mt-2 font-semibold">— Sarah M.</p>
              </div>
              <div className="bg-white p-6 rounded shadow">
                <p>"Great team, great results. The painters were punctual and delivered beyond expectations."</p>
                <p className="mt-2 font-semibold">— Michael T.</p>
              </div>
            </div>
          </div>
        </section>

        {/* Contact Section */}
        <section id="contact" className="py-16 px-4 bg-blue-50">
          <div className="max-w-3xl mx-auto">
            <h2 className="text-3xl font-bold text-center mb-6">Contact Us</h2>
            <p className="text-center mb-8">Ready to give your space a new look? Get in touch today!</p>
            <form className="grid gap-6 bg-white p-6 rounded-lg shadow" action="https://formspree.io/f/mqallbbq" method="POST">
              <input className="border p-3 rounded w-full" type="text" name="name" placeholder="Name" required />
              <input className="border p-3 rounded w-full" type="email" name="email" placeholder="Email" required />
              <input className="border p-3 rounded w-full" type="tel" name="phone" placeholder="Phone (optional)" />
              <textarea className="border p-3 rounded w-full" name="message" placeholder="Tell us about your project..." rows="4" required></textarea>
              <button type="submit" className="bg-blue-600 text-white py-2 px-6 rounded hover:bg-blue-500">Send Message</button>
            </form>
          </div>
        </section>

        {/* Google Maps Section */}
        <section className="py-16 px-4 bg-white">
          <div className="max-w-4xl mx-auto text-center">
            <h2 className="text-3xl font-bold mb-4">Visit Us</h2>
            <p className="mb-6 text-lg">Perth Paints, 4 Karabil Rd, Nollamara WA 6061, Australia</p>
            <div className="rounded overflow-hidden shadow-lg">
              <iframe
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3382.9330990146615!2d115.84582937528735!3d-31.884209318181725!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2a32b8fbc90a9a9d%3A0xb16f87c9ecfbbac3!2s4%20Karabil%20Rd%2C%20Nollamara%20WA%206061%2C%20Australia!5e0!3m2!1sen!2sau!4v1691111890000!5m2!1sen!2sau"
                width="100%"
                height="400"
                style={{ border: 0 }}
                allowFullScreen=""
                loading="lazy"
                title="Perth Paints Location"
              ></iframe>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-blue-800 text-white text-center py-6">
        <p>&copy; {new Date().getFullYear()} Perth Paints. All rights reserved.</p>
      </footer>
    </div>
  );
}

export default App;
