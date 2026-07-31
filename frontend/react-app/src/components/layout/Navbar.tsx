import { Link, useNavigate } from "react-router-dom";
import { useContext, useState } from "react";
import { AuthContext } from "../../auth/AuthContext";
import { CartContext } from "../../cart/CartContext";
import AccountDropdown from "../../layouts/AccountDropdown";
import {
  FiHeart,
  FiShoppingCart,
  FiSearch
} from "react-icons/fi";

export default function Navbar() {
  const { user, logout } = useContext(AuthContext);
  const { cart } = useContext(CartContext);

  const navigate = useNavigate();

  const [showAccount, setShowAccount] = useState(false);

  const handleLogout = () => {
    logout();
    navigate("/login");
  };


  return (
    <>

      {/* MAIN NAVBAR */}
      <header className="border-b bg-white">
        <div className="max-w-7xl mx-auto px-4 h-20 flex items-center justify-between">

          {/* LOGO */}
          <Link
            to="/"
            className="text-2xl font-bold"
          >
            Exclusive
          </Link>

          {/* NAVIGATION */}
          <nav className="hidden md:flex items-center gap-8">
            <Link to="/" className="hover:text-red-500">
              Home
            </Link>

            <Link to="/products" className="hover:text-red-500">
              Shop
            </Link>

            <Link to="/contact" className="hover:text-red-500">
              Contact
            </Link>

            <Link to="/about" className="hover:text-red-500">
              About
            </Link>
          </nav>

          {/* RIGHT SIDE */}
          <div className="flex items-center gap-4">

            {/* SEARCH */}
            <div className="hidden lg:flex items-center bg-gray-100 px-4 py-2 rounded-lg">
              <input
                type="text"
                placeholder="What are you looking for?"
                className="bg-transparent outline-none w-56"
              />
            </div>

            {/* WISHLIST */}
            <Link
              to="/wishlist"
              className="text-xl hover:text-red-500"
            >
              ❤️
            </Link>

            {/* CART */}
            <Link
              to="/cart"
              className="relative text-xl hover:text-red-500"
            >
              🛒

              {cart.length > 0 && (
                <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs w-5 h-5 rounded-full flex items-center justify-center">
                  {cart.length}
                </span>
              )}
            </Link>

            {/* AUTH */}
            {!user ? (
              <div className="flex items-center gap-4">

                <Link
                  to="/login"
                  className="hover:text-red-500"
                >
                  Login
                </Link>

                <Link
                  to="/register"
                  className="bg-red-500 text-white px-4 py-2 rounded-lg"
                >
                  Sign Up
                </Link>

              </div>
            ) : (
              <div className="relative">

                <button
                  onClick={() => setShowAccount(!showAccount)}
                  className="w-10 h-10 rounded-full bg-red-500 text-white flex items-center justify-center font-semibold"
                >
                  {user.username.charAt(0).toUpperCase()}
                </button>

                {showAccount && (
                  <AccountDropdown
                    onLogout={handleLogout}
                  />
                )}

              </div>
            )}
          </div>
        </div>
      </header>
    </>
  );
}