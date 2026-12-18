

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type OrderItem = {
  id: string;
  name: string;
  price: number;
  size?: string;
  quantity: number;
  image?: string;
};

type Order = {
  customer?: {
    name?: string;
    phone?: string;
    email?: string;
    address?: string;
    city?: string;
    state?: string;
  };
  items?: OrderItem[];
  subtotal?: number;
  payment?: string;
  orderDate?: string;
};

export default function OrderSuccessPage() {
  const [order, setOrder] = useState<Order | null>(null);

  useEffect(() => {
    const savedOrder = localStorage.getItem("authentic-pending-order");

    if (savedOrder) {
      try {
        setOrder(JSON.parse(savedOrder));
      } catch {
        setOrder(null);
      }
    }
  }, []);

  if (!order) {
    return (
      <main className="min-h-screen bg-[#F4F0E9] flex items-center justify-center text-[#321C12] px-6">
        <div className="text-center">
          <h1 className="text-3xl font-black">NO ORDER FOUND</h1>
          <Link href="/shop" className="inline-block mt-8 bg-[#321C12] text-white px-8 py-4 rounded-full text-xs">
            CONTINUE SHOPPING
          </Link>
        </div>
      </main>
    );
  }

  const customer = order.customer || {};
  const items = order.items || [];

  return (
    <main className="min-h-screen bg-[#F4F0E9] text-[#321C12] px-5 py-16 md:px-12">
      <div className="max-w-3xl mx-auto">

        <div className="text-center mb-12">
          <div className="mx-auto w-16 h-16 rounded-full border border-[#956D51] flex items-center justify-center text-3xl">
            ✓
          </div>

          <p className="text-xs tracking-[0.35em] text-[#956D51] mt-8">
            AUTHENTIC
          </p>

          <h1 className="text-4xl md:text-5xl font-black mt-4">
            ORDER CONFIRMED.
          </h1>

          <p className="text-[#796B61] mt-4 text-sm">
            Thank you, {customer.name || "Customer"}. Your order has been received.
          </p>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 shadow-sm">
          <h2 className="font-bold border-b border-[#E9E0D6] pb-5">
            ORDER SUMMARY
          </h2>

          <div className="py-6 space-y-5">
            {items.map((item, index) => (
              <div key={`${item.id}-${index}`} className="flex justify-between gap-4">
                <div>
                  <h3 className="font-bold text-sm">{item.name}</h3>
                  <p className="text-xs text-[#796B61] mt-1">
                    Size: {item.size || "Standard"} · Quantity: {item.quantity}
                  </p>
                </div>

                <p className="font-semibold text-sm">
                  ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                </p>
              </div>
            ))}
          </div>

          <div className="border-t border-[#E9E0D6] pt-6 space-y-3">
            <div className="flex justify-between text-sm">
              <span>Payment method</span>
              <span>{order.payment || "Not specified"}</span>
            </div>

            <div className="flex justify-between font-black text-lg">
              <span>TOTAL</span>
              <span>₦{Number(order.subtotal || 0).toLocaleString("en-NG")}</span>
            </div>
          </div>
        </div>

        <div className="bg-white rounded-3xl p-6 md:p-10 mt-6">
          <h2 className="font-bold mb-5">DELIVERY DETAILS</h2>

          <div className="text-sm text-[#796B61] space-y-3">
            <p><strong className="text-[#321C12]">Name:</strong> {customer.name || "Not provided"}</p>
            <p><strong className="text-[#321C12]">Phone:</strong> {customer.phone || "Not provided"}</p>
            <p><strong className="text-[#321C12]">Email:</strong> {customer.email || "Not provided"}</p>
            <p><strong className="text-[#321C12]">Address:</strong> {[customer.address, customer.city, customer.state].filter(Boolean).join(", ") || "Not provided"}</p>
          </div>
        </div>

        <div className="text-center mt-10">
          <p className="text-xs text-[#796B61] mb-6">
            Thank you for choosing AUTHENTIC. Wear Your Identity.
          </p>

          <Link href="/shop" className="inline-block bg-[#321C12] text-white px-10 py-4 rounded-full text-xs tracking-widest hover:bg-[#956D51] transition">
            CONTINUE SHOPPING
          </Link>
        </div>

      </div>
    </main>
  );
}
