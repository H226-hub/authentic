

"use client";

import { useState } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  createUserWithEmailAndPassword,
  updateProfile,
  GoogleAuthProvider,
  signInWithPopup,
} from "firebase/auth";
import { auth } from "@/lib/firebase";

export default function SignupPage() {
  const router = useRouter();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  async function handleSignup(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setError("");

    if (password !== confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (password.length < 6) {
      setError("Password must be at least 6 characters.");
      return;
    }

    try {
      setLoading(true);

      const result = await createUserWithEmailAndPassword(auth, email, password);

      await updateProfile(result.user, { displayName: name });

      router.push("/orders");
    } catch {
      setError("Unable to create account. Check your details and try again.");
    } finally {
      setLoading(false);
    }
  }

  async function handleGoogleSignup() {
    setError("");

    try {
      setLoading(true);
      const provider = new GoogleAuthProvider();
      await signInWithPopup(auth, provider);
      router.push("/orders");
    } catch {
      setError("Google registration failed. Please try again.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="min-h-screen bg-[#F4F0E9] flex items-center justify-center px-5 py-12">
      <div className="w-full max-w-md">
        <Link href="/" className="block text-center text-3xl font-black tracking-[-2px] text-[#321C12] mb-3">
          AUTHENTIC<span className="text-[#956D51]">.</span>
        </Link>

        <p className="text-center text-xs tracking-[4px] text-[#796B61] mb-10">
          WEAR YOUR IDENTITY
        </p>

        <div className="bg-white rounded-3xl p-7 md:p-10 shadow-sm">
          <h1 className="text-2xl font-semibold text-[#321C12]">Create your account</h1>

          <p className="text-sm text-[#796B61] mt-2 mb-8">
            Join AUTHENTIC and discover your style.
          </p>

          <form onSubmit={handleSignup} className="space-y-5">
            <div>
              <label className="block text-sm mb-2 text-[#321C12]">Full Name</label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Enter your full name"
                className="w-full rounded-xl border border-[#D9CABC] px-4 py-3 outline-none focus:border-[#956D51]"
              />
            </div>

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
                placeholder="Create a password"
                className="w-full rounded-xl border border-[#D9CABC] px-4 py-3 outline-none focus:border-[#956D51]"
              />
            </div>

            <div>
              <label className="block text-sm mb-2 text-[#321C12]">Confirm Password</label>
              <input
                type="password"
                required
                value={confirmPassword}
                onChange={(e) => setConfirmPassword(e.target.value)}
                placeholder="Confirm your password"
                className="w-full rounded-xl border border-[#D9CABC] px-4 py-3 outline-none focus:border-[#956D51]"
              />
            </div>

            {error && (
              <p className="text-sm text-red-600 bg-red-50 rounded-lg p-3">{error}</p>
            )}

            <button
              type="submit"
              disabled={loading}
              className="w-full bg-[#321C12] text-white rounded-full py-4 text-sm font-semibold tracking-wider hover:bg-[#956D51] transition disabled:opacity-50"
            >
              {loading ? "CREATING ACCOUNT..." : "CREATE ACCOUNT"}
            </button>
          </form>

          <div className="flex items-center gap-4 my-6">
            <div className="h-px bg-[#D9CABC] flex-1" />
            <span className="text-xs text-[#796B61]">OR</span>
            <div className="h-px bg-[#D9CABC] flex-1" />
          </div>

          <button
            type="button"
            onClick={handleGoogleSignup}
            disabled={loading}
            className="w-full border border-[#D9CABC] rounded-full py-4 text-sm font-semibold text-[#321C12] hover:bg-[#F4F0E9] transition disabled:opacity-50"
          >
            Continue with Google
          </button>

          <p className="text-center text-sm text-[#796B61] mt-7">
            Already have an account?{" "}
            <Link href="/login" className="font-semibold text-[#321C12] hover:text-[#956D51]">
              Sign in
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
