import { useEffect, useState } from "react";
import api from "../../api/axios";
import Layout from "../../components/layout/Layout";

interface OrderItem {
  productId: number;
  quantity: number;
  productName: string;
  price: number;
}

interface Order {
  id: number;
  customerName: string;
  address: string;
  phone: string;
  total: number;
  status: string;
  createdAt: string;
  items: OrderItem[];
}

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [filter, setFilter] = useState("All");


  const loadOrders = () => {
    api.get("/orders").then((res) => setOrders(res.data));
  };

  useEffect(() => {
    loadOrders();
  }, []);

  const updateStatus = async (id: number, status: string) => {
    await api.put(`/orders/${id}/status`, { status });
    loadOrders();
  };
  const filteredOrders =
    filter === "All"
      ? orders
      : orders.filter((o) => o.status === filter);

  const stats = {
    total: orders.length,
    pending: orders.filter((o) => o.status === "Pending").length,
    shipped: orders.filter((o) => o.status === "Shipped").length,
    delivered: orders.filter((o) => o.status === "Delivered").length,
  };
return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-8">

        {/* HEADER */}
        <div>
          <h1 className="text-3xl font-semibold">
            Admin Orders Dashboard
          </h1>
          <p className="text-gray-500">
            Manage and track all customer orders
          </p>
        </div>

        {/* ANALYTICS */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">

          <div className="border p-4 rounded-xl">
            <p className="text-gray-500">Total Orders</p>
            <p className="text-2xl font-bold">{stats.total}</p>
          </div>

          <div className="border p-4 rounded-xl">
            <p className="text-gray-500">Pending</p>
            <p className="text-2xl font-bold text-yellow-600">
              {stats.pending}
            </p>
          </div>

          <div className="border p-4 rounded-xl">
            <p className="text-gray-500">Shipped</p>
            <p className="text-2xl font-bold text-blue-600">
              {stats.shipped}
            </p>
          </div>

          <div className="border p-4 rounded-xl">
            <p className="text-gray-500">Delivered</p>
            <p className="text-2xl font-bold text-green-600">
              {stats.delivered}
            </p>
          </div>

        </div>

        {/* FILTERS */}
        <div className="flex gap-3">
          {["All", "Pending", "Shipped", "Delivered"].map((f) => (
            <button
              key={f}
              onClick={() => setFilter(f)}
              className={`px-4 py-2 rounded-lg border ${
                filter === f ? "bg-black text-white" : ""
              }`}
            >
              {f}
            </button>
          ))}
        </div>

        {/* TABLE */}
        <div className="border rounded-xl overflow-hidden">

          <table className="w-full text-sm">

            <thead className="bg-gray-100 text-left">
              <tr>
                <th className="p-3">Order</th>
                <th className="p-3">Customer</th>
                <th className="p-3">Date</th>
                <th className="p-3">Total</th>
                <th className="p-3">Status</th>
                <th className="p-3">Action</th>
              </tr>
            </thead>

            <tbody>
              {filteredOrders.map((order) => (
                <tr key={order.id} className="border-t">

                  <td className="p-3">#{order.id}</td>
                  <td className="p-3">{order.customerName}</td>
                  <td className="p-3">
                    {new Date(order.createdAt).toLocaleDateString()}
                  </td>
                  <td className="p-3">${order.total}</td>

                  <td className="p-3">
                    <span className="px-2 py-1 rounded bg-gray-200">
                      {order.status}
                    </span>
                  </td>

                  <td className="p-3 flex gap-2">

                    <select
                      value={order.status}
                      onChange={(e) =>
                        updateStatus(order.id, e.target.value)
                      }
                      className="border p-1 rounded"
                    >
                      <option>Pending</option>
                      <option>Shipped</option>
                      <option>Delivered</option>
                    </select>

                  </td>

                </tr>
              ))}
            </tbody>

          </table>

        </div>

      </div>
    </Layout>
  );
}
