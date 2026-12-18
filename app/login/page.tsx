

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  signInWithEmailAndPassword,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function LoginPage() {
  const router = useRouter();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleLogin(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    try {
      setLoading(true);
      await signInWithEmailAndPassword(auth, email, password);
      router.push("/orders");
    } catch {
      setError("Incorrect email or password.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleLogin() {
    setError("");

    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/orders");
    } catch {
      setError("Google sign-in failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F4F0E9] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="block text-center text-3xl font-black text-[#321C12] mb-3">
          AUTHENTIC<span className="text-[#956D51]">.</span>
        </Link>

        <p className="text-center text-xs tracking-[4px] text-[#796B61] mb-10">
          WEAR YOUR IDENTITY
        </p>

        <div className="bg-white rounded-3xl p-7 md:p-10 shadow-sm">
          <h1 className="text-2xl font-semibold text-[#321C12]">Welcome back</h1>
          <p className="text-sm text-[#796B61] mt-2 mb-8">
            Sign in to your AUTHENTIC account.
          </p>

          <form onSubmit={handleLogin} className="space-y-5">
            <div>
              <label className="block text-sm mb-2 text-[#321C12]">Email Address</label>
              <input
                type="email"
                required
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="Enter your email"
                className="w-full rounded-xl border border-[#D9CABC] px-4 py-3 outline-none focus:border-[#956D51]"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 text-[#321C12]">Password</label>
              <input
                type="password"
                required
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter your password"
                className="w-full rounded-xl border border-[#D9CABC] px-4 py-3 outline-none focus:border-[#956D51]"
              />
            </div>

            <div className="flex justify-end">
              <Link href="/forgot-password" className="text-xs text-[#956D51] hover:underline">
                Forgot password?
              </Link>
            </div>

            {error && <p className="text-sm text-red-600 bg-red-50 rounded-lg p-3">{error}</p>}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#321C12] text-white rounded-full py-4 text-sm font-semibold tracking-wider hover:bg-[#956D51] transition disabled:opacity-50"
            >
              {loading ? "SIGNING IN..." : "SIGN IN"}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-[#D9CABC] flex-1" />
            <span className="text-xs text-[#796B61]">OR</span>
            <div className="h-px bg-[#D9CABC] flex-1" />
          </div>

          <button
            type="button"
            onClick={handleGoogleLogin}
            disabled={loading}
            className="w-full border border-[#D9CABC] rounded-full py-4 text-sm font-semibold text-[#321C12] hover:bg-[#F4F0E9] transition disabled:opacity-50"
          >
            Continue with Google
          </button>

          <p className="text-center text-sm text-[#796B61] mt-7">
            Don't have an account?{" "}
            <Link href="/signup" className="font-semibold text-[#321C12] hover:text-[#956D51]">
              Create account
            </Link>
          </p>
        </div>

        <Link href="/" className="block text-center text-xs text-[#796B61] mt-7">
          ← Back to shopping
        </Link>
      </div>
    </main>
  );
}
