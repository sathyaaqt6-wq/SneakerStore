import React from "react";
// import Product from "./Product";

function Product() {

  const products = [
    {
    name: "Nike Air Max",
    price: "$120",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff"  
    },

    {
    name: "Adidas Ultraboost",
    price: "$140",
    image: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519"
    },

    {
     name: "Puma Runner",
      price: "$100",
      image: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77"
    },
  ];

  return (
    <>
     {/* Products */}
        <div className="grid md:grid-cols-3 gap-8 p-10">
            {products.map((item, index) => (
                <div key={index} className="bg-white rounded-xl shadow-md p-4 text-center">
                <img
                src={item.image}
                alt={item.name}
                className="w-full h-48 object-cover rounded-lg"
                />

                <h3 className="text-xl font-semibold mt-4">{item.name}</h3>
                <p className="text-gray-500">{item.price}</p>

                <button className="mt-4 bg-black text-white px-4 py-2 rounded-lg hover:bg-gray-800">
                Buy Now
                </button>
            </div>
            ))}
        </div>
    </>
    );
}

export default Product;