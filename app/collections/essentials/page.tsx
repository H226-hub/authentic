

"use client";

import Link from "next/link";

const products = [
  {
    id: "1",
    name: "SIGNATURE CAP",
    category: "AUTHENTIC ESSENTIALS",
    price: "₦45,000",
    image: "/images/WhatsApp Image 2026-12-17 at 3.35.29 AM - Copy.jpeg",
    tag: "BESTSELLER",
  },
];

export default function EssentialsPage() {
  return (
    <main className="min-h-screen bg-[#F5EBDD] px-6 py-16 text-[#211B17] md:px-14">
      <div className="mx-auto max-w-7xl">

        <Link
          href="/collections"
          className="text-[10px] font-bold tracking-[2px] text-[#956D51]"
        >
          ← ALL COLLECTIONS
        </Link>

        <div className="mb-14 mt-10">
          <p className="mb-4 text-xs font-bold tracking-[4px] text-[#956D51]">
            COLLECTION 01
          </p>

          <h1 className="text-5xl font-black tracking-tight md:text-7xl">
            AUTHENTIC
            <br />
            ESSENTIALS.
          </h1>

          <p className="mt-6 max-w-lg text-sm leading-7 text-[#796B61]">
            The foundation of personal style. Discover everyday
            essentials designed for confidence, individuality
            and timeless expression.
          </p>
        </div>

        <div className="mb-8 flex items-center justify-between border-b border-[#211B17]/20 pb-5">
          <p className="text-xs font-bold tracking-[2px]">
            THE ESSENTIALS
          </p>

          <p className="text-xs text-[#796B61]">
            {products.length} PRODUCT
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((product) => (
            <Link
              href={`/products/${product.id}`}
              key={product.id}
              className="group"
            >
              <div className="relative aspect-[4/5] overflow-hidden rounded-2xl bg-[#E9D5B9]">
                <img
                  src={product.image}
                  alt={product.name}
                  className="h-full w-full object-cover transition duration-700 group-hover:scale-105"
                />

                <span className="absolute left-4 top-4 rounded-full bg-[#F5EBDD] px-4 py-2 text-[9px] font-bold tracking-[1px]">
                  {product.tag}
                </span>
              </div>

              <div className="flex items-start justify-between gap-3 pt-5">
                <div>
                  <p className="mb-2 text-[9px] font-bold tracking-[2px] text-[#956D51]">
                    {product.category}
                  </p>

                  <h2 className="text-sm font-black tracking-wide">
                    {product.name}
                  </h2>
                </div>

                <p className="text-sm font-bold">{product.price}</p>
              </div>

              <p className="mt-4 text-[10px] font-bold tracking-[2px] text-[#956D51]">
                VIEW PRODUCT ↗
              </p>
            </Link>
          ))}
        </div>

      </div>
    </main>
  );
}
