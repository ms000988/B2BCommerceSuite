import { useContext } from "react";
import api from "../api/axios";
import { CartContext } from "../cart/CartContext";

export default function Checkout() {
  const { items, clearCart } = useContext(CartContext);

  const submitOrder = async () => {
    const order = {
      items: items.map((i) => ({
        productId: i.product.id,
        quantity: i.quantity,
        unitPrice: i.product.price,
      })),
    };

    await api.post("/orders", order);
    clearCart();
    alert("Order placed successfully");
  };

  return (
    <div>
      <h2>Checkout</h2>
      <button onClick={submitOrder}>Place Order</button>
    </div>
  );
}
