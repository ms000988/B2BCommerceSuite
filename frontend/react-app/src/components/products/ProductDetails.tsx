import { useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import api from "../../api/axios";
import { Product } from "../../types/Product";
import Layout from "../../components/layout/Layout";
import { CartContext } from "../../cart/CartContext";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  const [product, setProduct] = useState<Product | null>(null);

  useEffect(() => {
    api.get(`/products/${id}`)
      .then(res => setProduct(res.data));
  }, [id]);

  if (!product) return <Layout>Loading...</Layout>;

  const oldPrice = product.price * 1.2;

  return (
    <Layout>
      <div className="max-w-6xl mx-auto grid md:grid-cols-2 gap-10">

        <div className="bg-gray-100 h-[400px] rounded-xl" />

        <div>
          <h1 className="text-3xl font-bold">
            {product.name}
          </h1>

          <div className="text-yellow-400 mt-2">
            ★★★★☆ (120 reviews)
          </div>

          <div className="mt-4 text-2xl font-bold text-red-500">
            ${product.price}
          </div>

          <div className="line-through text-gray-400">
            ${oldPrice}
          </div>

          <p className="mt-6 text-gray-600">
            {product.description}
          </p>

          <button
            onClick={() => addToCart(product)}
            className="mt-6 bg-black text-white px-6 py-3 rounded"
          >
            Add to Cart
          </button>
        </div>

      </div>
    </Layout>
  );
}