import React, { useState } from "react";

const ProductDashboard = () => {
  const [search, setSearch] = useState("");

  const products = [
    {
      id: 1,
      name: "Nike Air Max",
      brand: "Nike",
      price: "$120",
      img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 2,
      name: "Adidas Ultraboost",
      brand: "Adidas",
      price: "$150",
      img: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 3,
      name: "Puma RS-X",
      brand: "Puma",
      price: "$110",
      img: "https://images.unsplash.com/photo-1519744346363-df3f2c9c8b1f?auto=format&fit=crop&w=400&q=80",
    },
    {
      id: 4,
      name: "Converse 70",
      brand: "Converse",
      price: "$90",
      img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=400&q=80",
    },
  ];

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Products</h1>
        <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800">
          + Add Product
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search product..."
        className="w-full md:w-1/3 p-2 mb-6 border rounded-lg"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-3">Image</th>
              <th className="p-3">Name</th>
              <th className="p-3">Brand</th>
              <th className="p-3">Price</th>
              <th className="p-3">Actions</th>
            </tr>
          </thead>

          <tbody>
            {filteredProducts.map((product) => (
              <tr key={product.id} className="border-b hover:bg-gray-50">
                
                {/* Image */}
                <td className="p-3">
                  <img
                    src={product.img}
                    alt={product.name}
                    className="w-16 h-16 object-cover rounded"
                  />
                </td>

                {/* Name */}
                <td className="p-3 font-semibold">{product.name}</td>

                {/* Brand */}
                <td className="p-3">{product.brand}</td>

                {/* Price */}
                <td className="p-3">{product.price}</td>

                {/* Actions */}
                <td className="p-3 space-x-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                    Edit
                  </button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                    Delete
                  </button>
                </td>

              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
};

export default ProductDashboard;