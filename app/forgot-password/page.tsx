

"use client";

import { useState } from "react";
import Link from "next/link";
import { sendPasswordResetEmail } from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleReset(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setMessage("");
    setError("");

    try {
      setLoading(true);

      await sendPasswordResetEmail(auth, email);

      setMessage("Password reset link sent! Check your email inbox.");
    } catch (err: unknown) {
      setError("Unable to send reset email. Check the address and try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F4F0E9] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link
          href="/"
          className="block text-center text-3xl font-black tracking-[-2px] text-[#321C12] mb-3"
        >
          AUTHENTIC<span className="text-[#956D51]">.</span>
        </Link>

        <p className="text-center text-xs tracking-[4px] text-[#796B61] mb-10">
          WEAR YOUR IDENTITY
        </p>

        <div className="bg-white rounded-3xl p-7 md:p-10 shadow-sm">
          <h1 className="text-2xl font-semibold text-[#321C12]">
            Forgot password?
          </h1>

          <p className="text-sm text-[#796B61] mt-2 mb-8">
            Enter your email address and we'll send you a password reset link.
          </p>

          <form onSubmit={handleReset} className="space-y-5">
            <div>
              <label className="block text-sm mb-2 text-[#321C12]">
                Email Address
              </label>

              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-[#D9CABC] px-4 py-3 outline-none focus:border-[#956D51]"
              />
            </div>

            {message && (
              <p className="text-sm text-green-700 bg-green-50 rounded-lg p-3">
                {message}
              </p>
            )}

            {error && (
              <p className="text-sm text-red-600 bg-red-50 rounded-lg p-3">
                {error}
              </p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#321C12] text-white rounded-full py-4 text-sm font-semibold tracking-wider hover:bg-[#956D51] transition disabled:opacity-50"
            >
              {loading ? "SENDING..." : "SEND RESET LINK"}
            </button>
          </form>

          <Link
            href="/login"
            className="block text-center text-sm text-[#321C12] font-semibold mt-7 hover:text-[#956D51]"
          >
            ← Back to Sign In
          </Link>
        </div>
      </div>
    </main>
  );
}
