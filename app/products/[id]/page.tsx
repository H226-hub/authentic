
"use client";

import { useState, useEffect, Suspense } from "react";
import { useParams } from "next/navigation";
import Link from "next/link";

const products = [
  {
    id: "1",
    name: "SIGNATURE CAP",
    category: "AUTHENTIC ESSENTIALS",
    price: 45000,
    image: "/images/WhatsApp Image 2026-12-17 at 3.35.29 AM - Copy.jpeg",
    tag: "BESTSELLER",
  },
  {
    id: "2",
    name: "THE CLASSIC FIT",
    category: "NEW SEASON",
    price: 38000,
    image: "/images/WhatsApp Image 2026-12-17 at 3.35.29 AM - Copy.jpeg",
    tag: "NEW ARRIVAL",
  },
  {
    id: "3",
    name: "THE STATEMENT PIECE",
    category: "PREMIUM COLLECTION",
    price: 52000,
    image: "/images/WhatsApp Image 2026-12-17 at 3.35.29 AM - Copy.jpeg",
    tag: "LIMITED EDITION",
  },
];

type Product = (typeof products)[number];

type CartItem = {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
};

function ProductContent() {
  const params = useParams();

  const product = products.find(
    (item) => item.id === String(params.id)
  );

  const [size, setSize] = useState("M");
  const [quantity, setQuantity] = useState(1);
  const [message, setMessage] = useState("");

  function addToBag(selectedProduct: Product) {
    try {
      const storedCart = localStorage.getItem("authentic-cart");

      const saved: CartItem[] = storedCart
        ? JSON.parse(storedCart)
        : [];

      if (!Array.isArray(saved)) {
        throw new Error("Invalid cart data");
      }

      const existingIndex = saved.findIndex(
        (item) =>
          item.id === selectedProduct.id &&
          item.size === size
      );

      if (existingIndex >= 0) {
        saved[existingIndex].quantity += quantity;
      } else {
        saved.push({
          id: selectedProduct.id,
          name: selectedProduct.name,
          price: selectedProduct.price,
          size,
          quantity,
          image: selectedProduct.image,
        });
      }

      localStorage.setItem(
        "authentic-cart",
        JSON.stringify(saved)
      );

      window.dispatchEvent(
        new Event("authentic-cart-updated")
      );

      setMessage("SUCCESSFULLY ADDED TO YOUR BAG!");

    } catch (error) {
      console.error("Add to bag error:", error);
      setMessage("Could not add this product. Please try again.");
    }
  }

  if (!product) {
    return (
      <main className="min-h-screen bg-[#F4F0E9] flex flex-col items-center justify-center text-[#321C12]">
        <h1 className="text-4xl font-black">
          PRODUCT NOT FOUND
        </h1>

        <Link href="/shop" className="mt-6 underline">
          Return to shop
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F0E9] text-[#321C12] px-5 md:px-14 py-12">

      <div className="max-w-7xl mx-auto">

        <Link href="/shop" className="text-xs tracking-[2px]">
          ← BACK TO SHOP
        </Link>

        <div className="grid md:grid-cols-2 gap-12 mt-10">

          <div className="rounded-[25px] overflow-hidden bg-[#E9E0D6]">
            <img
              src={product.image}
              alt={product.name}
              className="w-full h-full min-h-[450px] object-cover"
            />
          </div>

          <div className="flex flex-col justify-center">

            <p className="text-xs tracking-[4px] text-[#956D51]">
              {product.category}
            </p>

            <h1 className="text-4xl md:text-6xl font-black mt-5">
              {product.name}
            </h1>

            <p className="text-2xl font-bold mt-6">
              ₦{product.price.toLocaleString()}
            </p>

            <p className="text-sm text-[#806D60] leading-7 mt-8">
              Discover the AUTHENTIC experience. Designed for
              individuality, confidence and personal expression.
            </p>

            <div className="mt-10">

              <p className="text-xs font-bold tracking-[2px] mb-5">
                SELECT SIZE
              </p>

              <div className="flex gap-3">
                {["S", "M", "L", "XL"].map((item) => (
                  <button
                    type="button"
                    key={item}
                    onClick={() => setSize(item)}
                    className={`w-14 h-14 rounded-full border text-sm font-bold transition ${
                      size === item
                        ? "bg-[#321C12] text-white border-[#321C12]"
                        : "border-[#C6A991] hover:border-[#321C12]"
                    }`}
                  >
                    {item}
                  </button>
                ))}
              </div>

            </div>

            <div className="mt-9">

              <p className="text-xs font-bold tracking-[2px] mb-5">
                QUANTITY
              </p>

              <div className="flex items-center gap-7 border border-[#C6A991] rounded-full w-fit px-5 py-3">

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => Math.max(1, current - 1))
                  }
                >
                  −
                </button>

                <span className="font-bold">{quantity}</span>

                <button
                  type="button"
                  onClick={() =>
                    setQuantity((current) => current + 1)
                  }
                >
                  +
                </button>

              </div>
            </div>

            <button
              type="button"
              onClick={() => addToBag(product)}
              className="mt-10 w-full bg-[#321C12] text-white py-5 rounded-full text-xs font-bold tracking-[3px] hover:bg-[#956D51] transition"
            >
              ADD TO BAG — ₦{(product.price * quantity).toLocaleString()}
            </button>

            {message && (
              <p className="text-sm mt-5 text-[#956D51] font-bold">
                {message}
              </p>
            )}

            <Link
              href="/cart"
              className="text-center mt-6 text-xs tracking-[2px] underline"
            >
              VIEW MY BAG →
            </Link>

          </div>
        </div>
      </div>
    </main>
  );
}

export default function ProductPage() {
  return (
    <Suspense
      fallback={
        <main className="min-h-screen bg-[#F4F0E9] flex items-center justify-center">
          <p className="text-[#321C12]">Loading product...</p>
        </main>
      }
    >
      <ProductContent />
    </Suspense>
  );
}
