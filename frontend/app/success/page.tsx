"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import CheckoutSteps from "@/components/CheckoutSteps";
import { Download, BookOpen, MapPin, User, Phone, Clock, Smartphone } from "lucide-react";

type OrderInfo = {
  form: Record<string, string>;
  zone: { name: string; desc: string; price: number };
  total: number;
};

export default function SuccessPage() {
  const [order, setOrder] = useState<OrderInfo | null>(null);
  const [ref] = useState(`BB-${new Date().getFullYear()}-${Math.floor(10000 + Math.random() * 90000)}`);

  /* Load saved order details from session storage */
  useEffect(() => {
    const saved = sessionStorage.getItem("orderInfo");
    if (saved) setOrder(JSON.parse(saved));
  }, []);

  return (
    <div className="bg-[#fcf0e4] min-h-screen">
      <CheckoutSteps currentStep={4} />

      <div className="max-w-2xl mx-auto px-6 py-12">

        {/* Celebratory emoji row */}
        <div className="flex justify-center gap-2 text-2xl mb-6">
          🌸 📚 🌿 📖 🌸
        </div>

        {/* Success icon */}
        <div className="w-16 h-16 rounded-full bg-[#3b9c3c] flex items-center justify-center mx-auto mb-5">
          <span className="text-white text-2xl">✓</span>
        </div>

        <p className="font-hand text-[#fb6c08] text-xl text-center mb-2">✦ Payment confirmed!</p>
        <h1 className="font-serif text-3xl text-[#063c28] text-center mb-3">Your books are on their way!</h1>
        <p className="text-sm text-[#666] text-center leading-relaxed mb-8">
          {order ? `Thank you, ${order.form.firstName}! ` : "Thank you! "}
          Your order has been received and we&apos;re already packing your books with care. You&apos;ll receive an SMS confirmation shortly.
        </p>

        {/* M-Pesa payment confirmation banner */}
        <div className="flex items-center gap-3 bg-[#f0faf2] border border-[#b8e0c0] rounded-xl px-5 py-4 mb-6">
          <Smartphone size={20} className="text-[#3b9c3c] shrink-0" />
          <p className="text-sm text-[#1a5c2a] leading-relaxed">
            M-Pesa payment of <strong>KES {order?.total.toLocaleString()}</strong> received. Order reference: <strong>#{ref}</strong>
          </p>
        </div>

        {/* Order info grid */}
        {order && (
          <div className="grid grid-cols-2 gap-3 mb-6">
            <div className="glass-card p-4">
              <p className="text-[10px] text-[#aaa] uppercase tracking-wide flex items-center gap-1 mb-1"><MapPin size={12} className="text-[#fb6c08]" /> Delivering to</p>
              <p className="text-sm text-[#111] font-medium leading-snug">{order.form.address}, {order.form.town}<br />{order.form.firstName} {order.form.lastName}</p>
            </div>
            <div className="glass-card p-4">
              <p className="text-[10px] text-[#aaa] uppercase tracking-wide flex items-center gap-1 mb-1"><Clock size={12} className="text-[#fb6c08]" /> Estimated arrival</p>
              <p className="text-sm text-[#111] font-medium leading-snug">{order.zone.desc}</p>
            </div>
            <div className="glass-card p-4">
              <p className="text-[10px] text-[#aaa] uppercase tracking-wide flex items-center gap-1 mb-1"><Phone size={12} className="text-[#fb6c08]" /> Contact</p>
              <p className="text-sm text-[#111] font-medium">{order.form.phone}</p>
            </div>
            <div className="glass-card p-4">
              <p className="text-[10px] text-[#aaa] uppercase tracking-wide flex items-center gap-1 mb-1"><User size={12} className="text-[#fb6c08]" /> Order ref</p>
              <p className="text-sm text-[#111] font-medium">#{ref}</p>
            </div>
          </div>
        )}

        {/* Action buttons */}
        <div className="flex gap-3 mb-8">
          <Link
            href="/browse"
            className="flex-1 flex items-center justify-center gap-2 border-2 border-[#063c28] text-[#063c28] py-3 rounded-xl font-serif text-sm hover:bg-[#f0f7f4] transition-colors"
          >
            <BookOpen size={15} /> Keep browsing
          </Link>
          <button
            onClick={() => window.print()}
            className="flex-1 flex items-center justify-center gap-2 bg-[#063c28] text-white py-3 rounded-xl font-serif text-sm hover:bg-[#0a5438] transition-colors"
          >
            <Download size={15} /> Download receipt
          </button>
        </div>

        {/* Social sharing section */}
        <div className="text-center">
          <p className="font-hand text-[#888] text-base mb-3">✦ Share the love</p>
          <div className="flex justify-center gap-3">
            {[
              { label: "WhatsApp", color: "#25d366", icon: "💬" },
              { label: "Instagram", color: "#e1306c", icon: "📷" },
              { label: "X / Twitter", color: "#1da1f2", icon: "🐦" },
            ].map((s) => (
              <button key={s.label} className="flex items-center gap-2 bg-white border border-[#e8ddd4] px-4 py-2 rounded-lg text-xs text-[#444] hover:bg-[#f5ede4] transition-colors">
                <span>{s.icon}</span> {s.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
