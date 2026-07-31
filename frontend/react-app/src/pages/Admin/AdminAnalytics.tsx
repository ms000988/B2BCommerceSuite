import { useEffect, useState } from "react";
import api from "../../api/axios";

export default function AdminAnalytics() {
  const [stats, setStats] = useState({
    users: 0,
    products: 0,
    orders: 0,
    totalSales: 0,
    topProducts: [] as { name: string; quantity: number }[],
    lowStock: [] as { name: string; stock: number }[],
  });

  useEffect(() => {
    api.get("/admin/stats").then((res) => setStats(res.data));
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h2>Dashboard Analytics</h2>

      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(200px, 1fr))",
          gap: "20px",
          marginTop: "20px",
        }}
      >
        <div style={card}>
          <h3>Users</h3>
          <p>{stats.users}</p>
        </div>

        <div style={card}>
          <h3>Products</h3>
          <p>{stats.products}</p>
        </div>

        <div style={card}>
          <h3>Orders</h3>
          <p>{stats.orders}</p>
        </div>

        <div style={card}>
          <h3>Total Sales</h3>
          <p>{stats.totalSales}$</p>
        </div>
      </div>

      <h3 style={{ marginTop: "40px" }}>Top Selling Products</h3>
      {stats.topProducts.length === 0 && <p>No data</p>}
      {stats.topProducts.map((p, i) => (
        <div key={i}>
          {p.name} — {p.quantity} sold
        </div>
      ))}

      <h3 style={{ marginTop: "40px" }}>Low Stock Products</h3>
      {stats.lowStock.length === 0 && <p>All good</p>}
      {stats.lowStock.map((p, i) => (
        <div key={i} style={{ color: "red" }}>
          {p.name} — Stock: {p.stock}
        </div>
      ))}
    </div>
  );
}

const card = {
  border: "1px solid #ccc",
  padding: "15px",
  borderRadius: "10px",
  textAlign: "center" as const,
  boxShadow: "0 2px 5px rgba(0,0,0,0.1)",
};
