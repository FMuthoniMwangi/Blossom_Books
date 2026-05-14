"use client";

import { useState, useEffect } from "react";
import CheckoutSteps from "@/components/CheckoutSteps";
import { useCart } from "@/context/CartContext";
import { useRouter } from "next/navigation";
import { Smartphone, Store, Lock, ShieldCheck, MapPin, User, Phone, Clock, Receipt } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

/* Normalise a Kenyan phone number to 254XXXXXXXXX format */
function normalisePhone(input: string) {
  let s = input.trim().replace(/\s+/g, "");
  if (s.startsWith("+")) s = s.slice(1);
  if (s.startsWith("07") || s.startsWith("01")) return `254${s.slice(1)}`;
  if (s.startsWith("7") || s.startsWith("1")) return `254${s}`;
  return s;
}

export default function CheckoutPage() {
  const { items, subtotal, clearCart } = useCart();
  const router = useRouter();

  const [tab, setTab] = useState<"stk" | "till">("stk");
  const [phone, setPhone] = useState("");
  const [mpesaCode, setMpesaCode] = useState("");
  const [loading, setLoading] = useState(false);
  const [waiting, setWaiting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [orderInfo, setOrderInfo] = useState<{ form: Record<string, string>; zone: { name: string; desc: string; price: number }; total: number } | null>(null);
  const [copyLabel, setCopyLabel] = useState("Copy till number");

  /* Load order info saved from the cart page */
  useEffect(() => {
    const saved = sessionStorage.getItem("orderInfo");
    if (saved) setOrderInfo(JSON.parse(saved));
  }, []);

  const total = orderInfo?.total || subtotal;

  /* Send STK push request to the backend */
  async function handleStkPay() {
    setError(null);
    const normalised = normalisePhone(phone);
    if (!normalised.startsWith("254") || normalised.length !== 12) {
      setError("Enter a valid Safaricom number e.g. 0712 345 678");
      return;
    }

    setLoading(true);
    try {
      const res = await fetch(`${API}/payment/stk`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ phone: normalised, orderId: "ORDER_TEMP", amount: total }),
      });
      const data = await res.json();
      if (!res.ok) { setError(data.error || "Payment failed. Please try again."); return; }
      setWaiting(true);
    } catch {
      setError("Network error. Check your connection and try again.");
    } finally {
      setLoading(false);
    }
  }

  /* Handle till payment confirmation submission */
  async function handleTillConfirm() {
    if (!mpesaCode.trim()) { setError("Please enter your M-Pesa confirmation code."); return; }
    setLoading(true);
    /* Simulate verification then redirect to success */
    setTimeout(() => {
      clearCart();
      sessionStorage.removeItem("orderInfo");
      router.push("/success");
    }, 1500);
  }

  /* Copy till number to clipboard */
  function copyTill() {
    navigator.clipboard.writeText("247247");
    setCopyLabel("Copied!");
    setTimeout(() => setCopyLabel("Copy till number"), 2000);
  }

  return (
    <div className="bg-[#fcf0e4] min-h-screen">
      <CheckoutSteps currentStep={3} />

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">

        {/* Payment card */}
        <div className="glass-card p-6">
          <h1 className="font-serif text-xl text-[#063c28] flex items-center gap-2 mb-1">
            <Smartphone size={18} className="text-[#fb6c08]" /> Complete your payment
          </h1>
          <p className="font-hand text-[#888] text-sm mb-6">✦ Choose your preferred M-Pesa method</p>

          {/* Payment method tabs */}
          <div className="flex border border-[#ddd] rounded-xl overflow-hidden mb-6">
            <button
              onClick={() => setTab("stk")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors ${tab === "stk" ? "bg-[#063c28] text-[#fcf0e4]" : "bg-white text-[#888] hover:bg-[#f5ede4]"}`}
            >
              <Smartphone size={15} /> STK Push
            </button>
            <button
              onClick={() => setTab("till")}
              className={`flex-1 flex items-center justify-center gap-2 py-3 text-sm font-medium transition-colors border-l border-[#ddd] ${tab === "till" ? "bg-[#063c28] text-[#fcf0e4]" : "bg-white text-[#888] hover:bg-[#f5ede4]"}`}
            >
              <Store size={15} /> Pay via Till
            </button>
          </div>

          {/* Amount display shared by both tabs */}
          <div className="bg-[#f8f4ef] border border-[#e0d4c8] rounded-xl px-5 py-4 mb-5 flex items-center justify-between">
            <div>
              <p className="text-xs text-[#888] mb-0.5">Amount to pay</p>
              <p className="font-serif text-3xl text-[#063c28] font-bold">KES {total.toLocaleString()}</p>
            </div>
            <div className="flex items-center gap-1 text-xs text-[#3b9c3c]">
              <Lock size={13} /> Secured
            </div>
          </div>

          {/* STK Push panel */}
          {tab === "stk" && (
            <div>
              <div className="flex items-center gap-3 bg-[#f0faf2] border border-[#b8e0c0] rounded-xl px-4 py-3 mb-5">
                <span className="bg-[#4caf50] text-white text-xs font-medium px-3 py-1.5 rounded-md shrink-0">M-PESA</span>
                <p className="text-xs text-[#444] leading-relaxed">Lipa Na M-Pesa · STK Push<br />We send a prompt straight to your phone</p>
              </div>

              <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">M-Pesa phone number</label>
              <div className="relative mb-5">
                <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-[#555] font-medium border-r border-[#ddd] pr-2.5">+254</span>
                <input
                  type="tel"
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="7XX XXX XXX"
                  className="w-full pl-16 pr-3 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28]"
                />
              </div>

              {/* How it works steps */}
              <p className="text-[11px] text-[#888] uppercase tracking-wide font-medium mb-3">How it works</p>
              <div className="flex flex-col gap-3 mb-6">
                {[
                  "Enter your Safaricom number and tap the button below",
                  "Check your phone — you'll get an M-Pesa PIN prompt within seconds",
                  "Enter your M-Pesa PIN to approve the payment",
                  "Done! Your order is confirmed and we'll start packing 📦",
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#063c28] text-[#fcf0e4] text-[11px] font-medium flex items-center justify-center shrink-0 mt-0.5">{i + 1}</div>
                    <p className="text-xs text-[#444] leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>

              {error && <p className="text-xs text-[#e05555] mb-3">{error}</p>}

              <button
                onClick={handleStkPay}
                disabled={loading || waiting}
                className="w-full bg-[#4caf50] text-white py-4 rounded-xl font-serif text-base flex items-center justify-center gap-2 hover:bg-[#3d9642] transition-colors disabled:opacity-60"
              >
                {loading ? "Sending request..." : waiting ? "Waiting for payment..." : `Send payment request — KES ${total.toLocaleString()}`}
              </button>

              {/* Waiting confirmation box */}
              {waiting && (
                <div className="bg-[#f0faf2] border border-[#b8e0c0] rounded-xl p-4 mt-4 text-center">
                  <div className="w-5 h-5 border-2 border-[#b8e0c0] border-t-[#3b9c3c] rounded-full animate-spin mx-auto mb-2" />
                  <p className="text-sm font-medium text-[#1a5c2a] mb-1">STK push sent — check your phone!</p>
                  <p className="text-xs text-[#555]">Enter your M-Pesa PIN to complete the payment. This page will update automatically.</p>
                </div>
              )}

              {/* Fallback link to till tab */}
              <p className="text-center text-xs text-[#888] mt-4">
                Prompt not arriving?{" "}
                <button onClick={() => setTab("till")} className="text-[#063c28] font-medium underline">Pay via till number instead →</button>
              </p>
            </div>
          )}

          {/* Till number panel */}
          {tab === "till" && (
            <div>
              <div className="flex items-center gap-3 bg-[#f0faf2] border border-[#b8e0c0] rounded-xl px-4 py-3 mb-5">
                <span className="bg-[#4caf50] text-white text-xs font-medium px-3 py-1.5 rounded-md shrink-0">M-PESA</span>
                <p className="text-xs text-[#444] leading-relaxed">Lipa Na M-Pesa · Buy Goods (Till)<br />Pay manually from your M-Pesa menu</p>
              </div>

              {/* Till number display */}
              <div className="border-2 border-dashed border-[#c8b8a8] rounded-xl p-6 text-center mb-5 bg-[#f8f4ef]">
                <p className="text-[11px] text-[#888] uppercase tracking-wide mb-2">Till number</p>
                <p className="font-serif text-4xl text-[#063c28] font-bold tracking-widest mb-1">247 247</p>
                <p className="text-xs text-[#888] mb-4">Blossom Books Ltd</p>
                <button
                  onClick={copyTill}
                  className="bg-[#063c28] text-[#fcf0e4] text-xs px-4 py-2 rounded-lg flex items-center gap-2 mx-auto hover:bg-[#0a5438] transition-colors"
                >
                  📋 {copyLabel}
                </button>
              </div>

              {/* Step by step instructions */}
              <p className="text-[11px] text-[#888] uppercase tracking-wide font-medium mb-3">How to pay</p>
              <div className="flex flex-col gap-3 mb-5">
                {[
                  "Open M-Pesa → Lipa na M-Pesa → Buy Goods & Services",
                  "Enter till number 247247 and amount KES " + total.toLocaleString(),
                  "Enter your M-Pesa PIN and confirm the payment",
                  "Copy the M-Pesa confirmation code (e.g. QJK2X3...) and paste it below",
                ].map((step, i) => (
                  <div key={i} className="flex items-start gap-3">
                    <div className="w-6 h-6 rounded-full bg-[#063c28] text-[#fcf0e4] text-[11px] font-medium flex items-center justify-center shrink-0 mt-0.5">{i + 1}</div>
                    <p className="text-xs text-[#444] leading-relaxed">{step}</p>
                  </div>
                ))}
              </div>

              <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1.5">M-Pesa confirmation code</label>
              <input
                type="text"
                value={mpesaCode}
                onChange={(e) => setMpesaCode(e.target.value)}
                placeholder="e.g. QJK2X3ABC4"
                className="w-full px-3 py-3 border border-[#ccc] rounded-xl text-sm bg-white text-[#111] outline-none focus:border-[#063c28] mb-1"
              />
              <p className="text-xs text-[#888] mb-5 flex items-center gap-1">ℹ️ This is the code in your M-Pesa SMS confirmation</p>

              {error && <p className="text-xs text-[#e05555] mb-3">{error}</p>}

              <button
                onClick={handleTillConfirm}
                disabled={loading}
                className="w-full bg-[#063c28] text-white py-4 rounded-xl font-serif text-base flex items-center justify-center gap-2 hover:bg-[#0a5438] transition-colors disabled:opacity-60"
              >
                {loading ? "Verifying payment..." : "Confirm payment"}
              </button>
            </div>
          )}

          <p className="flex items-center justify-center gap-1 text-xs text-[#aaa] mt-4">
            <ShieldCheck size={12} /> Your payment is processed securely by Safaricom
          </p>
        </div>

        {/* Right order summary */}
        <div>
          <div className="glass-card p-5 sticky top-24">
            <h2 className="font-serif text-lg text-[#063c28] flex items-center gap-2 mb-4">
              <Receipt size={18} className="text-[#fb6c08]" /> Order summary
            </h2>

            {items.map((item) => (
              <div key={item.id} className="flex justify-between text-sm text-[#555] mb-2">
                <span>{item.title} × {item.quantity}</span>
                <span>KES {(item.price * item.quantity).toLocaleString()}</span>
              </div>
            ))}

            <div className="flex justify-between text-sm text-[#555] mb-2">
              <span>Delivery · {orderInfo?.zone.name}</span>
              <span className="text-[#3b9c3c]">{orderInfo?.zone.price === 0 ? "Free" : `KES ${orderInfo?.zone.price}`}</span>
            </div>

            <div className="border-t border-[#e8ddd4] pt-3 mt-1 flex justify-between text-base font-medium text-[#063c28]">
              <span>Total</span>
              <span>KES {total.toLocaleString()}</span>
            </div>

            {/* Delivery destination */}
            {orderInfo && (
              <div className="mt-4 pt-4 border-t border-[#f0e8e0] flex flex-col gap-1.5">
                <div className="flex items-center gap-2 text-xs text-[#555]"><MapPin size={13} className="text-[#fb6c08]" /> {orderInfo.form.address}, {orderInfo.form.town}</div>
                <div className="flex items-center gap-2 text-xs text-[#555]"><User size={13} className="text-[#fb6c08]" /> {orderInfo.form.firstName} {orderInfo.form.lastName}</div>
                <div className="flex items-center gap-2 text-xs text-[#555]"><Phone size={13} className="text-[#fb6c08]" /> {orderInfo.form.phone}</div>
                <div className="flex items-center gap-2 text-xs text-[#555]"><Clock size={13} className="text-[#fb6c08]" /> {orderInfo.zone.desc}</div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
