import { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import Layout from "../components/layout/Layout";
import api from "../api/axios";

type OrderItem = {
  productName: string;
  quantity: number;
  price: number;
  imageUrl?: string;
};

type Order = {
  id: number;
  createdAt: string;
  status: "Pending" | "Shipped" | "Delivered";
  total: number;
  paymentMethod: string;
  shippingAddress: {
    name: string;
    city: string;
    postalCode: string;
    address: string;
  };
  items: OrderItem[];
};

export default function OrderDetails() {
  const { id } = useParams();
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    api
      .get(`/orders/${id}`)
      .then((res) => setOrder(res.data))
      .catch((err) =>
        console.error("Failed to load order:", err)
      );
  }, [id]);

  if (!order) {
    return (
      <Layout>
        <div className="max-w-5xl mx-auto py-10">
          Loading order...
        </div>
      </Layout>
    );
  }

  const steps = [
    "Pending",
    "Processing",
    "Shipped",
    "Delivered",
  ];

  const currentStep = steps.indexOf(order.status);

  return (
    <Layout>
      <div className="max-w-6xl mx-auto px-4 py-10 space-y-10">

        {/* HEADER */}
        <div className="flex justify-between items-center">
          <div>
            <h1 className="text-3xl font-semibold">
              Order #{order.id}
            </h1>

            <p className="text-gray-500">
              Placed on{" "}
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
          </div>

          <span className="px-4 py-2 rounded-full bg-blue-100 text-blue-700 font-medium">
            {order.status}
          </span>
        </div>

        {/* TRACKING STEP BAR */}
        <div className="flex justify-between items-center border p-6 rounded-xl">

          {steps.map((step, index) => (
            <div
              key={step}
              className="flex flex-col items-center flex-1"
            >
              <div
                className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold
                  ${
                    index <= currentStep
                      ? "bg-black text-white"
                      : "bg-gray-200"
                  }`}
              >
                {index + 1}
              </div>

              <span className="text-sm mt-2">{step}</span>

              {index < steps.length - 1 && (
                <div className="h-1 w-full bg-gray-200 mt-4" />
              )}
            </div>
          ))}

        </div>

        {/* CONTENT GRID */}
        <div className="grid md:grid-cols-3 gap-8">

          {/* ITEMS */}
          <div className="md:col-span-2 space-y-4">

            <h2 className="text-xl font-semibold">
              Items
            </h2>

            {order.items.map((item, i) => (
              <div
                key={i}
                className="flex gap-4 border p-4 rounded-xl"
              >
                <img
                  src={
                    item.imageUrl ||
                    "https://picsum.photos/200"
                  }
                  className="w-20 h-20 object-cover rounded"
                />

                <div className="flex-1">
                  <h3 className="font-medium">
                    {item.productName}
                  </h3>

                  <p className="text-sm text-gray-500">
                    Qty: {item.quantity}
                  </p>
                </div>

                <div className="font-semibold">
                  ${item.price * item.quantity}
                </div>
              </div>
            ))}

          </div>

          {/* SIDEBAR */}
          <div className="space-y-6">

            {/* SHIPPING */}
            <div className="border rounded-xl p-4">
              <h3 className="font-semibold mb-2">
                Shipping Address
              </h3>

              <p className="text-sm text-gray-600">
                {order.shippingAddress.name}
                <br />
                {order.shippingAddress.address}
                <br />
                {order.shippingAddress.city},{" "}
                {order.shippingAddress.postalCode}
              </p>
            </div>

            {/* PAYMENT */}
            <div className="border rounded-xl p-4">
              <h3 className="font-semibold mb-2">
                Payment Method
              </h3>

              <p className="text-sm text-gray-600">
                {order.paymentMethod}
              </p>
            </div>

            {/* TOTAL */}
            <div className="border rounded-xl p-4">
              <div className="flex justify-between font-semibold">
                <span>Total</span>
                <span>${order.total}</span>
              </div>
            </div>

          </div>

        </div>
      </div>
    </Layout>
  );
}