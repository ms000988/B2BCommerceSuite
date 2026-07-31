import { useEffect, useState } from "react";
import Layout from "../components/layout/Layout";
import api from "../api/axios";

type OrderItem = {
  productName: string;
  quantity: number;
  price: number;
};

type Order = {
  id: number;
  createdAt: string;
  total: number;
  status: "Pending" | "Shipped" | "Delivered";
  items: OrderItem[];
};

export default function Orders() {
  const [orders, setOrders] = useState<Order[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    api
      .get<Order[]>("/orders/my")
      .then((res) => setOrders(res.data))
      .catch((err) => console.error("Failed to load orders:", err))
      .finally(() => setLoading(false));
  }, []);

  const statusColor = (status: Order["status"]) => {
    switch (status) {
      case "Pending":
        return "bg-yellow-100 text-yellow-700";
      case "Shipped":
        return "bg-blue-100 text-blue-700";
      case "Delivered":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto py-10">
          Loading orders...
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-8">

        {/* Header */}
        <div>
          <h1 className="text-3xl font-semibold">
            My Orders
          </h1>
          <p className="text-gray-500">
            Track your purchase history and delivery status
          </p>
        </div>

        {/* Orders list */}
        {orders.length === 0 ? (
          <div className="text-center py-20 text-gray-500">
            No orders found 🛒
          </div>
        ) : (
          <div className="space-y-6">

            {orders.map((order) => (
              <div
                key={order.id}
                className="border rounded-xl p-6 space-y-4 bg-white shadow-sm"
              >

                {/* top row */}
                <div className="flex justify-between items-center">

                  <div>
                    <h2 className="font-semibold">
                      Order #{order.id}
                    </h2>
                    <p className="text-sm text-gray-500">
                      {new Date(order.createdAt).toLocaleDateString()}
                    </p>
                  </div>

                  <span
                    className={`px-3 py-1 rounded-full text-sm font-medium ${statusColor(
                      order.status
                    )}`}
                  >
                    {order.status}
                  </span>

                </div>

                {/* items */}
                <div className="border-t pt-4 space-y-2">
                  {order.items.map((item, idx) => (
                    <div
                      key={idx}
                      className="flex justify-between text-sm"
                    >
                      <span>
                        {item.productName} × {item.quantity}
                      </span>

                      <span>
                        ${item.price * item.quantity}
                      </span>
                    </div>
                  ))}
                </div>

                {/* total */}
                <div className="flex justify-between border-t pt-4 font-semibold">
                  <span>Total</span>
                  <span>${order.total}</span>
                </div>

              </div>
            ))}

          </div>
        )}

      </div>
    </Layout>
  );
}