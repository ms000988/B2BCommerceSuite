import { FormEvent, useContext, useState } from "react";
import api from "../api/axios";
import { AuthContext } from "../auth/AuthContext";

export default function Login() {
  const { login } = useContext(AuthContext);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();

    try {
      const res = await api.post("/auth/login", { username, password });

      // خزّن التوكين داخل AuthContext
      login(res.data.token);

      // انتظر تحديث user ثم نفّذ redirect
      setTimeout(() => {
        window.location.href = "/";
      }, 50);

    } catch (err: any) {
      alert(err.response?.data || "Login failed");
    }
  };

  return (
    <form onSubmit={submit}>
      <h2>Login</h2>

      <input
        placeholder="Username"
        value={username}
        onChange={(e) => setUsername(e.target.value)}
      />

      <input
        placeholder="Password"
        type="password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
      />

      <button type="submit">Login</button>
    </form>
  );
}
