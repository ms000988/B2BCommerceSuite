import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Product } from "../../types/Product";

export default function AdminProducts() {
  const [products, setProducts] = useState<Product[]>([]);
  const [editing, setEditing] = useState<Product | null>(null);
  const [form, setForm] = useState({
    name: "",
    description: "",
    price: 0,
    stock: 0,
  });

  const loadProducts = () => {
    api.get<Product[]>("/admin/products").then((res) => setProducts(res.data));
  };

  useEffect(() => {
    loadProducts();
  }, []);

  const handleSubmit = async () => {
    if (editing) {
      await api.put(`/admin/products/${editing.id}`, form);
    } else {
      await api.post("/admin/products", form);
    }
    setForm({ name: "", description: "", price: 0, stock: 0 });
    setEditing(null);
    loadProducts();
  };

  const handleEdit = (p: Product) => {
    setEditing(p);
    setForm({
      name: p.name,
      description: p.description,
      price: p.price,
      stock: p.stock,
    });
  };

  const handleDelete = async (id: number) => {
    await api.delete(`/admin/products/${id}`);
    loadProducts();
  };

  return (
    <div>
      <h2>Admin Products</h2>

      {/* FORM */}
      <div style={{ marginBottom: "20px" }}>
        <h3>{editing ? "Edit Product" : "Create Product"}</h3>

        <input
          placeholder="Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />

        <input
          type="number"
          placeholder="Price"
          value={form.price}
          onChange={(e) => setForm({ ...form, price: Number(e.target.value) })}
        />

        <input
          type="number"
          placeholder="Stock"
          value={form.stock}
          onChange={(e) => setForm({ ...form, stock: Number(e.target.value) })}
        />

        <button onClick={handleSubmit}>
          {editing ? "Update" : "Create"}
        </button>

        {editing && (
          <button onClick={() => setEditing(null)}>Cancel</button>
        )}
      </div>

      {/* LIST */}
      <div>
        {products.map((p) => (
          <div key={p.id} style={{ marginBottom: "10px" }}>
            <strong>{p.name}</strong> — {p.price}$ ({p.stock} in stock)
            <button onClick={() => handleEdit(p)}>Edit</button>
            <button onClick={() => handleDelete(p.id)}>Delete</button>
          </div>
        ))}
      </div>
    </div>
  );
}
