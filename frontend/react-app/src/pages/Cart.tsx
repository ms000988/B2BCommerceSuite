import { useContext } from "react";
import { CartContext } from "../cart/CartContext";

export default function Cart() {
  const { items, removeFromCart } = useContext(CartContext);

  return (
    <div>
      <h2>Your Cart</h2>
      {items.map((item) => (
        <div key={item.product.id}>
          {item.product.name} x {item.quantity}
          <button onClick={() => removeFromCart(item.product.id)}>Remove</button>
        </div>
      ))}
    </div>
  );
}
