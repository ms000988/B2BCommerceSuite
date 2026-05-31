import { useEffect, useState } from "react";
import api from "../../api/axios";
import { Order } from "../../types/Order";

export default function AdminOrders() {
  const [orders, setOrders] = useState<Order[]>([]);

  useEffect(() => {
    api.get<Order[]>("/admin/orders").then((res) => setOrders(res.data));
  }, []);

  return (
    <div>
      <h2>Admin Orders</h2>

      {orders.map((o) => (
        <div key={o.id} style={{ marginBottom: "20px" }}>
          <h4>Order #{o.id}</h4>
          <p>Date: {new Date(o.createdAt).toLocaleString()}</p>
          <p>Total: {o.total}$</p>

          <ul>
            {o.items.map((i) => (
              <li key={i.id}>
                {i.product?.name} — {i.quantity} × {i.unitPrice}$
              </li>
            ))}
          </ul>
        </div>
      ))}
    </div>
  );
}
