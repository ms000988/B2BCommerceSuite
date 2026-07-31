
import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Product } from "../../types/Product";
import AdminLayout from "../../layouts/AdminLayout";

export default function AdminDashboard() {
  const [products, setProducts] = useState<Product[]>([]);
  const [name, setName] = useState("");
  const [price, setPrice] = useState<number>(0);
  const [description, setDescription] = useState("");
  const [stock, setStock] = useState<number>(0);

  const loadProducts = () => {
    api.get<Product[]>("/products").then((res) => setProducts(res.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const addProduct = async (e: React.FormEvent) => {
    e.preventDefault();
    await api.post("/products", { name, price, description, stock });
    setName("");
    setPrice(0);
    setDescription("");
    setStock(0);
    loadProducts();
  };

  const deleteProduct = async (id: number) => {
    await api.delete(`/products/${id}`);
    loadProducts();
  };

  return (
      <AdminLayout>
    <div style={{ padding: "20px" }}>
      <h2>Admin Dashboard</h2>

      <h3>Add Product</h3>
      <form
        onSubmit={addProduct}
        style={{ display: "flex", flexDirection: "column", gap: "8px", maxWidth: "300px" }}
      >
        <input
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          placeholder="Price"
          type="number"
          value={price}
          onChange={(e) => setPrice(Number(e.target.value))}
          required
        />
        <input
          placeholder="Description"
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          required
        />
        <input
          placeholder="Stock"
          type="number"
          value={stock}
          onChange={(e) => setStock(Number(e.target.value))}
          required
        />
        <button type="submit">Add</button>
      </form>

      <h3 style={{ marginTop: "30px" }}>Products</h3>
      {products.map((p) => (
          <div key={p.id} style={{ marginBottom: "8px" }}>
            <strong>{p.name}</strong> — {p.price}$ (Stock: {p.stock})
                
            <a href={`/admin/products/${p.id}`} style={{ marginLeft: "10px" }}>
              <button>Edit</button>
            </a>
                
            <button
              onClick={() => deleteProduct(p.id)}
              style={{ marginLeft: "10px" }}
            >
              Delete
            </button>
          </div>
      ))}
    </div>
    </AdminLayout>
  );
}
