import { useEffect, useState } from "react";
import api from "../../api/axios";
import { User } from "../../types/user";

export default function AdminUsers() {
  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    api.get<User[]>("/admin/users").then((res) => setUsers(res.data));
  }, []);

  return (
    <div>
      <h2>Admin Users</h2>

      {users.map((u) => (
        <div key={u.id}>
          {u.username} — {u.email} — {u.role}
        </div>
      ))}
    </div>
  );
}
