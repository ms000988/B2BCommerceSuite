import Layout from "../components/layout/Layout";
import ProductCard from "../components/products/ProductCard";
import { Product } from "../types/Product";
import { useState } from "react";

export default function Wishlist() {
  const [wishlist, setWishlist] = useState<Product[]>([
    {
      id: 1,
      name: "Laptop Pro 15",
      description: "High-end laptop",
      price: 1500,
      stock: 10,
      imageUrl: "https://picsum.photos/400?1",
      quantity: 1,
    },
    {
      id: 2,
      name: "Gaming Mouse",
      description: "RGB Gaming Mouse",
      price: 80,
      stock: 20,
      imageUrl: "https://picsum.photos/400?2",
      quantity: 1,
    },
  ]);

  const removeItem = (id: number) => {
    setWishlist((items) =>
      items.filter((x) => x.id !== id)
    );
  };

  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-10">

        {/* Breadcrumb */}
        <div className="text-sm text-gray-500 mb-8">
          Home / Wishlist
        </div>

        {/* Header */}
        <div className="flex justify-between items-center mb-8">
          <h1 className="text-3xl font-semibold">
            Wishlist ({wishlist.length})
          </h1>

          <button className="border px-6 py-3 rounded-lg hover:bg-gray-100">
            Move All To Cart
          </button>
        </div>

        {/* Wishlist Products */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

          {wishlist.map((product) => (
            <div
              key={product.id}
              className="border rounded-xl overflow-hidden bg-white shadow-sm"
            >
              <div className="relative">

                <img
                  src={
                    product.imageUrl ||
                    "https://picsum.photos/400"
                  }
                  alt={product.name}
                  className="w-full h-60 object-cover"
                />

                <button
                  onClick={() => removeItem(product.id)}
                  className="absolute top-3 right-3 bg-white rounded-full p-2 shadow"
                >
                  🗑
                </button>
              </div>

              <div className="p-4">

                <h3 className="font-medium">
                  {product.name}
                </h3>

                <p className="text-red-500 font-semibold mt-2">
                  ${product.price}
                </p>

                <button
                  className="mt-4 w-full bg-black text-white py-3 rounded-lg"
                >
                  Add To Cart
                </button>

              </div>
            </div>
          ))}

        </div>

        {/* Just For You */}
        <div className="mt-20">

          <div className="flex justify-between items-center mb-8">

            <div className="flex items-center gap-3">
              <div className="w-4 h-8 bg-red-500 rounded" />
              <h2 className="text-2xl font-semibold">
                Just For You
              </h2>
            </div>

            <button className="border px-6 py-3 rounded-lg">
              See All
            </button>

          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">

            <ProductCard
              product={{
                id: 10,
                name: "Mechanical Keyboard",
                description: "RGB keyboard",
                price: 120,
                stock: 15,
                quantity: 1,
                imageUrl: "https://picsum.photos/400?10",
              }}
            />

            <ProductCard
              product={{
                id: 11,
                name: "Gaming Headset",
                description: "7.1 Surround",
                price: 99,
                stock: 20,
                quantity: 1,
                imageUrl: "https://picsum.photos/400?11",
              }}
            />

            <ProductCard
              product={{
                id: 12,
                name: "4K Monitor",
                description: "Ultra HD",
                price: 450,
                stock: 8,
                quantity: 1,
                imageUrl: "https://picsum.photos/400?12",
              }}
            />

            <ProductCard
              product={{
                id: 13,
                name: "Wireless Charger",
                description: "Fast Charging",
                price: 40,
                stock: 40,
                quantity: 1,
                imageUrl: "https://picsum.photos/400?13",
              }}
            />

          </div>
        </div>

      </div>
    </Layout>
  );
}