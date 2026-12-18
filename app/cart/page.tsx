

"use client";

import { useEffect, useState } from "react";
import Link from "next/link";

type CartItem = {
  id: string;
  name: string;
  price: number;
  size: string;
  quantity: number;
  image: string;
};

export default function CartPage() {
  const [cart, setCart] = useState<CartItem[]>([]);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    try {
      const savedCart = localStorage.getItem("authentic-cart");

      if (savedCart) {
        const parsed = JSON.parse(savedCart);
        setCart(Array.isArray(parsed) ? parsed : []);
      }
    } catch (error) {
      console.error("Could not load cart:", error);
      setCart([]);
    }

    setLoaded(true);
  }, []);

  function updateCart(updatedCart: CartItem[]) {
    setCart(updatedCart);

    localStorage.setItem(
      "authentic-cart",
      JSON.stringify(updatedCart)
    );

    window.dispatchEvent(
      new Event("authentic-cart-updated")
    );
  }

  function increaseQuantity(index: number) {
    const updated = cart.map((item, i) =>
      i === index
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );

    updateCart(updated);
  }

  function decreaseQuantity(index: number) {
    const updated = cart.map((item, i) =>
      i === index
        ? { ...item, quantity: Math.max(1, item.quantity - 1) }
        : item
    );

    updateCart(updated);
  }

  function removeItem(index: number) {
    const updated = cart.filter((_, i) => i !== index);
    updateCart(updated);
  }

  const totalItems = cart.reduce(
    (total, item) => total + item.quantity,
    0
  );

  const subtotal = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  if (!loaded) {
    return (
      <main className="min-h-screen bg-[#F4F0E9] flex items-center justify-center">
        <p className="tracking-[4px] text-[#321C12]">
          LOADING YOUR BAG...
        </p>
      </main>
    );
  }

  if (cart.length === 0) {
    return (
      <main className="min-h-screen bg-[#F4F0E9] text-[#321C12] flex flex-col items-center justify-center px-6">
        <p className="text-xs tracking-[5px] mb-5">
          YOUR AUTHENTIC JOURNEY STARTS HERE
        </p>

        <h1 className="text-4xl md:text-6xl font-black mb-4 text-center">
          YOUR BAG IS EMPTY
        </h1>

        <p className="text-sm text-[#806D60] mb-8 text-center">
          Discover pieces made to express your identity.
        </p>

        <Link
          href="/shop"
          className="bg-[#321C12] text-white px-10 py-4 rounded-full text-xs tracking-[3px] hover:bg-[#956D51] transition"
        >
          EXPLORE COLLECTION
        </Link>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F4F0E9] text-[#321C12] px-5 md:px-12 py-10">

      <div className="flex justify-between items-center border-b border-[#D8CBBF] pb-6">
        <p className="text-xs tracking-[2px] font-bold">
          MY BAG ({totalItems})
        </p>

        <Link
          href="/shop"
          className="text-xs tracking-[2px] hover:text-[#956D51] transition"
        >
          CONTINUE SHOPPING →
        </Link>
      </div>

      <section className="max-w-7xl mx-auto py-12">

        <p className="text-xs tracking-[5px] text-[#956D51] mb-4">
          YOUR SELECTION
        </p>

        <h1 className="text-4xl md:text-6xl font-black mb-12">
          SHOPPING BAG
        </h1>

        <div className="grid lg:grid-cols-[1.5fr_0.8fr] gap-12">

          <div className="space-y-6">

            {cart.map((item, index) => (
              <div
                key={`${item.id}-${item.size}-${index}`}
                className="bg-white rounded-[25px] p-4 md:p-7 flex gap-4 md:gap-5"
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-24 h-28 md:w-40 md:h-44 object-cover rounded-[18px] bg-[#E9E0D6]"
                />

                <div className="flex-1 min-w-0">

                  <div className="flex justify-between gap-3">

                    <div>
                      <p className="text-[10px] tracking-[2px] text-[#956D51]">
                        AUTHENTIC COLLECTION
                      </p>

                      <h2 className="font-bold text-base md:text-lg mt-2">
                        {item.name}
                      </h2>

                      {item.size && (
                        <p className="text-sm text-[#806D60] mt-2">
                          Size: {item.size}
                        </p>
                      )}

                      <p className="text-sm text-[#806D60] mt-1">
                        ₦{item.price.toLocaleString()} each
                      </p>
                    </div>

                    <button
                      type="button"
                      onClick={() => removeItem(index)}
                      className="text-[10px] md:text-xs text-red-700 hover:text-red-900"
                    >
                      REMOVE
                    </button>

                  </div>

                  <div className="flex flex-wrap justify-between items-center gap-4 mt-6">

                    <div className="flex items-center border border-[#D8CBBF] rounded-full px-3 py-2 gap-4">

                      <button
                        type="button"
                        onClick={() => decreaseQuantity(index)}
                        aria-label="Decrease quantity"
                      >
                        −
                      </button>

                      <span className="font-bold">
                        {item.quantity}
                      </span>

                      <button
                        type="button"
                        onClick={() => increaseQuantity(index)}
                        aria-label="Increase quantity"
                      >
                        +
                      </button>

                    </div>

                    <p className="font-bold text-sm md:text-base">
                      ₦{(item.price * item.quantity).toLocaleString()}
                    </p>

                  </div>

                </div>
              </div>
            ))}

          </div>

          <aside className="bg-[#321C12] text-[#F4F0E9] rounded-[28px] p-7 md:p-9 h-fit lg:sticky lg:top-8">

            <p className="text-[10px] tracking-[3px] text-[#C6A991]">
              YOUR PURCHASE
            </p>

            <h2 className="text-3xl font-bold mt-3 mb-8">
              ORDER SUMMARY
            </h2>

            <div className="flex justify-between py-5 border-b border-[#6A5144] text-sm">
              <span>Items ({totalItems})</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>

            <div className="flex justify-between py-5 border-b border-[#6A5144] text-sm gap-4">
              <span>Delivery</span>
              <span>Calculated at checkout</span>
            </div>

            <div className="flex justify-between py-7 text-lg font-bold">
              <span>Total</span>
              <span>₦{subtotal.toLocaleString()}</span>
            </div>

            <Link
              href="/checkout"
              className="block text-center w-full bg-[#F4F0E9] text-[#321C12] py-5 rounded-full font-bold text-xs tracking-[3px] hover:bg-white transition"
            >
              PROCEED TO CHECKOUT →
            </Link>

            <Link
              href="/shop"
              className="block text-center mt-5 text-xs tracking-[2px] text-[#C6A991] hover:text-white"
            >
              CONTINUE EXPLORING
            </Link>

            <p className="text-center text-[10px] text-[#C6A991] mt-6 tracking-wider">
              BE ORIGINAL. BE AUTHENTIC.
            </p>

          </aside>

        </div>
      </section>
    </main>
  );
}
