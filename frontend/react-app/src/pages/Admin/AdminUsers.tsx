import { useEffect, useState } from "react";
import api from "../../api/axios";
import AdminLayout from "../../layouts/AdminLayout"; // ← مهم جدًا

interface User {
  id: number;
  username: string;
  role: string;
}

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);

  const loadUsers = () => {
    api.get("/users").then((res) => setUsers(res.data));
  };

  useEffect(() => {
    loadUsers();
  }, []);

  const deleteUser = async (id: number) => {
    await api.delete(`/users/${id}`);
    loadUsers();
  };

  const changeRole = async (id: number, newRole: string) => {
    await api.put(`/users/${id}/role`, { role: newRole });
    loadUsers();
  };

  return (
    <AdminLayout>
      <div style={{ padding: "20px" }}>
        <h2>Users Management</h2>

        {users.length === 0 && <p>No users found.</p>}

        {users.map((u) => (
          <div
            key={u.id}
            style={{
              border: "1px solid #ccc",
              padding: "10px",
              borderRadius: "8px",
              marginBottom: "10px",
            }}
          >
            <strong>{u.username}</strong>
            <span style={{ marginLeft: "10px" }}>
              Role: <b>{u.role}</b>
            </span>

            <div style={{ marginTop: "10px" }}>
              <button
                onClick={() => deleteUser(u.id)}
                style={{ marginRight: "10px" }}
              >
                Delete
              </button>

              {u.role !== "Admin" && (
                <button
                  onClick={() => changeRole(u.id, "Admin")}
                  style={{ marginRight: "10px" }}
                >
                  Make Admin
                </button>
              )}

              {u.role !== "User" && (
                <button onClick={() => changeRole(u.id, "User")}>
                  Make User
                </button>
              )}
            </div>
          </div>
        ))}
      </div>
    </AdminLayout>
  );
}
