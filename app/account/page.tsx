

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { onAuthStateChanged, signOut, User } from "firebase/auth";
import { auth } from "@/lib/firebase";
import {
  UserRound,
  Package,
  ShoppingBag,
  LogOut,
  ArrowUpRight,
  Mail,
} from "lucide-react";

export default function AccountPage() {
  const router = useRouter();
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        setUser(currentUser);
      } else {
        router.replace("/login");
      }
      setLoading(false);
    });

    return () => unsubscribe();
  }, [router]);

  async function handleLogout() {
    await signOut(auth);
    router.replace("/login");
  }

  if (loading) {
    return (
      <main className="min-h-screen bg-[#F4F0E9] flex items-center justify-center">
        <p className="text-sm tracking-widest text-[#796B61]">
          LOADING ACCOUNT...
        </p>
      </main>
    );
  }

  if (!user) return null;

  return (
    <main className="min-h-screen bg-[#F4F0E9] px-5 py-12 md:px-12">
      <div className="max-w-5xl mx-auto">

        {/* HEADER */}
        <div className="flex items-center justify-between border-b border-[#D9CABC] pb-6">
          <div>
            <p className="text-xs tracking-[4px] text-[#956D51]">
              CUSTOMER SPACE
            </p>
            <h1 className="text-3xl md:text-4xl font-semibold text-[#321C12] mt-2">
              My Account
            </h1>
          </div>

          <Link
            href="/shop"
            className="text-sm text-[#321C12] hover:text-[#956D51] transition"
          >
            Continue Shopping ↗
          </Link>
        </div>

        {/* PROFILE */}
        <section className="mt-10 bg-[#321C12] text-[#F4F0E9] rounded-3xl p-8 md:p-12">
          <div className="flex flex-col md:flex-row md:items-center gap-6">
            <div className="w-20 h-20 rounded-full bg-[#956D51] flex items-center justify-center">
              <UserRound size={34} />
            </div>

            <div>
              <p className="text-xs tracking-[3px] text-[#C6A991]">
                WELCOME BACK
              </p>

              <h2 className="text-2xl md:text-4xl font-semibold mt-2">
                {user.displayName || "AUTHENTIC CUSTOMER"}
              </h2>

              <p className="text-sm text-[#D9CABC] mt-2">
                {user.email}
              </p>
            </div>
          </div>
        </section>

        {/* QUICK LINKS */}
        <section className="grid md:grid-cols-2 gap-5 mt-8">
          <Link
            href="/orders"
            className="group bg-white rounded-3xl p-8 border border-[#E9E0D6] hover:border-[#956D51] transition"
          >
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 rounded-full bg-[#F4F0E9] flex items-center justify-center text-[#956D51]">
                <Package size={22} />
              </div>

              <ArrowUpRight className="text-[#956D51] group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>

            <h3 className="text-xl font-semibold text-[#321C12] mt-8">
              My Orders
            </h3>

            <p className="text-sm text-[#796B61] mt-2">
              View your purchases and order details.
            </p>
          </Link>

          <Link
            href="/shop"
            className="group bg-white rounded-3xl p-8 border border-[#E9E0D6] hover:border-[#956D51] transition"
          >
            <div className="flex justify-between items-center">
              <div className="w-12 h-12 rounded-full bg-[#F4F0E9] flex items-center justify-center text-[#956D51]">
                <ShoppingBag size={22} />
              </div>

              <ArrowUpRight className="text-[#956D51] group-hover:translate-x-1 group-hover:-translate-y-1 transition" />
            </div>

            <h3 className="text-xl font-semibold text-[#321C12] mt-8">
              Explore Collection
            </h3>

            <p className="text-sm text-[#796B61] mt-2">
              Discover the latest AUTHENTIC pieces.
            </p>
          </Link>
        </section>

        {/* ACCOUNT DETAILS */}
        <section className="bg-white rounded-3xl p-8 md:p-10 mt-8 border border-[#E9E0D6]">
          <div className="flex items-center gap-3 mb-8">
            <UserRound className="text-[#956D51]" size={21} />
            <h3 className="text-xl font-semibold text-[#321C12]">
              Personal Information
            </h3>
          </div>

          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <p className="text-xs tracking-widest text-[#956D51] mb-3">
                FULL NAME
              </p>
              <p className="text-[#321C12]">
                {user.displayName || "Not provided"}
              </p>
            </div>

            <div>
              <p className="text-xs tracking-widest text-[#956D51] mb-3">
                EMAIL ADDRESS
              </p>

              <div className="flex items-center gap-2 text-[#321C12]">
                <Mail size={16} className="text-[#956D51]" />
                {user.email}
              </div>
            </div>
          </div>
        </section>

        {/* SIGN OUT */}
        <div className="flex justify-end mt-8">
          <button
            onClick={handleLogout}
            className="flex items-center gap-3 text-sm font-semibold text-[#796B61] hover:text-red-700 transition"
          >
            <LogOut size={17} />
            Sign Out
          </button>
        </div>

      </div>
    </main>
  );
}
