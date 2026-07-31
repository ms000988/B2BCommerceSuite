import Layout from "../components/layout/Layout";
import { useEffect, useState } from "react";
import api from "../api/axios";
import ProductCard from "../components/products/ProductCard";
import { Product } from "../types/Product";
import TopBanner from "../components/layout/TopBanner";

import { Swiper, SwiperSlide } from "swiper/react";
// import "swiper/css";
function enrich(p: Product): Product {
  return {
    ...p,
    oldPrice: Math.round(p.price * 1.25),
    rating: Math.round(3 + Math.random() * 2),
    reviewCount: Math.floor(Math.random() * 300),
    discount: 20,
  };
}


export default function Home() {
  const [products, setProducts] = useState<Product[]>([]);
  const [saleEndDate, setSaleEndDate] = useState<Date | null>(null);

  useEffect(() => {
    api.get("/products")
      .then(res => setProducts(res.data.map(enrich)))
      .catch(err => console.error(err));
  }, []);

useEffect(() => {
  api.get("/sales/active")
    .then(res => {
      const date = new Date(res.data.endDate);
      setSaleEndDate(date);
    })
    .catch(console.error);
}, []);

const [timeLeft, setTimeLeft] = useState({
  days: 0,
  hours: 0,
  minutes: 0,
  seconds: 0,
});
useEffect(() => {
  if (!saleEndDate) return;

  const timer = setInterval(() => {
    const now = Date.now();
    const distance = saleEndDate.getTime() - now;

    if (distance <= 0) {
      clearInterval(timer);
      setTimeLeft({ days: 0, hours: 0, minutes: 0, seconds: 0 });
      return;
    }

    setTimeLeft({
      days: Math.floor(distance / (1000 * 60 * 60 * 24)),
      hours: Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60)),
      minutes: Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60)),
      seconds: Math.floor((distance % (1000 * 60)) / 1000),
    });
  }, 1000);

  return () => clearInterval(timer);
}, [saleEndDate]);
  return (
    <Layout>
      <div className="space-y-20">

        {/* TOP SALE BANNER */}
         <TopBanner />


        <div className="max-w-7xl mx-auto px-4">

          {/* HERO */}
          <section className="grid lg:grid-cols-4 gap-8">

            <div className="border-r pr-6">
              <ul className="space-y-4 font-medium">
                <li>Woman's Fashion</li>
                <li>Men's Fashion</li>
                <li>Electronics</li>
                <li>Home & Lifestyle</li>
                <li>Medicine</li>
                <li>Sports & Outdoor</li>
                <li>Groceries & Pets</li>
                <li>Health & Beauty</li>
              </ul>
            </div>

            <div className="lg:col-span-3 bg-black rounded-2xl text-white p-10 flex justify-between items-center">
              <div>
                <p className="text-gray-400">
                  iPhone 14 Series
                </p>

                <h1 className="text-5xl font-bold mt-4">
                  Up to 10% Off Voucher
                </h1>

                <button className="mt-6 underline">
                  Shop Now →
                </button>
              </div>

              <div className="hidden md:block">
                <img
                  src="https://images.unsplash.com/photo-1592750475338-74b7b21085ab"
                  alt=""
                  className="h-72 object-contain"
                />
              </div>
            </div>

          </section>

          {/* FLASH SALES */}
          <section className="mt-20">

            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-red-500 font-semibold">
                  Today's
                </p>

                <h2 className="text-4xl font-bold">
                  Flash Sales
                </h2>
              </div>

              <div className="flex gap-6 text-center">
                <div>
                  <p className="text-xs">Days</p>
                  <p className="font-bold text-2xl">
                  {String(timeLeft.days).padStart(2, "0")}
                </p>
                </div>

                <div>
                  <p className="text-xs">Hours</p>
                  <p className="font-bold text-2xl">
                    {String(timeLeft.hours).padStart(2, "0")}
                  </p>
                </div>

                <div>
                  <p className="text-xs">Minutes</p>
                  <p className="font-bold text-2xl">
                    {String(timeLeft.minutes).padStart(2, "0")}
                  </p>
                </div>

                <div>
                  <p className="text-xs">Seconds</p>
                  <p className="font-bold text-2xl">
                    {String(timeLeft.seconds).padStart(2, "0")}
                  </p>
                </div>
              </div>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {products.slice(0, 4).map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>

          </section>

          {/* CATEGORIES */}
          <section className="mt-20">

            <p className="text-red-500 font-semibold">
              Categories
            </p>

            <h2 className="text-4xl font-bold mb-8">
              Browse By Category
            </h2>

            <div className="grid grid-cols-2 md:grid-cols-6 gap-4">

              {[
                "Phones",
                "Computers",
                "SmartWatch",
                "Camera",
                "Headphones",
                "Gaming"
              ].map(cat => (
                <div
                  key={cat}
                  className="border rounded-xl py-8 text-center hover:bg-red-500 hover:text-white transition cursor-pointer"
                >
                  {cat}
                </div>
              ))}

            </div>

          </section>

          {/* BEST SELLERS */}
          <section className="mt-20">

            <div className="flex justify-between items-center mb-8">
              <div>
                <p className="text-red-500 font-semibold">
                  This Month
                </p>

                <h2 className="text-4xl font-bold">
                  Best Selling Products
                </h2>
              </div>

              <button className="bg-red-500 text-white px-6 py-3 rounded">
                View All
              </button>
            </div>

            <div className="grid md:grid-cols-4 gap-6">
              {products.slice(0, 4).map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}
            </div>

          </section>

          {/* MUSIC BANNER */}
          <section className="bg-black text-white rounded-2xl mt-20 p-12">

            <div className="grid lg:grid-cols-2 items-center">

              <div>
                <p className="text-green-400">
                  Categories
                </p>

                <h2 className="text-5xl font-bold mt-4">
                  Enhance Your Music Experience
                </h2>

                <button className="bg-green-500 px-8 py-4 rounded-lg mt-8">
                  Buy Now
                </button>
              </div>

              <img
                src="https://images.unsplash.com/photo-1505740420928-5e560c06d30e"
                alt=""
                className="mx-auto"
              />

            </div>

          </section>

          {/* OUR PRODUCTS */}
          <section className="mt-20">

            <p className="text-red-500 font-semibold">
              Our Products
            </p>

            <h2 className="text-4xl font-bold mb-8">
              Explore Our Products
            </h2>

            <div className="grid md:grid-cols-4 gap-6">

              {products.map(product => (
                <ProductCard
                  key={product.id}
                  product={product}
                />
              ))}

            </div>

          </section>

          {/* NEW ARRIVAL */}
          <section className="mt-20">

            <p className="text-red-500 font-semibold">
              Featured
            </p>

            <h2 className="text-4xl font-bold mb-8">
              New Arrival
            </h2>

            <div className="grid lg:grid-cols-2 gap-6">

              <div className="bg-black text-white rounded-xl p-10 min-h-[500px] flex flex-col justify-end">
                <h3 className="text-3xl font-bold">
                  PlayStation 5
                </h3>

                <p className="mt-2">
                  Black and White version of the PS5 coming out on sale.
                </p>

                <button className="underline mt-4">
                  Shop Now
                </button>
              </div>

              <div className="grid gap-6">

                <div className="bg-gray-100 rounded-xl p-8">
                  Women's Collections
                </div>

                <div className="grid grid-cols-2 gap-6">

                  <div className="bg-gray-100 rounded-xl p-8">
                    Speakers
                  </div>

                  <div className="bg-gray-100 rounded-xl p-8">
                    Perfume
                  </div>

                </div>

              </div>

            </div>

          </section>

          {/* FEATURES */}
          <section className="grid md:grid-cols-3 gap-10 text-center mt-24 mb-24">

            <div>
              <h3 className="font-bold">
                FREE AND FAST DELIVERY
              </h3>

              <p className="text-gray-500">
                Free delivery for all orders over $140
              </p>
            </div>

            <div>
              <h3 className="font-bold">
                24/7 CUSTOMER SERVICE
              </h3>

              <p className="text-gray-500">
                Friendly 24/7 customer support
              </p>
            </div>

            <div>
              <h3 className="font-bold">
                MONEY BACK GUARANTEE
              </h3>

              <p className="text-gray-500">
                Return money within 30 days
              </p>
            </div>

          </section>

        </div>

      </div>
    </Layout>
  );
}