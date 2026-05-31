import { useEffect, useState } from "react";
import api from "../../api/axios";

interface Summary {
  totalUsers: number;
  totalProducts: number;
  totalOrders: number;
  totalRevenue: number;
}

export default function AdminDashboard() {
  const [summary, setSummary] = useState<Summary | null>(null);

  useEffect(() => {
    api.get<Summary>("/admin/analytics/summary").then((res) => setSummary(res.data));
  }, []);

  if (!summary) return <p>Loading...</p>;

  return (
    <div>
      <h2>Admin Dashboard</h2>
      <p>Total Users: {summary.totalUsers}</p>
      <p>Total Products: {summary.totalProducts}</p>
      <p>Total Orders: {summary.totalOrders}</p>
      <p>Total Revenue: {summary.totalRevenue}$</p>
    </div>
  );
}
