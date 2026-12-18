

import Link from "next/link";

export default function OrdersPage() {
  return (
    <main className="min-h-screen bg-[#F4F0E9] px-6 py-16 text-[#321C12] md:px-14">
      <p className="mb-4 text-xs tracking-[4px] text-[#956D51]">
        AUTHENTIC ACCOUNT
      </p>

      <h1 className="text-5xl font-black tracking-tight">
        MY ORDERS
      </h1>

      <p className="mt-5 max-w-lg text-sm leading-7 text-[#321C12]/60">
        Your orders will appear here when you start shopping with AUTHENTIC.
      </p>

      <div className="mt-12 rounded-3xl border border-[#321C12]/15 p-10 text-center">
        <h2 className="text-xl font-bold">No orders yet</h2>
        <p className="mt-3 text-sm text-[#321C12]/60">
          Your next favourite piece is waiting for you.
        </p>

        <Link
          href="/#collections"
          className="mt-7 inline-block rounded-full bg-[#321C12] px-8 py-4 text-xs font-bold tracking-[2px] text-white transition hover:bg-[#956D51]"
        >
          EXPLORE COLLECTIONS
        </Link>
      </div>
    </main>
  );
}
