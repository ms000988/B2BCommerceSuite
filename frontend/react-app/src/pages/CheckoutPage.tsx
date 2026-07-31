import { useContext, useState } from "react";
import Layout from "../components/layout/Layout";
import { CartContext } from "../cart/CartContext";
import api from "../api/axios";

export default function CheckoutPage() {
  const { cart } = useContext(CartContext);

  const [coupon, setCoupon] = useState("");
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [discount, setDiscount] = useState(0);
  const [couponApplied, setCouponApplied] = useState(false);


  const subtotal = cart.reduce(
    (sum, item) => sum + item.price * item.quantity,
    0
  );

  const shipping = 0;
const total = subtotal + shipping - discount;
  const payWithStripe = async () => {
  const res = await api.post("/payments/create-stripe-session", cart);

  window.location.href = res.data.url;
};
const applyCoupon = async () => {
  if (!coupon.trim()) {
    alert("Please enter a coupon code");
    return;
  }

  try {
    const res = await api.post("/coupons/validate", {
      code: coupon,
      orderTotal: subtotal,
    });

    setDiscount(res.data.discount);
    setCouponApplied(true);

    alert(
      `Coupon applied successfully! You saved $${res.data.discount}`
    );
  } catch (err: any) {
    setDiscount(0);
    setCouponApplied(false);

    alert(
      err.response?.data ||
      "Invalid or expired coupon"
    );
  }
};

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-10">
          Account / My Account / Product / View Cart / Checkout
        </div>

        <h1 className="text-4xl font-semibold mb-10">
          Billing Details
        </h1>

        <div className="grid lg:grid-cols-2 gap-16">

          {/* LEFT */}
          <div className="space-y-5">

            <input
              placeholder="First Name*"
              className="w-full bg-gray-100 p-4 rounded"
            />

            <input
              placeholder="Company Name"
              className="w-full bg-gray-100 p-4 rounded"
            />

            <input
              placeholder="Street Address*"
              className="w-full bg-gray-100 p-4 rounded"
            />

            <input
              placeholder="Apartment, floor, etc. (optional)"
              className="w-full bg-gray-100 p-4 rounded"
            />

            <input
              placeholder="Town / City*"
              className="w-full bg-gray-100 p-4 rounded"
            />

            <input
              placeholder="Phone Number*"
              className="w-full bg-gray-100 p-4 rounded"
            />

            <input
              placeholder="Email Address*"
              className="w-full bg-gray-100 p-4 rounded"
            />

            <label className="flex items-center gap-3">
              <input type="checkbox" />
              <span>
                Save this information for faster check-out next time
              </span>
            </label>

          </div>

          {/* RIGHT */}
          <div>

            {/* Products */}
            <div className="space-y-4">

              {cart.map(item => (
                <div
                  key={item.id}
                  className="flex justify-between items-center"
                >
                  <div className="flex items-center gap-3">

                    <img
                      src={
                        item.imageUrl ||
                        "https://via.placeholder.com/60"
                      }
                      alt={item.name}
                      className="w-12 h-12 object-cover rounded"
                    />

                    <span>
                      {item.name} × {item.quantity}
                    </span>

                  </div>

                  <span>
                    $
                    {(item.price * item.quantity).toFixed(2)}
                  </span>
                </div>
              ))}

            </div>

            {/* Totals */}
            <div className="border-t mt-6 pt-6 space-y-4">

              <div className="flex justify-between">
                <span>Subtotal:</span>
                <span>${subtotal.toFixed(2)}</span>
              </div>

              <div className="flex justify-between">
                <span>Shipping:</span>
                <span>Free</span>
              </div>
              {discount > 0 && (
    <div className="flex justify-between text-green-600">
      <span>Discount:</span>
      <span>- ${discount.toFixed(2)}</span>
    </div>
  )}


              <div className="flex justify-between font-semibold text-lg">
                <span>Total:</span>
                <span>${total.toFixed(2)}</span>
              </div>

            </div>

            {/* Payment */}
            <div className="mt-8 space-y-4">

              <label className="flex gap-3">
                <input
                  type="radio"
                  checked={paymentMethod === "bank"}
                  onChange={() => setPaymentMethod("bank")}
                />
                Bank
              </label>
              <button
                onClick={payWithStripe}
                className="bg-black text-white px-10 py-4 rounded-lg"
              >
                Pay with Stripe
              </button>

              <label className="flex gap-3">
                <input
                  type="radio"
                  checked={paymentMethod === "cod"}
                  onChange={() => setPaymentMethod("cod")}
                />
                Cash On Delivery
              </label>

            </div>

            {/* Coupon */}
            <div className="flex gap-4 mt-8">

  <input
    value={coupon}
    onChange={(e) => setCoupon(e.target.value)}
    placeholder="Coupon Code"
    className="flex-1 border p-4 rounded"
  />

  <button
    onClick={applyCoupon}
    disabled={couponApplied}
    className={`px-6 rounded text-white ${
      couponApplied
        ? "bg-green-600"
        : "bg-red-500 hover:bg-red-600"
    }`}
  >
    {couponApplied ? "Applied ✓" : "Apply"}
  </button>

</div>

            {/* Order Button */}
            <button
              className="mt-8 bg-red-500 text-white px-10 py-4 rounded-lg hover:bg-red-600"
            >
              Place Order
            </button>

          </div>

        </div>
      </div>
    </Layout>
  );
}