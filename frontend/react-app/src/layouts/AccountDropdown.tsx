import { Link } from "react-router-dom";

interface Props {
  onLogout: () => void;
}

export default function AccountDropdown({ onLogout }: Props) {
  return (
    <div className="absolute right-0 top-12 w-64 rounded-xl bg-black/80 backdrop-blur-md text-white shadow-xl z-50">

      <Link
        to="/profile"
        className="flex items-center gap-3 px-4 py-3 hover:bg-white/10"
      >
        👤 Manage My Account
      </Link>

      <Link
        to="/orders"
        className="flex items-center gap-3 px-4 py-3 hover:bg-white/10"
      >
        📦 My Orders
      </Link>

      <Link
        to="/wishlist"
        className="flex items-center gap-3 px-4 py-3 hover:bg-white/10"
      >
        ❤️ My Wishlist
      </Link>

      <Link
        to="/cancellations"
        className="flex items-center gap-3 px-4 py-3 hover:bg-white/10"
      >
        ❌ My Cancellations
      </Link>

      <button
        onClick={onLogout}
        className="w-full text-left px-4 py-3 hover:bg-white/10"
      >
        🚪 Logout
      </button>

    </div>
  );
}