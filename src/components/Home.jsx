
import { useState, useEffect } from "react";

const sliderImages = [
  "https://images.unsplash.com/photo-1542291026-7eec264c27ff",
  "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519",
  "https://images.unsplash.com/photo-1519744346363-df3f2c9c8b1f",
  "https://images.unsplash.com/photo-1528701800489-20be3c6a7c1c",
  "https://images.unsplash.com/photo-1606813909021-6b0f9f5b6c6b",
  "https://images.unsplash.com/photo-1584735175097-719d848f8449",
];

const products = [
  { id: 1, name: "Nike Air Max", price: "$120", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
  { id: 2, name: "Adidas Ultraboost", price: "$150", img: "https://images.unsplash.com/photo-1528701800489-20be3c6a7c1c" },
  { id: 3, name: "Puma RS-X", price: "$110", img: "https://images.unsplash.com/photo-1519744346363-df3f2c9c8b1f" },
  { id: 4, name: "Converse 70", price: "$90", img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519" },
  { id: 5, name: "Jordan 1", price: "$180", img: "https://images.unsplash.com/photo-1606813909021-6b0f9f5b6c6b" },
  { id: 6, name: "Sneaker X", price: "$95", img: "https://images.unsplash.com/photo-1584735175097-719d848f8449" },
  { id: 7, name: "Sport Runner", price: "$130", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff" },
  { id: 8, name: "Classic Black", price: "$85", img: "https://images.unsplash.com/photo-1528701800489-20be3c6a7c1c" },
];


function Home() {
  const [index, setIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setIndex((prev) => (prev + 1) % sliderImages.length);
    }, 3000);
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="bg-white text-black min-h-screen">

      {/* NAVBAR */}
      <nav className="bg-black text-white p-4 flex justify-between items-center">
        <h1 className="text-2xl font-bold">SneakerStore</h1>
        <ul className="flex gap-6">
          <li className="hover:text-gray-300 cursor-pointer">Home</li>
          <li className="hover:text-gray-300 cursor-pointer">About</li>
          <li className="hover:text-gray-300 cursor-pointer">Dashboard</li>
          <li className="hover:text-gray-300 cursor-pointer">Contact</li>
          <li className="hover:text-gray-300 cursor-pointer">Login</li>
        </ul>
      </nav>

      {/* SLIDER */}
      <div className="w-full h-[350px] relative overflow-hidden">
        {sliderImages.map((img, i) => (
          <img
            key={i}
            src={img}
            alt="slider"
            className={`absolute w-full h-full object-cover transition-opacity duration-1000 ${
              i === index ? "opacity-100" : "opacity-0"
            }`}
          />
        ))}
      </div>

      {/* HERO */}
      <section className="text-center py-14">
        <h2 className="text-4xl font-bold mb-4">BLACK & WHITE STYLE</h2>
        <p className="text-gray-600 mb-6">
          Discover premium sneakers with modern design
        </p>
        <button className="bg-black text-white px-6 py-2 rounded hover:bg-gray-800">
          Shop Now
        </button>
      </section>

      {/* PRODUCTS */}
      <section className="px-6 py-12 bg-gray-100">
        <h2 className="text-2xl font-bold text-center mb-8">
          Our Collection
        </h2>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          {products.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl p-4 text-center shadow hover:shadow-xl transition"
            >
              <img
                src={item.img}
                alt={item.name}
                className="h-40 w-full object-cover rounded mb-4"
              />
              <h3 className="font-semibold">{item.name}</h3>
              <p className="text-gray-500">{item.price}</p>
              <button className="mt-3 bg-black text-white px-4 py-1 rounded hover:bg-gray-800">
                Buy
              </button>
            </div>
          ))}
        </div>
      </section>

      {/* ABOUT */}
      <section className="py-16 px-6 text-center">
        <h2 className="text-2xl font-bold mb-4">About Brand</h2>
        <p className="max-w-2xl mx-auto text-gray-600">
          ShoeBrand brings you high-quality footwear with a clean black & white
          aesthetic. Designed for comfort, built for style — perfect for every
          occasion.
        </p>
      </section>

      {/* FOOTER */}
      <footer className="bg-black text-white text-center py-6">
        <p>© 2026 ShoeBrand. All rights reserved.</p>
      </footer>

    </div>
  );
}

export default Home;