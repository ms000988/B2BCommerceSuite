import { useContext, useMemo } from "react";
import Layout from "../components/layout/Layout";
import { CartContext } from "../cart/CartContext";
import { Link } from "react-router-dom";

export default function CartPage() {
  const { cart, addToCart, removeFromCart, clearCart, decreaseQuantity } =
    useContext(CartContext);

  // total price calculation
  const total = useMemo(() => {
    return cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0
    );
  }, [cart]);

  if (cart.length === 0) {
    return (
      <Layout>
        <div className="max-w-5xl mx-auto py-20 text-center">
          <h1 className="text-2xl font-semibold mb-4">
            Your cart is empty 🛒
          </h1>

          <Link
            to="/"
            className="text-white bg-black px-6 py-3 rounded-lg"
          >
            Go Shopping
          </Link>
        </div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-10 space-y-10">

        {/* Header */}
        <div className="flex items-center justify-between">
          <h1 className="text-3xl font-semibold">
            Shopping Cart
          </h1>

          <button
            onClick={clearCart}
            className="text-red-500 hover:underline"
          >
            Clear Cart
          </button>
        </div>

        {/* Table Header */}
        <div className="hidden md:grid grid-cols-5 text-gray-500 border-b pb-3">
          <span>Product</span>
          <span>Price</span>
          <span>Quantity</span>
          <span>Subtotal</span>
          <span>Action</span>
        </div>

        {/* Cart Items */}
        <div className="space-y-6">
          {cart.map((item) => (
            <div
              key={item.id}
              className="grid md:grid-cols-5 items-center gap-4 border p-4 rounded-xl"
            >

              {/* Product */}
              <div className="flex items-center gap-4">
                <img
                  src={
                    item.imageUrl ||
                    "https://picsum.photos/200"
                  }
                  className="w-16 h-16 object-cover rounded"
                />
                <div>
                  <h3 className="font-medium">{item.name}</h3>
                  <p className="text-sm text-gray-500">
                    ID: {item.id}
                  </p>
                </div>
              </div>

              {/* Price */}
              <div>${item.price}</div>

              {/* Quantity */}
              <div className="flex items-center gap-3">
                <button
                  onClick={() => addToCart(item)}
                  className="px-3 py-1 border rounded"
                >
                  +
                </button>

                <span>{item.quantity}</span>

                <button
                  onClick={() => decreaseQuantity(item.id)}
                  className="px-3 py-1 border rounded"
                >
                  -
                </button>
              </div>

              {/* Subtotal */}
              <div className="font-semibold">
                ${item.price * item.quantity}
              </div>

              {/* Remove */}
              <button
                onClick={() => removeFromCart(item.id)}
                className="text-red-500"
              >
                Remove
              </button>
            </div>
          ))}
        </div>

        {/* Summary */}
        <div className="flex justify-end">
          <div className="w-full md:w-96 border rounded-xl p-6 space-y-4">

            <h2 className="text-xl font-semibold">
              Cart Summary
            </h2>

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

            <Link
              to="/checkout"
              className="block text-center bg-black text-white py-3 rounded-lg"
            >
              Proceed to Checkout
            </Link>
          </div>
        </div>

      </div>
    </Layout>
  );
}