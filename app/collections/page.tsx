

import Link from "next/link";

const collections = [
  {
    id: 1,
    name: "AUTHENTIC ESSENTIALS",
    description: "Timeless pieces made for everyday confidence.",
    image: "/images/WhatsApp Image 2026-12-17 at 3.35.29 AM - Copy.jpeg",
    href: "/collections/essentials",
    number: "01",
  },
  {
    id: 2,
    name: "NEW SEASON",
    description: "Discover fresh styles and new expressions.",
    image: "/images/WhatsApp Image 2026-12-17 at 3.35.29 AM - Copy.jpeg",
    href: "/collections/new-season",
    number: "02",
  },
  {
    id: 3,
    name: "PREMIUM COLLECTION",
    description: "Distinctive pieces with a refined identity.",
    image: "/images/WhatsApp Image 2026-12-17 at 3.35.29 AM - Copy.jpeg",
    href: "/collections/premium",
    number: "03",
  },
];

export default function CollectionsPage() {
  return (
    <main className="min-h-screen bg-[#F5EBDD] text-[#321C12]">

      {/* HERO */}
      <section className="px-6 md:px-16 pt-20 pb-16">
        <p className="text-xs tracking-[5px] uppercase text-[#956D51] mb-5">
          AUTHENTIC — THE COLLECTIONS
        </p>

        <h1 className="text-5xl md:text-7xl font-serif tracking-tight leading-tight">
          FIND YOUR
          <br />
          <span className="italic">IDENTITY.</span>
        </h1>

        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mt-8">
          <p className="max-w-md text-sm md:text-base text-[#796B61] leading-7">
            Explore carefully selected pieces designed to express
            individuality, confidence and timeless style.
          </p>

          <p className="text-xs tracking-[3px] uppercase">
            THREE COLLECTIONS / ONE IDENTITY
          </p>
        </div>
      </section>

      {/* COLLECTIONS */}
      <section className="px-6 md:px-16 pb-24">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {collections.map((collection) => (
            <Link
              key={collection.id}
              href={collection.href}
              className="group block"
            >
              {/* IMAGE */}
              <div className="relative overflow-hidden rounded-2xl bg-[#E9E0D6] aspect-[4/5]">
                <img
                  src={collection.image}
                  alt={collection.name}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />

                <div className="absolute inset-0 bg-black/10 group-hover:bg-black/20 transition duration-500" />

                <span className="absolute top-5 left-5 text-white text-xs tracking-[3px]">
                  {collection.number}
                </span>

                <span className="absolute bottom-5 right-5 w-11 h-11 rounded-full bg-[#F5EBDD] text-[#321C12] flex items-center justify-center transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </div>

              {/* DETAILS */}
              <div className="flex items-start justify-between gap-4 mt-6">
                <div>
                  <h2 className="text-lg font-semibold tracking-wide">
                    {collection.name}
                  </h2>

                  <p className="text-sm text-[#796B61] mt-2 leading-6">
                    {collection.description}
                  </p>
                </div>
              </div>

              <div className="mt-5 border-b border-[#321C12]/30 pb-3 flex justify-between items-center">
                <span className="text-xs tracking-[3px] uppercase">
                  Explore Collection
                </span>

                <span className="text-xl transition-transform duration-300 group-hover:translate-x-2">
                  →
                </span>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* FOOTER MESSAGE */}
      <section className="bg-[#321C12] text-[#F5EBDD] px-6 md:px-16 py-20 text-center">
        <p className="text-xs tracking-[5px] text-[#C6A991] mb-5">
          BEYOND ORDINARY
        </p>

        <h2 className="text-3xl md:text-5xl font-serif">
          Wear Your Identity.
        </h2>

        <Link
          href="/shop"
          className="inline-block mt-8 border border-[#F5EBDD]/50 rounded-full px-8 py-4 text-xs tracking-[3px] hover:bg-[#F5EBDD] hover:text-[#321C12] transition duration-300"
        >
          SHOP ALL PRODUCTS
        </Link>
      </section>

    </main>
  );
}
