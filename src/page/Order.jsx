import React, { useState } from "react";

const Orders = () => {
  const [search, setSearch] = useState("");

  const orders = [
    {
      id: "#1001",
      customer: "Chan Nita",
      product: "Nike Air Max",
      price: "$120",
      status: "Pending",
    },
    {
      id: "#1002",
      customer: "Chan Lyda",
      product: "Adidas Ultraboost",
      price: "$150",
      status: "Completed",
    },
    {
      id: "#1003",
      customer: "Liza",
      product: "Puma RS-X",
      price: "$110",
      status: "Shipped",
    },
    {
      id: "#1004",
      customer: "Reaksmey",
      product: "Converse 70",
      price: "$90",
      status: "Pending",
    },
  ];

  const filteredOrders = orders.filter((order) =>
    order.customer.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="p-6 bg-gray-100 min-h-screen">
      
      {/* Header */}
      <div className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-bold">Orders</h1>
        <button className="bg-black text-white px-5 py-2 rounded-lg hover:bg-gray-800">
          + Create Order
        </button>
      </div>

      {/* Search */}
      <input
        type="text"
        placeholder="Search customer..."
        className="w-full md:w-1/3 p-2 mb-6 border rounded-lg"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      {/* Table */}
      <div className="bg-white rounded-xl shadow overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-black text-white">
            <tr>
              <th className="p-3">Order ID</th>
              <th className="p-3">Customer</th>
              <th className="p-3">Product</th>
              <th className="p-3">Price</th>
              <th className="p-3">Status</th>
              <th className="p-3">Action</th>
            </tr>
          </thead>

          <tbody>
            {filteredOrders.map((order, index) => (
              <tr key={index} className="border-b hover:bg-gray-50">
                
                <td className="p-3 font-semibold">{order.id}</td>
                <td className="p-3">{order.customer}</td>
                <td className="p-3">{order.product}</td>
                <td className="p-3">{order.price}</td>

                {/* Status Badge */}
                <td className="p-3">
                  <span
                    className={`px-3 py-1 rounded-full text-sm text-white ${
                      order.status === "Completed"
                        ? "bg-green-500"
                        : order.status === "Shipped"
                        ? "bg-blue-500"
                        : "bg-yellow-500"
                    }`}
                  >
                    {order.status}
                  </span>
                </td>

                {/* Action */}
                <td className="p-3 space-x-2">
                  <button className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600">
                    View
                  </button>
                  <button className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600">
                    Cancel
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

export default Orders;