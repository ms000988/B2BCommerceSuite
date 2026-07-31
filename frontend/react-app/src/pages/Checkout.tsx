import { useContext, useMemo, useState } from "react";
import Layout from "../components/layout/Layout";
import { CartContext } from "../cart/CartContext";
import { useNavigate } from "react-router-dom";
import api from "../api/axios";

export default function CheckoutPage() {
  const { cart, clearCart } = useContext(CartContext);
  const navigate = useNavigate();

  const [loading, setLoading] = useState(false);

  // Billing form state
  const [form, setForm] = useState({
    firstName: "",
    lastName: "",
    email: "",
    phone: "",
    address: "",
    city: "",
    postalCode: "",
  });

  // total
  const total = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cart]);

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement>
  ) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const placeOrder = async () => {
    if (cart.length === 0) return;

    setLoading(true);

    try {
      const payload = {
        customer: form,
        items: cart.map((item) => ({
          productId: item.id,
          quantity: item.quantity,
          price: item.price,
        })),
        total,
      };

      await api.post("/orders", payload);

      clearCart();

      navigate("/orders");
    } catch (err) {
      console.error("Order failed:", err);
      alert("Failed to place order");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-10 grid md:grid-cols-2 gap-10">

        {/* LEFT: Billing Form */}
        <div className="space-y-6">

          <h1 className="text-3xl font-semibold">
            Billing Details
          </h1>

          <div className="grid grid-cols-2 gap-4">

            <input
              name="firstName"
              placeholder="First Name"
              className="border p-3 rounded"
              onChange={handleChange}
            />

            <input
              name="lastName"
              placeholder="Last Name"
              className="border p-3 rounded"
              onChange={handleChange}
            />

          </div>

          <input
            name="email"
            placeholder="Email"
            className="border p-3 rounded w-full"
            onChange={handleChange}
          />

          <input
            name="phone"
            placeholder="Phone Number"
            className="border p-3 rounded w-full"
            onChange={handleChange}
          />

          <input
            name="address"
            placeholder="Street Address"
            className="border p-3 rounded w-full"
            onChange={handleChange}
          />

          <div className="grid grid-cols-2 gap-4">

            <input
              name="city"
              placeholder="City"
              className="border p-3 rounded"
              onChange={handleChange}
            />

            <input
              name="postalCode"
              placeholder="Postal Code"
              className="border p-3 rounded"
              onChange={handleChange}
            />

          </div>

        </div>

        {/* RIGHT: Order Summary */}
        <div className="border rounded-xl p-6 space-y-6 h-fit">

          <h2 className="text-2xl font-semibold">
            Your Order
          </h2>

          {/* items */}
          <div className="space-y-3">
            {cart.map((item) => (
              <div
                key={item.id}
                className="flex justify-between text-sm"
              >
                <span>
                  {item.name} × {item.quantity}
                </span>
                <span>
                  ${item.price * item.quantity}
                </span>
              </div>
            ))}
          </div>

          <hr />

          {/* totals */}
          <div className="space-y-2">

            <div className="flex justify-between">
              <span>Subtotal</span>
              <span>${total}</span>
            </div>

            <div className="flex justify-between">
              <span>Shipping</span>
              <span>Free</span>
            </div>

            <div className="flex justify-between font-bold text-lg">
              <span>Total</span>
              <span>${total}</span>
            </div>

          </div>

          {/* payment method */}
          <div className="space-y-2">
            <p className="font-medium">Payment</p>

            <label className="flex items-center gap-2">
              <input type="radio" name="payment" defaultChecked />
              Cash on Delivery
            </label>

            <label className="flex items-center gap-2">
              <input type="radio" name="payment" />
              Card (Stripe - later)
            </label>
          </div>

          {/* place order */}
          <button
            onClick={placeOrder}
            disabled={loading || cart.length === 0}
            className="w-full bg-black text-white py-3 rounded-lg disabled:opacity-50"
          >
            {loading ? "Placing Order..." : "Place Order"}
          </button>

        </div>

      </div>
    </Layout>
  );
}