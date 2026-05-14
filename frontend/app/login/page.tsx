"use client";

import { useState } from "react";
import { Mail, Lock, Eye, EyeOff, User, Phone } from "lucide-react";
import Link from "next/link";

export default function LoginPage() {
  const [tab, setTab] = useState<"login" | "register">("login");
  const [showPass, setShowPass] = useState(false);

  return (
    <div className="bg-[#fcf0e4] min-h-screen grid grid-cols-1 md:grid-cols-2">

      {/* Left green panel with branding and perks */}
      <div className="bg-[#063c28] px-10 py-16 flex flex-col justify-center relative overflow-hidden">
        <svg className="vine-overlay" viewBox="0 0 680 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g opacity="0.13" stroke="#a8e6c0" strokeWidth="1.5" fill="none">
            <path d="M0,600 C28,555 32,508 55,464 C78,420 105,408 115,364 C125,320 110,280 124,240 C138,200 162,186 170,148" />
            <path d="M55,464 C40,476 24,482 18,498 C12,514 18,532 7,545" />
            <ellipse cx="56" cy="461" rx="9" ry="5" transform="rotate(-18 56 461)" opacity="0.9" />
            <path d="M680,200 C652,242 648,286 622,328 C596,370 566,382 556,424" />
            <ellipse cx="624" cy="326" rx="9" ry="5" transform="rotate(25 624 326)" opacity="0.9" />
          </g>
        </svg>

        <div className="relative z-10">
          <p className="font-hand text-[#fb6c08] text-lg mb-3">✦ Welcome back</p>
          <h1 className="font-serif text-4xl text-[#fcf0e4] leading-snug mb-5">
            Your next <span className="text-[#fb6c08]">chapter</span> awaits.
          </h1>
          <p className="text-sm text-[#a8c5b5] leading-relaxed mb-8">
            Sign in to track your orders, save your wishlist, and get personalised book recommendations.
          </p>

          {/* List of account benefits */}
          <div className="flex flex-col gap-4">
            {[
              { icon: "🚚", text: "Track all your deliveries" },
              { icon: "❤️", text: "Save books to your wishlist" },
              { icon: "🔔", text: "Get notified on new arrivals" },
              { icon: "⭐", text: "Leave reviews on books you've read" },
            ].map((p) => (
              <div key={p.text} className="flex items-center gap-3 text-sm text-[#c8ddd5]">
                <span>{p.icon}</span> {p.text}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Right form panel */}
      <div className="px-10 py-16 flex flex-col justify-center">

        {/* Tab switcher */}
        <div className="flex border border-[#ddd] rounded-xl overflow-hidden mb-8 max-w-sm">
          <button
            onClick={() => setTab("login")}
            className={`flex-1 py-3 text-sm font-medium transition-colors ${tab === "login" ? "bg-[#063c28] text-[#fcf0e4]" : "bg-white text-[#888]"}`}
          >
            Sign in
          </button>
          <button
            onClick={() => setTab("register")}
            className={`flex-1 py-3 text-sm font-medium border-l border-[#ddd] transition-colors ${tab === "register" ? "bg-[#063c28] text-[#fcf0e4]" : "bg-white text-[#888]"}`}
          >
            Create account
          </button>
        </div>

        <div className="max-w-sm">

          {/* Login form */}
          {tab === "login" && (
            <>
              <h2 className="font-serif text-2xl text-[#063c28] mb-1">Sign in</h2>
              <p className="text-sm text-[#888] mb-6">Good to see you again 🌸</p>

              <div className="mb-4">
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">Email address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
                  <input type="email" placeholder="amara@gmail.com" className="w-full pl-9 pr-3 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
                </div>
              </div>

              <div className="mb-2">
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
                  <input type={showPass ? "text" : "password"} placeholder="••••••••" className="w-full pl-9 pr-10 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
                  <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#aaa]">
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <a href="#" className="block text-right text-xs text-[#fb6c08] mb-5 hover:underline">Forgot password?</a>

              <button className="w-full bg-[#063c28] text-white py-3.5 rounded-xl text-sm font-medium hover:bg-[#0a5438] transition-colors mb-4">
                Sign in to Blossom Books
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-[#ddd]" />
                <span className="text-xs text-[#aaa]">or</span>
                <div className="flex-1 h-px bg-[#ddd]" />
              </div>

              <Link href="/cart" className="w-full flex items-center justify-center gap-2 bg-white border border-[#063c28] text-[#063c28] py-3 rounded-xl text-sm hover:bg-[#f0f7f4] transition-colors">
                <User size={15} /> Continue as guest
              </Link>

              <p className="text-xs text-[#aaa] text-center mt-4">
                No account? <button onClick={() => setTab("register")} className="text-[#063c28] font-medium">Create one →</button>
              </p>
            </>
          )}

          {/* Register form */}
          {tab === "register" && (
            <>
              <h2 className="font-serif text-2xl text-[#063c28] mb-1">Create account</h2>
              <p className="text-sm text-[#888] mb-6">Join the Blossom Books community 🌿</p>

              <div className="grid grid-cols-2 gap-3 mb-4">
                <div>
                  <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">First name</label>
                  <div className="relative">
                    <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
                    <input type="text" placeholder="Amara" className="w-full pl-8 pr-3 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
                  </div>
                </div>
                <div>
                  <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">Last name</label>
                  <div className="relative">
                    <User size={13} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
                    <input type="text" placeholder="Wanjiku" className="w-full pl-8 pr-3 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
                  </div>
                </div>
              </div>

              <div className="mb-4">
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">Email address</label>
                <div className="relative">
                  <Mail size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
                  <input type="email" placeholder="amara@gmail.com" className="w-full pl-9 pr-3 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
                </div>
              </div>

              <div className="mb-4">
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">Phone number</label>
                <div className="relative">
                  <Phone size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
                  <input type="tel" placeholder="07XX XXX XXX" className="w-full pl-9 pr-3 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
                </div>
              </div>

              <div className="mb-5">
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">Password</label>
                <div className="relative">
                  <Lock size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
                  <input type={showPass ? "text" : "password"} placeholder="••••••••" className="w-full pl-9 pr-10 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
                  <button onClick={() => setShowPass(!showPass)} className="absolute right-3 top-1/2 -translate-y-1/2 text-[#aaa]">
                    {showPass ? <EyeOff size={14} /> : <Eye size={14} />}
                  </button>
                </div>
              </div>

              <label className="flex items-start gap-2 mb-5 cursor-pointer">
                <input type="checkbox" className="mt-0.5 accent-[#063c28]" />
                <span className="text-xs text-[#555] leading-relaxed">
                  I agree to the <a href="#" className="text-[#063c28] underline">terms & conditions</a> and <a href="#" className="text-[#063c28] underline">privacy policy</a>
                </span>
              </label>

              <button className="w-full bg-[#063c28] text-white py-3.5 rounded-xl text-sm font-medium hover:bg-[#0a5438] transition-colors mb-4">
                Create my account
              </button>

              <div className="flex items-center gap-3 mb-4">
                <div className="flex-1 h-px bg-[#ddd]" />
                <span className="text-xs text-[#aaa]">or</span>
                <div className="flex-1 h-px bg-[#ddd]" />
              </div>

              <Link href="/cart" className="w-full flex items-center justify-center gap-2 bg-white border border-[#063c28] text-[#063c28] py-3 rounded-xl text-sm hover:bg-[#f0f7f4] transition-colors">
                <User size={15} /> Continue as guest
              </Link>
            </>
          )}
        </div>
      </div>
    </div>
  );
}
