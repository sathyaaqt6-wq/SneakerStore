import React from "react";

const Dashboard = () => {
  const stats = [
    { title: "Total Products", value: 120 },
    { title: "Orders", value: 75 },
    { title: "Customers", value: 50 },
    { title: "Revenue", value: "$12,500" },
  ];

  const products = [
    {
      name: "Nike Air Max",
      price: "$120",
      img: "https://images.unsplash.com/photo-1600185365926-3a2ce3cdb9eb?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Adidas Ultraboost",
      price: "$150",
      img: "https://images.unsplash.com/photo-1593032465175-481ac7f401a0?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Puma RS-X",
      price: "$110",
      img: "https://images.unsplash.com/photo-1519744346363-df3f2c9c8b1f?auto=format&fit=crop&w=400&q=80",
    },
    {
      name: "Converse 70",
      price: "$90",
      img: "https://images.unsplash.com/photo-1600185365483-26d7a4cc7519?auto=format&fit=crop&w=400&q=80",
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-100">
      
      {/* Sidebar */}
      <div className="w-64 bg-black text-white p-6">
        <h1 className="text-2xl font-bold mb-10">SneakerStore</h1>
        <ul className="space-y-4">
          <li className="hover:text-gray-400 cursor-pointer">Dashboard</li>
          <li className="hover:text-gray-400 cursor-pointer">Products</li>
          <li className="hover:text-gray-400 cursor-pointer">Orders</li>
          <li className="hover:text-gray-400 cursor-pointer">Customers</li>
        </ul>
      </div>

      {/* Main Content */}
      <div className="flex-1 p-6">
        
        {/* Header */}
        <h2 className="text-3xl font-bold mb-6">Dashboard Overview</h2>

        {/* Stats */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mb-10">
          {stats.map((item, index) => (
            <div key={index} className="bg-white p-5 rounded-xl shadow">
              <h3 className="text-gray-500">{item.title}</h3>
              <p className="text-2xl font-bold">{item.value}</p>
            </div>
          ))}
        </div>

        {/* Products */}
        <h3 className="text-2xl font-semibold mb-4">Recent Products</h3>
        <div className="grid md:grid-cols-4 gap-6 mb-10">
          {products.map((product, index) => (
            <div
              key={index}
              className="bg-white rounded-xl shadow overflow-hidden hover:scale-105 transition"
            >
              <img
                src={product.img}
                alt={product.name}
                className="w-full h-40 object-cover"
              />
              <div className="p-4">
                <h4 className="font-semibold">{product.name}</h4>
                <p className="text-gray-500">{product.price}</p>
                <button className="mt-3 bg-black text-white px-4 py-2 rounded">
                  View
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Brand Section */}
        <h3 className="text-2xl font-semibold mb-4">Top Brands</h3>
        <div className="grid md:grid-cols-5 gap-4">
          {["Nike", "Adidas", "Puma", "Converse", "New Balance"].map(
            (brand, index) => (
              <div
                key={index}
                className="bg-black text-white p-4 rounded-xl text-center hover:bg-gray-800 transition"
              >
                {brand}
              </div>
            )
          )}
        </div>
      </div>
    </div>
  );
};

export default Dashboard;