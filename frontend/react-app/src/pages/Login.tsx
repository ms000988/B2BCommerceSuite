import { FormEvent, useContext, useState } from "react";
import api from "../api/axios";
import { AuthContext } from "../auth/AuthContext";
import { useNavigate, Link } from "react-router-dom";
import Layout from "../components/layout/Layout";

export default function Login() {
  const { login } = useContext(AuthContext);
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const submit = async (e: FormEvent) => {
    e.preventDefault();

    setError("");
    setLoading(true);

    try {
      console.log("Submitting login:", {
        username,
        password,
      });

      const res = await api.post("/auth/login", {
        username,
        password,
      });

      console.log("Login response:", res.data);

      login(res.data.token);

      navigate("/");
    } catch (err: any) {
      console.error(err);

      setError(
        err.response?.data ||
          "Invalid username or password"
      );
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
              Log in to Exclusive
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
                type="password"
                placeholder="Password"
                className="w-full border-b pb-3 outline-none"
                value={password}
                onChange={(e) =>
                  setPassword(e.target.value)
                }
                required
              />

              <div className="flex items-center justify-between">

                <button
                  type="submit"
                  disabled={loading}
                  className="bg-red-500 text-white px-12 py-4 rounded-lg disabled:opacity-50"
                >
                  {loading
                    ? "Logging in..."
                    : "Log In"}
                </button>

                <button
                  type="button"
                  className="text-red-500"
                >
                  Forgot Password?
                </button>

              </div>

            </form>

            <p className="mt-8 text-center text-gray-600">
              Don't have an account?{" "}
              <Link
                to="/register"
                className="font-medium underline"
              >
                Sign Up
              </Link>
            </p>

          </div>

        </div>

      </div>
    </Layout>
  );
}