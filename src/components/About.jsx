import React from "react";


  const brands = [
    {
      name: "Nike",
      img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=500&q=80",
      desc: "World leader in sportswear known for innovation and performance.",
    },
    {
      name: "Adidas",
      img: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=500&q=80",
      desc: "Combines performance and style with modern sneaker culture.",
    },
    {
      name: "Puma",
      img: "https://images.unsplash.com/photo-1519744346363-df3f2c9c8b1f?auto=format&fit=crop&w=500&q=80",
      desc: "Sporty and stylish shoes for everyday life.",
    },
    {
      name: "Converse",
      img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=500&q=80",
      desc: "Classic sneakers with timeless design.",
    },
    {
      name: "New Balance",
      img: "https://images.unsplash.com/photo-1584735175097-719d848f8449?auto=format&fit=crop&w=500&q=80",
      desc: "Comfort and performance combined in every step.",
    },
    {
      name: "Jordan",
      img: "https://images.unsplash.com/photo-1606813909021-6b0f9f5b6c6b?auto=format&fit=crop&w=500&q=80",
      desc: "Premium basketball shoes with iconic style.",
    },
  ];

  function About() {
    return (
      <div className="bg-white text-black min-h-screen">

        {/* NAVBAR */}
        <nav className="bg-black text-white p-4 flex justify-between">
          <h1 className="text-2xl font-bold">SneakerStore</h1>
          <ul className="flex gap-6">
            <li className="hover:text-gray-300 cursor-pointer">Home</li>
            <li className="hover:text-gray-300 cursor-pointer">About</li>
            <li className="hover:text-gray-300 cursor-pointer">Dashboard</li>
            <li className="hover:text-gray-300 cursor-pointer">Contact</li>
            <li className="hover:text-gray-300 cursor-pointer">Login</li>

          </ul>
        </nav>

        {/* HERO */}
        <section className="bg-black text-white text-center py-16">
          <h2 className="text-4xl font-bold mb-4">About Our Brand</h2>
          <p className="text-gray-300 max-w-xl mx-auto">
            We bring together the best shoe brands in the world to give you
            style, comfort, and performance.
          </p>
        </section>

        {/* ABOUT STORE */}
        <section className="py-12 px-6 text-center">
          <h2 className="text-2xl font-bold mb-4">Who We Are</h2>
          <p className="max-w-2xl mx-auto text-gray-600">
            ShoeBrand is a modern footwear store offering a wide range of
            premium sneakers and sports shoes. We partner with top global
            brands to ensure quality and style for every customer.
          </p>
        </section>

        {/* BRANDS */}
        <section className="px-6 py-12 bg-gray-100">
          <h2 className="text-2xl font-bold text-center mb-8">
            Our Brands
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {brands.map((brand, index) => (
              <div
                key={index}
                className="bg-white rounded-xl shadow p-4 text-center hover:shadow-xl transition"
              >
                <img
                  src={brand.img}
                  alt={brand.name}
                  className="h-40 w-full object-cover rounded mb-4"
                />
                <h3 className="font-semibold text-lg">{brand.name}</h3>
                <p className="text-gray-500 text-sm mt-2">{brand.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* MISSION & VISION */}
        <section className="py-16 px-6 text-center">
          <h2 className="text-2xl font-bold mb-6">Our Mission & Vision</h2>

          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            <div>
              <h3 className="font-semibold text-lg mb-2">Mission</h3>
              <p className="text-gray-600">
                To provide high-quality footwear that combines comfort,
                performance, and modern fashion.
              </p>
            </div>

            <div>
              <h3 className="font-semibold text-lg mb-2">Vision</h3>
              <p className="text-gray-600">
                To become a leading global shoe store that inspires confidence
                and style in every step.
              </p>
            </div>
          </div>
        </section>

        {/* FOOTER */}
        <footer className="bg-black text-white text-center py-6">
          <p>© 2026 ShoeBrand. All rights reserved.</p>
        </footer>

      </div>
    );
  }

export default About;
