

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "../lib/firebase";

const links = [
  { name: "HOME", href: "/" },
  { name: "SHOP", href: "/shop" },
  { name: "COLLECTIONS", href: "/#collections" },
  { name: "NEW ARRIVALS", href: "/new-arrivals" },
  { name: "OUR STORY", href: "/#story" },
  { name: "CONTACT", href: "/#contact" },
];

export default function Sidebar() {
  const [open, setOpen] = useState(false);
  const [bagCount, setBagCount] = useState(0);
  const [user, setUser] = useState<User | null>(null);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();
  }, []);

  useEffect(() => {
    function updateBagCount() {
      try {
        const saved = JSON.parse(
          localStorage.getItem("authentic-cart") || "[]"
        );

        const total = Array.isArray(saved)
          ? saved.reduce(
              (sum: number, item: { quantity?: number }) =>
                sum + (Number(item.quantity) || 0),
              0
            )
          : 0;

        setBagCount(total);
      } catch {
        setBagCount(0);
      }
    }

    updateBagCount();

    window.addEventListener("storage", updateBagCount);
    window.addEventListener("authentic-cart-updated", updateBagCount);

    return () => {
      window.removeEventListener("storage", updateBagCount);
      window.removeEventListener("authentic-cart-updated", updateBagCount);
    };
  }, []);

  const accountLink = user ? "/account" : "/login";
  const accountText = user ? "MY ACCOUNT" : "SIGN IN";

  return (
    <header className="relative z-50 w-full bg-[#F5EBDD] text-[#211B17] border-b border-[#211B17]/10">
      <div className="flex items-center justify-between px-6 md:px-12 py-6">

        <Link
          href="/"
          className="text-2xl md:text-3xl font-black tracking-[-2px]"
        >
          AUTHENTIC<span className="text-[#956D51]">.</span>
        </Link>

        <nav className="hidden lg:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="text-[9px] font-bold tracking-[2px] hover:text-[#956D51] transition"
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href={accountLink}
            className="rounded-full border border-[#211B17] px-5 py-3 text-[9px] font-bold tracking-[2px] hover:bg-[#211B17] hover:text-white transition"
          >
            {accountText} ↗
          </Link>

          <Link
            href="/cart"
            className="rounded-full border border-[#211B17] px-5 py-3 text-[9px] font-bold tracking-[2px] hover:bg-[#211B17] hover:text-white transition"
          >
            MY BAG ({bagCount}) ↗
          </Link>
        </div>

        <button
          type="button"
          onClick={() => setOpen(!open)}
          className="lg:hidden text-2xl"
          aria-label="Toggle navigation"
        >
          {open ? "×" : "☰"}
        </button>
      </div>

      {open && (
        <nav className="lg:hidden border-t border-[#211B17]/10 px-6 py-6 bg-[#F5EBDD]">
          <div className="flex flex-col gap-6">
            {links.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setOpen(false)}
                className="text-xs font-bold tracking-[2px]"
              >
                {link.name}
              </Link>
            ))}

            <Link
              href={accountLink}
              onClick={() => setOpen(false)}
              className="text-xs font-bold tracking-[2px] text-[#956D51]"
            >
              {accountText} ↗
            </Link>

            <Link
              href="/cart"
              onClick={() => setOpen(false)}
              className="text-xs font-bold tracking-[2px] text-[#956D51]"
            >
              MY BAG ({bagCount}) ↗
            </Link>
          </div>
        </nav>
      )}
    </header>
  );
}
