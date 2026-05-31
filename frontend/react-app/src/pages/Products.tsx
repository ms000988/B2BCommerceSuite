import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { Product } from "../types/Product";
import { CartContext } from "../cart/CartContext";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useContext(CartContext);

  useEffect(() => {
    api.get<Product[]>("/products").then((res) => setProducts(res.data));
  }, []);

  return (
    <div>
      <h2>Products</h2>
      {products.map((p) => (
        <div key={p.id}>
          <strong>{p.name}</strong> - {p.price}$
          <button onClick={() => addToCart(p)}>Add to Cart</button>
        </div>
      ))}
    </div>
  );
}
