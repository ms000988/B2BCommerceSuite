import { FormEvent, useState,useContext } from "react";
import { AuthContext } from "../auth/AuthContext";
import { Link, useNavigate } from "react-router-dom";
import Layout from "../components/layout/Layout";
import api from "../api/axios";
import Login from "./Login";

export default function Register() {
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const { login } = useContext(AuthContext);
  const submit = async (e: FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      const payload = {
        username,
        email,
        password,
      };

      console.log("Register payload:", payload);

      await api.post("/auth/register", payload);

          // 2. Immediately login
    const loginRes = await api.post("/auth/login", {
      username,
      password,
    });

    // 3. Save auth state
    login(loginRes.data.token);

    // 4. Go to home
    navigate("/");
  } catch (err: any) {
    console.error(err);
    setError(err.response?.data || "Registration failed");
  } finally {
      setLoading(false);
    }
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto py-16 px-4">

        <div className="grid md:grid-cols-2 gap-16 items-center">

          {/* Left Image */}
          <div className="hidden md:block">
            <img
              src="https://images.unsplash.com/photo-1523275335684-37898b6baf30"
              alt="Shopping"
              className="rounded-xl w-full"
            />
          </div>

          {/* Form */}
          <div className="max-w-md">

            <h1 className="text-4xl font-semibold mb-2">
              Create an account
            </h1>

            <p className="text-gray-500 mb-8">
              Enter your details below
            </p>

            {error && (
              <div className="mb-4 text-red-500">
                {error}
              </div>
            )}

            <form
              onSubmit={submit}
              className="space-y-6"
            >

              <input
                type="text"
                placeholder="Username"
                className="w-full border-b pb-3 outline-none"
                value={username}
                onChange={(e) =>
                  setUsername(e.target.value)
                }
                required
              />

              <input
                type="email"
                placeholder="Email"
                className="w-full border-b pb-3 outline-none"
                value={email}
                onChange={(e) =>
                  setEmail(e.target.value)
                }
                required
              />

              <input
                type="password"
                placeholder="Password"
                className="w-full border-b pb-3 outline-none"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

              <button
                type="submit"
                disabled={loading}
                className="w-full bg-red-500 text-white py-4 rounded-lg disabled:opacity-50"
              >
                {loading
                  ? "Creating..."
                  : "Create Account"}
              </button>

              <button
                type="button"
                className="w-full border py-4 rounded-lg flex justify-center items-center gap-3"
              >
                🔍 Sign up with Google
              </button>

            </form>

            <p className="mt-8 text-center text-gray-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-medium underline"
              >
                Log in
              </Link>
            </p>

          </div>

        </div>

      </div>
    </Layout>
  );
}