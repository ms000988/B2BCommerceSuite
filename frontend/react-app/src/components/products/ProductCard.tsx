// src/components/products/ProductCard.tsx

import { Product } from "../../types/Product";
import { Link } from "react-router-dom";

interface ProductCardProps {
  product: Product;
  onAddToCart?: (product: Product) => void;
}

export default function ProductCard({
  product,
  onAddToCart,
}: ProductCardProps) {
  return (
    <div className="border rounded-xl p-4 shadow-sm hover:shadow-md transition">
      <Link to={`/products/${product.id}`}>
        <div className="bg-gray-100 h-48 rounded-lg overflow-hidden">
          {product.imageUrl ? (
            <img
              src={product.imageUrl || "https://picsum.photos/300/200"}
              alt={product.name}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="flex items-center justify-center h-full">
              No Image
            </div>
          )}
        </div>

        <h3 className="mt-4 font-semibold">{product.name}</h3>

        <p className="text-sm text-gray-500 mt-2 line-clamp-2">
          {product.description}
        </p>
      </Link>

      <div className="mt-4 flex items-center justify-between">
        <span className="font-bold text-primary">
          ${product.price}
        </span>

        {onAddToCart && (
          <button
            onClick={() => onAddToCart(product)}
            className="bg-black text-white px-3 py-2 rounded-md"
          >
            Add
          </button>
        )}
      </div>
    </div>
  );
}