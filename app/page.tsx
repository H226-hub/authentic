

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

const mainImage =
  "/images/WhatsApp Image 2026-12-17 at 3.35.29 AM - Copy.jpeg";

const products = [
  {
    name: "SIGNATURE CAP",
    category: "AUTHENTIC ESSENTIALS",
    price: "₦45,000",
    image: mainImage,
    link: "/products/1",
    tag: "BESTSELLER",
  },
  {
    name: "THE CLASSIC FIT",
    category: "NEW SEASON",
    price: "₦38,000",
    image: mainImage,
    link: "/products/2",
    tag: "NEW ARRIVAL",
  },
  {
    name: "THE STATEMENT PIECE",
    category: "PREMIUM COLLECTION",
    price: "₦52,000",
    image: mainImage,
    link: "/products/3",
    tag: "LIMITED EDITION",
  },
];

export default function Home() {
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    function updateCart() {
      try {
        const saved = JSON.parse(
          localStorage.getItem("authentic-cart") || "[]"
        );

        setCartCount(
          saved.reduce(
            (total: number, item: { quantity: number }) =>
              total + (Number(item.quantity) || 0),
            0
          )
        );
      } catch {
        setCartCount(0);
      }
    }

    updateCart();

    window.addEventListener("focus", updateCart);
    window.addEventListener("storage", updateCart);
    window.addEventListener("authentic-cart-updated", updateCart);

    return () => {
      window.removeEventListener("focus", updateCart);
      window.removeEventListener("storage", updateCart);
      window.removeEventListener("authentic-cart-updated", updateCart);
    };
  }, []);

  return (
    <main className="min-h-screen overflow-hidden bg-[#F5EBDD] text-[#211B17]">

      <style jsx global>{`
        html {
          scroll-behavior: smooth;
        }

        body {
          background: #F5EBDD;
        }

        @keyframes fadeUp {
          from {
            opacity: 0;
            transform: translateY(40px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        @keyframes zoomIn {
          from {
            transform: scale(1.12);
          }
          to {
            transform: scale(1);
          }
        }

        @keyframes marquee {
          from {
            transform: translateX(0);
          }
          to {
            transform: translateX(-50%);
          }
        }

        .hero-image {
          animation: zoomIn 2.5s ease-out both;
        }

        .hero-title {
          animation: fadeUp 1.1s ease-out both;
        }

        .hero-description {
          animation: fadeUp 1.5s ease-out both;
        }

        .reveal {
          animation: fadeUp 0.9s ease-out both;
        }

        .product-image {
          transition: transform 0.8s cubic-bezier(.2,.7,.2,1);
        }

        .product-card:hover .product-image {
          transform: scale(1.07);
        }

        .luxury-button {
          transition: all 0.35s ease;
        }

        .luxury-button:hover {
          transform: translateY(-4px);
        }

        .marquee-track {
          display: flex;
          width: max-content;
          animation: marquee 28s linear infinite;
        }

        .marquee-track:hover {
          animation-play-state: paused;
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            animation-duration: 0.01ms !important;
            transition-duration: 0.01ms !important;
            scroll-behavior: auto !important;
          }
        }
      `}</style>

      {/* ANNOUNCEMENT */}
      <div className="bg-[#211B17] text-[#F5EBDD] text-center py-3 px-4">
        <p className="text-[9px] md:text-[10px] tracking-[3px]">
          A DIFFERENT KIND OF EXPRESSION — WELCOME TO AUTHENTIC.
        </p>
      </div>

      {/* HERO */}
      <section className="relative min-h-[650px] md:min-h-[780px] bg-[#302016] overflow-hidden">

        <img
          src={mainImage}
          alt="AUTHENTIC fashion campaign"
          className="hero-image absolute inset-0 w-full h-full object-cover object-center"
        />

        <div className="absolute inset-0 bg-gradient-to-r from-black/70 via-black/30 to-transparent" />

        <div className="relative z-10 min-h-[650px] md:min-h-[780px] flex flex-col justify-end px-7 md:px-16 pb-16 md:pb-24 text-white">

          <p className="text-[10px] tracking-[5px] mb-6">
            THE AUTHENTIC EXPERIENCE — 001
          </p>

          <h1 className="hero-title text-6xl md:text-8xl lg:text-[125px] font-black tracking-[-5px] leading-[0.85]">
            OWN
            <br />
            YOUR
            <br />
            <span className="text-[#E9D5B9]">IDENTITY.</span>
          </h1>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mt-10">

            <p className="hero-description max-w-sm text-sm text-white/85 leading-7">
              Not made to follow. Made to express.
              Discover clothing that reflects individuality,
              confidence and character.
            </p>

            <Link
              href="/collections"
              className="luxury-button border border-white px-9 py-5 rounded-full w-fit text-[10px] tracking-[3px] font-bold hover:bg-white hover:text-[#211B17]"
            >
              DISCOVER AUTHENTIC ↗
            </Link>

          </div>
        </div>

        <div className="absolute top-8 right-8 text-white/80 text-[9px] tracking-[3px]">
          EST. 2026
        </div>
      </section>

      {/* BRAND STATEMENT */}
      <section className="reveal py-24 md:py-32 px-7 text-center">

        <p className="text-[10px] tracking-[5px] text-[#956D51] mb-7">
          OUR PHILOSOPHY
        </p>

        <h2 className="text-3xl md:text-5xl lg:text-6xl font-light leading-tight tracking-[-2px] max-w-5xl mx-auto">
          Fashion is how you present yourself.
          <span className="font-bold">
            {" "}Identity is what makes you different.
          </span>
        </h2>

        <div className="w-12 h-[1px] bg-[#956D51] mx-auto mt-9" />
      </section>

      {/* NEW ARRIVALS */}
      <section
        id="arrivals"
        className="reveal bg-[#E9D5B9] px-5 md:px-14 py-24"
      >

        <div className="flex flex-col md:flex-row justify-between md:items-end mb-12 gap-5">

          <div>
            <p className="text-[10px] tracking-[4px] text-[#956D51] mb-4">
              THE LATEST EDIT
            </p>

            <h2 className="text-5xl md:text-7xl font-black tracking-[-4px]">
              NEW ARRIVALS.
            </h2>
          </div>

          <Link
            href="/new-arrivals"
            className="text-xs tracking-[2px] hover:text-[#956D51] transition"
          >
            DISCOVER THE LATEST FROM AUTHENTIC ↗
          </Link>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-7">

          {products.map((product) => (
            <div
              key={product.name}
              className="product-card group bg-[#F5EBDD] rounded-[25px] p-3 md:p-4"
            >

              <Link href={product.link}>
                <div className="relative h-[390px] md:h-[430px] overflow-hidden rounded-[19px] bg-[#E9D5B9]">

                  <img
                    src={product.image}
                    alt={product.name}
                    className="product-image w-full h-full object-cover"
                  />

                  <span className="absolute top-4 left-4 bg-[#211B17] text-white px-4 py-2 rounded-full text-[9px] tracking-[2px]">
                    {product.tag}
                  </span>

                  <div className="absolute bottom-4 right-4 w-11 h-11 rounded-full bg-[#F5EBDD] text-[#211B17] flex items-center justify-center text-xl opacity-0 group-hover:opacity-100 transition">
                    ↗
                  </div>

                </div>
              </Link>

              <div className="flex justify-between gap-4 mt-5 px-2">

                <div>
                  <p className="text-[9px] text-[#956D51] tracking-[2px] mb-2">
                    {product.category}
                  </p>

                  <h3 className="text-sm font-bold tracking-[1px]">
                    {product.name}
                  </h3>
                </div>

                <p className="text-sm font-semibold whitespace-nowrap">
                  {product.price}
                </p>

              </div>

              <Link
                href={product.link}
                className="luxury-button flex items-center justify-between bg-[#211B17] text-white rounded-full px-6 py-4 mt-6 mx-2 mb-2 text-[10px] font-bold tracking-[2px] hover:bg-[#956D51]"
              >
                SHOP NOW
                <span>↗</span>
              </Link>

            </div>
          ))}

        </div>
      </section>

      {/* MARQUEE */}
      <section className="bg-[#211B17] text-[#F5EBDD] py-8 overflow-hidden">

        <div className="marquee-track">

          {[1, 2, 3, 4].map((item) => (
            <div key={item} className="flex items-center shrink-0">

              <span className="text-3xl md:text-5xl font-black tracking-[-2px] mx-8">
                AUTHENTIC.
              </span>

              <span className="text-[#C6A991] text-2xl">✳</span>

              <span className="text-3xl md:text-5xl font-light tracking-[3px] mx-8">
                BE ORIGINAL.
              </span>

              <span className="text-[#C6A991] text-2xl">✳</span>

              <span className="text-3xl md:text-5xl font-black tracking-[-2px] mx-8">
                BE DIFFERENT.
              </span>

            </div>
          ))}

        </div>
      </section>

      {/* BRAND STORY */}
      <section
        id="story"
        className="reveal grid md:grid-cols-2 bg-[#211B17] text-[#F5EBDD]"
      >

        <div className="min-h-[450px] md:min-h-[650px] overflow-hidden">
          <img
            src={mainImage}
            alt="AUTHENTIC fashion and individuality"
            className="product-image w-full h-full object-cover"
          />
        </div>

        <div className="flex flex-col justify-center px-8 md:px-16 py-20">

          <p className="text-[10px] tracking-[5px] text-[#C6A991] mb-8">
            THE AUTHENTIC STORY
          </p>

          <h2 className="text-5xl md:text-7xl font-black tracking-[-3px] leading-[0.95]">
            NEVER
            <br />
            BLEND
            <br />
            <span className="text-[#C6A991]">IN.</span>
          </h2>

          <p className="text-[#D9CABC] leading-8 mt-9 max-w-md text-sm">
            AUTHENTIC represents more than clothing.
            It represents the confidence to express yourself,
            the freedom to be different and the courage
            to own your identity.
          </p>

          <p className="text-[10px] tracking-[3px] font-bold mt-10">
            African Roots. Global Vision.
          </p>

        </div>
      </section>

      {/* CONTACT */}
      <section
        id="contact"
        className="reveal px-6 md:px-14 py-24 text-center"
      >

        <p className="text-[10px] tracking-[5px] text-[#956D51] mb-5">
          LET'S CONNECT
        </p>

        <h2 className="text-5xl md:text-7xl font-black tracking-[-4px]">
          STAY AUTHENTIC.
        </h2>

        <p className="text-sm text-[#796B61] mt-6">
          Be part of our world. Follow the journey.
        </p>

        <div className="flex flex-col sm:flex-row justify-center flex-wrap gap-4 mt-10">

          <a
            href="https://wa.me/2348143416732"
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button rounded-full bg-[#211B17] text-white px-9 py-5 text-[10px] tracking-[2px] font-bold hover:bg-[#956D51]"
          >
            WHATSAPP ↗
          </a>

          <a
            href="https://www.instagram.com/authenticklothings/"
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button rounded-full border border-[#211B17] px-9 py-5 text-[10px] tracking-[2px] font-bold hover:bg-[#211B17] hover:text-white"
          >
            INSTAGRAM ↗
          </a>

          <a
            href="https://www.x.com/Authentickloths"
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button rounded-full border border-[#211B17] px-9 py-5 text-[10px] tracking-[2px] font-bold hover:bg-[#211B17] hover:text-white"
          >
            X ↗
          </a>

          <a
            href="https://www.tiktok.com/@Authentickloths"
            target="_blank"
            rel="noopener noreferrer"
            className="luxury-button rounded-full border border-[#211B17] px-9 py-5 text-[10px] tracking-[2px] font-bold hover:bg-[#211B17] hover:text-white"
          >
            TIKTOK ↗
          </a>

        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-[#211B17] text-[#F5EBDD] px-6 md:px-14 py-14">

        <div className="flex flex-col md:flex-row justify-between gap-10">

          <div>
            <h2 className="text-4xl font-black tracking-[-3px]">
              AUTHENTIC<span className="text-[#C6A991]">.</span>
            </h2>

            <p className="text-[9px] tracking-[4px] text-[#C6A991] mt-4">
              African Roots. Global Vision.
            </p>
          </div>

          <div className="flex flex-col gap-4 text-[10px] tracking-[2px]">

            <Link href="/collections" className="hover:text-[#C6A991]">
              COLLECTIONS
            </Link>

            <Link href="/new-arrivals" className="hover:text-[#C6A991]">
              NEW ARRIVALS
            </Link>

            <a href="#story" className="hover:text-[#C6A991]">
              OUR STORY
            </a>

            <a href="#contact" className="hover:text-[#C6A991]">
              CONTACT
            </a>

            <Link href="/cart" className="hover:text-[#C6A991]">
              SHOPPING BAG ({cartCount})
            </Link>

          </div>

          <div>
            <p className="text-[10px] tracking-[3px] text-[#C6A991] mb-4">
              AUTHENTIC — EST. 2026
            </p>

            <p className="text-xs text-[#D9CABC]">
              A statement of individuality.
            </p>
          </div>

        </div>

        <div className="border-t border-white/15 mt-14 pt-7">
          <p className="text-[9px] tracking-[2px] text-[#C6A991]">
            © 2026 AUTHENTIC. ALL RIGHTS RESERVED.
          </p>
        </div>

      </footer>

    </main>
  );
}
