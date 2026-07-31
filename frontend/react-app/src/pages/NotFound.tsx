import { Link } from "react-router-dom";
import Layout from "../components/layout/Layout";

export default function NotFound() {
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-20">

        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-12">
          Home / 404 Error
        </div>

        {/* Content */}
        <div className="flex flex-col items-center justify-center text-center">

          <h1 className="text-[120px] md:text-[180px] font-bold leading-none">
            404
          </h1>

          <h2 className="text-3xl font-semibold mt-6">
            Page Not Found
          </h2>

          <p className="text-gray-500 mt-4 max-w-lg">
            Sorry, we can't find the page you're looking for.
            The page may have been removed, renamed,
            or is temporarily unavailable.
          </p>

          <Link
            to="/"
            className="mt-10 bg-red-500 hover:bg-red-600 text-white px-10 py-4 rounded-lg transition"
          >
            Back To Home
          </Link>

        </div>
      </div>
    </Layout>
  );
}