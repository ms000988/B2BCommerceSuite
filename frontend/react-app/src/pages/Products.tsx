import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { Product } from "../types/Product";
import { CartContext } from "../cart/CartContext";
import { Link,useNavigate } from "react-router-dom";
import ProductCard from "../components/products/ProductCard";

export default function Products() {
  const [products, setProducts] = useState<Product[]>([]);
  const { addToCart } = useContext(CartContext);
  const navigate = useNavigate();
  useEffect(() => {
    api
      .get<Product[]>("/products")
      .then((res) => {
        console.log("Products fetched:", res.data);
        setProducts(res.data);
      })
      .catch((err) => {
        console.error("Failed to fetch products:", err);
      });
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h2 style={{ marginBottom: "20px" }}>Products</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "20px",
        }}
      >
        {/* {products.map((p) => (
          <div
            key={p.id}
            style={{
              border: "1px solid #ddd",
              borderRadius: "10px",
              padding: "15px",
              boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
            }}
          >
            <h3 style={{ marginBottom: "10px" }}>{p.name}</h3>

            <p style={{ color: "#555" }}>{p.description}</p>

            <p style={{ fontWeight: "bold", marginTop: "10px" }}>
              {p.price}$
            </p>

            <div style={{ marginTop: "15px", display: "flex", gap: "10px" }}>
              <button
                onClick={() => addToCart(p)}
                style={{
                  flex: 1,
                  padding: "8px",
                  background: "#007bff",
                  color: "white",
                  border: "none",
                  borderRadius: "5px",
                  cursor: "pointer",
                }}
              >
                Add to Cart
              </button>

              <Link
                to={`/products/${p.id}`}
                style={{
                  flex: 1,
                  padding: "8px",
                  background: "#28a745",
                  color: "white",
                  textAlign: "center",
                  borderRadius: "5px",
                  textDecoration: "none",
                }}
              >
                Details
              </Link>
            </div>
          </div>
        ))} */}
          {products.map((product) => (
    <ProductCard
      key={product.id}
      product={product}
    />
  ))}
      </div>
    </div>
  );
}
