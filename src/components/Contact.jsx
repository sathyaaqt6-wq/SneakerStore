// src/components/Contact.jsx
import React from "react";

export default function ContactPage() {
  return (
    <div className="bg-gray-50 min-h-screen">
      {/* Header */}
      <div className="bg-black text-white py-6 text-center text-2xl font-bold">
        Shoes Brand Store - Contact Us
      </div>

      {/* Contact Section */}
      <div className="max-w-6xl mx-auto p-6 grid md:grid-cols-2 gap-8">
        {/* Contact Info */}
        <div className="bg-white p-6 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Get in Touch</h2>
          <p className="text-gray-600 mb-4">
            Have questions about our shoes? Send us a message and we’ll get back to you soon.
          </p>

          <form className="space-y-4">
            <input
              type="text"
              placeholder="Your Name"
              className="w-full border p-3 rounded-lg"
            />
            <input
              type="email"
              placeholder="Your Email"
              className="w-full border p-3 rounded-lg"
            />
            <textarea
              placeholder="Your Message"
              rows="4"
              className="w-full border p-3 rounded-lg"
            ></textarea>

            <button className="bg-black text-white px-6 py-3 rounded-lg hover:bg-gray-800">
              Send Message
            </button>
          </form>

          {/* Store Info */}
          <div className="mt-6">
            <h3 className="font-semibold">Store Info</h3>
            <p className="text-gray-600">Phnom Penh, Cambodia</p>
            <p className="text-gray-600">Phone: +855 12 345 678</p>
            <p className="text-gray-600">Email: contact@sneakerstore.com</p>
          </div>
        </div>

        {/* Google Map */}
        <div className="bg-white p-4 rounded-2xl shadow">
          <h2 className="text-xl font-semibold mb-4">Our Location</h2>
          <div className="w-full h-[400px] rounded-xl overflow-hidden">
            <iframe
              title="Phnom Penh Map"
              src="https://www.google.com/maps?q=Phnom%20Penh&output=embed"
              className="w-full h-full border-0"
              allowFullScreen
              loading="lazy"
            ></iframe>
          </div>
        </div>
      </div>

      {/* Footer */}
      <div className="bg-black text-white mt-10 py-6 text-center">
        <p>© 2026 Shoes Brand Store. All rights reserved.</p>
      </div>
    </div>
  );
}
