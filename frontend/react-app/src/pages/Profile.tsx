import { useEffect, useState } from "react";
import Layout from "../components/layout/Layout";
import { Link } from "react-router-dom";
import api from "../api/axios";

type User = {
  id: number;
  username: string;
  email: string;
  role: string;
  address: string;
  first_name: string;
  last_name: string;
};

const emptyUser: User = {
  id: 0,
  username: "",
  email: "",
  role: "",
  address: "",
  first_name: "",
  last_name: "",
};

export default function Profile() {
  const [user, setUser] = useState<User>(emptyUser);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  // Load user from API
  useEffect(() => {
    const loadProfile = async () => {
      try {
        const res = await api.get("/Users/me");
        const data = res.data;

        setUser({
          id: data.id,
          username: data.username,
          email: data.email,
          role: data.role,
          address: data.address || "",
          first_name: data.firstNname || "",
          last_name: data.lastname || "",
        });
        console.log("User data loaded:", data);
      } catch (err) {
        console.error("Failed to load profile:", err);
        setUser(emptyUser);
        setError("Could not load your profile information.");
      } finally {
        setLoading(false);
      }
    };

    loadProfile();
  }, []);

  // Update profile
  const handleSave = async () => {
    console.log("user: ", user);
    const body = {
      id: user.id,
      firstName: user.first_name,
      lastName: user.last_name,
      address: user.address,
    };

    try {
      await api.put("/Users/update-profile", body);
      alert("Profile updated successfully");
    } catch (err) {
      console.error("Failed to update profile:", err);
      alert("Failed to update profile");
    }
  };

  if (loading) {
    return (
      <Layout>
        <div className="p-10 text-center">Loading...</div>
      </Layout>
    );
  }

  if (error) {
    return (
      <Layout>
        <div className="p-10 text-center text-red-500">{error}</div>
      </Layout>
    );
  }

  return (
    <Layout>
      <div className="w-full bg-white py-10">

        <div className="max-w-6xl mx-auto flex gap-10 px-6">

          {/* LEFT SIDEBAR */}
          <div className="w-1/4 space-y-10">
            <div>
              <h2 className="text-lg font-medium">Manage My Account</h2>
              <div className="mt-4 flex flex-col gap-3 text-gray-600">
                <Link to="/profile" className="text-red-500 font-medium">
                  My Profile
                </Link>
                <p className="opacity-50">Address Book</p>
                <p className="opacity-50">My Payment Options</p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium">My Orders</h2>
              <div className="mt-4 flex flex-col gap-3 text-gray-600">
                <p className="opacity-50">My Returns</p>
                <p className="opacity-50">My Cancellations</p>
              </div>
            </div>

            <div>
              <h2 className="text-lg font-medium">My Wishlist</h2>
            </div>
          </div>

          {/* RIGHT CONTENT */}
          <div className="w-3/4 bg-white shadow-md rounded-lg p-10 space-y-10">

            <h1 className="text-2xl font-semibold text-red-500">
              Edit Your Profile
            </h1>

            {/* FORM GRID */}
            <div className="grid grid-cols-2 gap-10">

              {/* First Name */}
              <div className="flex flex-col gap-2">
                <label className="text-gray-700">First Name</label>
                <input
                  type="text"
                  value={user.first_name}
                  onChange={(e) =>
                    setUser({ ...user, first_name: e.target.value })
                  }
                  className="bg-gray-100 px-4 py-3 rounded-md"
                />
              </div>

              {/* Last Name */}
              <div className="flex flex-col gap-2">
                <label className="text-gray-700">Last Name</label>
                <input
                  type="text"
                  value={user.last_name}
                  onChange={(e) =>
                    setUser({ ...user, last_name: e.target.value })
                  }
                  className="bg-gray-100 px-4 py-3 rounded-md"
                />
              </div>

              {/* Email */}
              <div className="flex flex-col gap-2">
                <label className="text-gray-700">Email</label>
                <input
                  type="email"
                  value={user.email}
                  disabled
                  className="bg-gray-100 px-4 py-3 rounded-md"
                />
              </div>

              {/* Address */}
              <div className="flex flex-col gap-2">
                <label className="text-gray-700">Address</label>
                <input
                  type="text"
                  value={user.address}
                  onChange={(e) =>
                    setUser({ ...user, address: e.target.value })
                  }
                  className="bg-gray-100 px-4 py-3 rounded-md"
                />
              </div>
               <div>
            <p className="text-gray-500">User ID</p>
            <p className="font-semibold">{user.id}</p>
          </div>

            </div>

            {/* BUTTONS */}
            <div className="flex justify-end gap-6 pt-4">
              <button className="text-gray-700">Cancel</button>
              <button
                onClick={handleSave}
                className="bg-red-500 text-white px-10 py-3 rounded-md"
              >
                Save Changes
              </button>
            </div>

          </div>

        </div>
      </div>
    </Layout>
  );
}
