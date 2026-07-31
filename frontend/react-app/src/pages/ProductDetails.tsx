import { useNavigate, useParams } from "react-router-dom";
import { useEffect, useState, useContext } from "react";
import api from "../api/axios";
import { Product } from "../types/Product";
import { CartContext } from "../cart/CartContext";
import Layout from "../components/layout/Layout";
import ProductCard from "../components/products/ProductCard";
import { parseJsonArray } from "../utils/productHelpers";

export default function ProductDetails() {
  const { id } = useParams();
  const { addToCart } = useContext(CartContext);

  // =====================
  // STATE
  // =====================
  const [product, setProduct] = useState<Product | null>(null);
  const [quantity, setQuantity] = useState(1);
  const [related, setRelated] = useState<Product[]>([]);
  const [selectedImage, setSelectedImage] = useState("");
  const [selectedSize, setSelectedSize] = useState("");
  const [selectedColor, setSelectedColor] = useState("");
  const navigate = useNavigate();

  // =====================
  // FETCH PRODUCT
  // =====================
  useEffect(() => {
    api
      .get(`/products/${id}`)
      .then((res) => {
        setProduct(res.data);

        const img =
          res.data.imageUrl || "https://picsum.photos/600";

        setSelectedImage(img);
      })
      .catch((err) => console.error("Product fetch failed:", err));
  }, [id]);

  // =====================
  // FETCH RELATED PRODUCTS
  // =====================
  useEffect(() => {
    if (!product) return;

    api
      .get<Product[]>("/products")
      .then((res) => {
        const filtered = res.data
          .filter((p) => p.id !== product.id)
          .slice(0, 4);

        setRelated(filtered);
      })
      .catch((err) =>
        console.error("Related fetch failed:", err)
      );
  }, [product]);

  // =====================
  // LOADING STATE
  // =====================
  if (!product) {
    return (
      <Layout>
        <div className="max-w-6xl mx-auto p-8">
          Loading product...
        </div>
      </Layout>
    );
  }

  // =====================
  // PARSE VARIANTS
  // =====================
  const images =
    parseJsonArray(product.imagesJson).length > 0
      ? parseJsonArray(product.imagesJson)
      : product.imageUrl
      ? [product.imageUrl]
      : [];

  const colors = parseJsonArray(product.colorsJson);
  const sizes = parseJsonArray(product.sizesJson);

  // =====================
  // UI
  // =====================
  return (
    <Layout>
      <div className="max-w-7xl mx-auto px-4 py-8 space-y-16">

        {/* Breadcrumb */}
        <div className="text-sm text-gray-500">
          Home / Products / {product.name}
        </div>

        {/* MAIN SECTION */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">

          {/* IMAGE GALLERY */}
          <div className="flex gap-4">

            {/* thumbnails */}
            <div className="flex flex-col gap-3">
              {images.map((img, i) => (
                <img
                  key={i}
                  src={img}
                  onClick={() => setSelectedImage(img)}
                  className={`w-20 h-20 object-cover rounded-lg border cursor-pointer ${
                    selectedImage === img
                      ? "border-black"
                      : ""
                  }`}
                />
              ))}
            </div>

            {/* main image */}
            <div className="flex-1 bg-gray-100 rounded-xl p-6">
              <img
                src={selectedImage}
                className="w-full h-[450px] object-contain"
              />
            </div>
          </div>

          {/* PRODUCT INFO */}
          <div>

            {/* name */}
            <h1 className="text-3xl font-semibold">
              {product.name}
            </h1>

            {/* rating */}
            <div className="flex items-center gap-4 mt-3">
              <span>⭐⭐⭐⭐⭐</span>
              <span className="text-gray-500">
                (150 Reviews)
              </span>
              <span className="text-green-600 font-medium">
                In Stock
              </span>
            </div>

            {/* price */}
            <div className="text-3xl font-semibold mt-4">
              ${product.price}
            </div>

            {/* description */}
            <p className="text-gray-600 mt-6">
              {product.description}
            </p>

            <hr className="my-6" />

            {/* COLORS */}
            {colors.length > 0 && (
              <div className="mt-4">
                <h3 className="font-medium mb-2">
                  Colours:
                </h3>

                <div className="flex gap-2">
                  {colors.map((color) => (
                    <button
                      key={color}
                      onClick={() =>
                        setSelectedColor(color)
                      }
                      style={{ backgroundColor: color }}
                      className={`w-6 h-6 rounded-full border ${
                        selectedColor === color
                          ? "ring-2 ring-black"
                          : ""
                      }`}
                    />
                  ))}
                </div>
              </div>
            )}

            {/* SIZES */}
            {sizes.length > 0 && (
              <div className="mt-6">
                <h3 className="font-medium mb-2">
                  Size:
                </h3>

                <div className="flex gap-2">
                  {sizes.map((size) => (
                    <button
                      key={size}
                      onClick={() =>
                        setSelectedSize(size)
                      }
                      className={`border px-4 py-2 rounded ${
                        selectedSize === size
                          ? "bg-black text-white"
                          : ""
                      }`}
                    >
                      {size}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {/* QUANTITY */}
            <div className="mt-6 flex items-center gap-4">
              <button
                className="border px-4 py-2"
                onClick={() =>
                  setQuantity((q) =>
                    Math.max(1, q - 1)
                  )
                }
              >
                -
              </button>

              <span className="text-xl">
                {quantity}
              </span>

              <button
                className="border px-4 py-2"
                onClick={() => setQuantity((q) => q + 1)}
              >
                +
              </button>
            </div>

            {/* ACTIONS */}
            <div className="flex gap-4 mt-6">
              <button
                onClick={() =>
                  addToCart({
                    ...product,
                    quantity,
                    selectedSize,
                    selectedColor,
                  })
                }
                className="bg-red-500 text-white px-8 py-3 rounded-lg"
              >
                Add To Cart
              </button>

             <button
  onClick={() => navigate("/checkout")}
  className="bg-black text-white px-8 py-3 rounded-lg"
>
  Buy Now
</button>
            </div>

            {/* STOCK */}
            <p className="mt-4 text-gray-500">
              Available: {product.stock}
            </p>

            {/* DELIVERY BOX */}
            <div className="border rounded-xl mt-8">
              <div className="p-4 border-b">
                <h3 className="font-semibold">
                  Free Delivery
                </h3>
                <p className="text-sm text-gray-500">
                  Enter postal code for delivery
                  availability
                </p>
              </div>

              <div className="p-4">
                <h3 className="font-semibold">
                  Return Delivery
                </h3>
                <p className="text-sm text-gray-500">
                  30 Days Free Returns
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* RELATED PRODUCTS */}
        <div>
          <h2 className="text-2xl font-semibold mb-6">
            Related Products
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
            {related.map((p) => (
              <ProductCard
                key={p.id}
                product={p}
              />
            ))}
          </div>
        </div>

      </div>
    </Layout>
  );
}