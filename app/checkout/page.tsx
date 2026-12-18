

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";

type CartItem = {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
};

export default function CheckoutPage() {
  const router = useRouter();

  const [cart, setCart] = useState<CartItem[]>([]);
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [email, setEmail] = useState("");
  const [address, setAddress] = useState("");
  const [city, setCity] = useState("");
  const [state, setState] = useState("");
  const [payment, setPayment] = useState("Bank Transfer");

  useEffect(() => {
    const savedCart = localStorage.getItem("authentic-cart");

    if (savedCart) {
      try {
        setCart(JSON.parse(savedCart));
      } catch {
        setCart([]);
      }
    }
  }, []);

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  function placeOrder(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (cart.length === 0) {
      alert("Your shopping bag is empty.");
      return;
    }

    const order = {
      customer: {
        name,
        phone,
        email,
        address,
        city,
        state,
      },
      items: cart,
      subtotal,
      payment,
      orderDate: new Date().toISOString(),
    };

    localStorage.setItem(
      "authentic-pending-order",
      JSON.stringify(order)
    );

    localStorage.removeItem("authentic-cart");

    router.push("/order-success");
  }

  return (
    <main className="min-h-screen bg-[#F4F0E9] text-[#321C12] px-5 py-12 md:px-12">
      <div className="max-w-6xl mx-auto">

        <Link href="/cart" className="text-xs tracking-widest text-[#956D51]">
          ← BACK TO BAG
        </Link>

        <div className="mt-8 mb-10">
          <p className="text-xs tracking-[0.3em] text-[#956D51]">
            AUTHENTIC CHECKOUT
          </p>
          <h1 className="text-4xl md:text-5xl font-black mt-3">
            DELIVERY DETAILS.
          </h1>
          <p className="text-sm text-[#796B61] mt-3">
            Enter your information to complete your order.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">

          <form onSubmit={placeOrder} className="lg:col-span-2 bg-white rounded-3xl p-6 md:p-10 space-y-8">

            <section>
              <h2 className="font-bold text-lg mb-6">CUSTOMER INFORMATION</h2>

              <div className="grid md:grid-cols-2 gap-5">
                <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className="border border-[#E9E0D6] rounded-xl p-4 outline-none focus:border-[#956D51]" />

                <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="Phone number" className="border border-[#E9E0D6] rounded-xl p-4 outline-none focus:border-[#956D51]" />

                <input required type="email" value={email} onChange={(e) => setEmail(e.target.value)} placeholder="Email address" className="md:col-span-2 border border-[#E9E0D6] rounded-xl p-4 outline-none focus:border-[#956D51]" />
              </div>
            </section>

            <section>
              <h2 className="font-bold text-lg mb-6">DELIVERY ADDRESS</h2>

              <div className="grid md:grid-cols-2 gap-5">
                <input required value={address} onChange={(e) => setAddress(e.target.value)} placeholder="Street address" className="md:col-span-2 border border-[#E9E0D6] rounded-xl p-4 outline-none focus:border-[#956D51]" />

                <input required value={city} onChange={(e) => setCity(e.target.value)} placeholder="City" className="border border-[#E9E0D6] rounded-xl p-4 outline-none focus:border-[#956D51]" />

                <input required value={state} onChange={(e) => setState(e.target.value)} placeholder="State" className="border border-[#E9E0D6] rounded-xl p-4 outline-none focus:border-[#956D51]" />
              </div>
            </section>

            <section>
              <h2 className="font-bold text-lg mb-6">PAYMENT METHOD</h2>

              <div className="space-y-3">
                <label className="flex items-center gap-3 border border-[#E9E0D6] rounded-xl p-4 cursor-pointer">
                  <input type="radio" name="payment" value="Bank Transfer" checked={payment === "Bank Transfer"} onChange={(e) => setPayment(e.target.value)} />
                  <span className="text-sm">Bank Transfer</span>
                </label>

                <label className="flex items-center gap-3 border border-[#E9E0D6] rounded-xl p-4 cursor-pointer">
                  <input type="radio" name="payment" value="Pay on Delivery" checked={payment === "Pay on Delivery"} onChange={(e) => setPayment(e.target.value)} />
                  <span className="text-sm">Pay on Delivery</span>
                </label>
              </div>
            </section>

            <button type="submit" disabled={cart.length === 0} className="w-full bg-[#321C12] text-white rounded-full py-5 text-xs tracking-[0.2em] font-bold hover:bg-[#956D51] transition disabled:opacity-40">
              PLACE ORDER · ₦{subtotal.toLocaleString("en-NG")}
            </button>

          </form>

          <aside className="bg-white rounded-3xl p-6 md:p-8 h-fit">
            <h2 className="font-bold text-lg mb-6">YOUR ORDER</h2>

            {cart.length === 0 ? (
              <p className="text-sm text-[#796B61]">
                Your shopping bag is empty.
              </p>
            ) : (
              <div className="space-y-5">
                {cart.map((item, index) => (
                  <div key={`${item.id}-${index}`} className="flex justify-between gap-3 text-sm">
                    <div>
                      <p className="font-semibold">{item.name}</p>
                      <p className="text-xs text-[#796B61] mt-1">
                        Quantity: {item.quantity}
                      </p>
                    </div>
                    <p className="font-semibold whitespace-nowrap">
                      ₦{(item.price * item.quantity).toLocaleString("en-NG")}
                    </p>
                  </div>
                ))}
              </div>
            )}

            <div className="border-t border-[#E9E0D6] mt-6 pt-6 flex justify-between font-black">
              <span>TOTAL</span>
              <span>₦{subtotal.toLocaleString("en-NG")}</span>
            </div>

            <p className="text-xs text-[#796B61] mt-5">
              Delivery charges will be confirmed separately.
            </p>
          </aside>

        </div>
      </div>
    </main>
  );
}
