export default function Footer() {
  return (
    <footer className="bg-black text-white mt-20">

      <div className="max-w-7xl mx-auto px-4 py-16 grid grid-cols-1 md:grid-cols-5 gap-8">

        <div>
          <h3 className="text-xl font-bold mb-4">
            Exclusive
          </h3>

          <p className="text-gray-400">
            Get 10% off your first order
          </p>
        </div>

        <div>
          <h4 className="font-semibold mb-4">
            Support
          </h4>

          <ul className="space-y-2 text-gray-400">
            <li>support@shop.com</li>
            <li>+46 70 123 45 67</li>
            <li>Gothenburg, Sweden</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">
            Account
          </h4>

          <ul className="space-y-2 text-gray-400">
            <li>My Account</li>
            <li>Orders</li>
            <li>Wishlist</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">
            Quick Links
          </h4>

          <ul className="space-y-2 text-gray-400">
            <li>Privacy Policy</li>
            <li>Terms of Use</li>
            <li>FAQ</li>
          </ul>
        </div>

        <div>
          <h4 className="font-semibold mb-4">
            Newsletter
          </h4>

          <input
            placeholder="Your email"
            className="w-full p-2 rounded text-black"
          />
        </div>

      </div>

      <div className="border-t border-gray-800 py-6 text-center text-gray-500">
        © 2026 Exclusive. All rights reserved.
      </div>

    </footer>
  );
}