"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";
import CheckoutSteps from "@/components/CheckoutSteps";
import { useRouter } from "next/navigation";
import { Trash2, ShoppingBag, User, Truck, Receipt, Lock } from "lucide-react";

/* Delivery zones with names and prices in KES */
const DELIVERY_ZONES = [
  { id: "cbd", name: "Standard delivery", desc: "2–5 business days · Nairobi CBD & Westlands", price: 150 },
  { id: "nairobi", name: "Standard delivery", desc: "3–5 business days · Nairobi suburbs", price: 200 },
  { id: "central", name: "Countrywide delivery", desc: "4–7 business days · Central Kenya & Rift Valley", price: 350 },
  { id: "coast", name: "Countrywide delivery", desc: "5–7 business days · Coast & Western Kenya", price: 450 },
  { id: "other", name: "Countrywide delivery", desc: "5–8 business days · All other counties", price: 500 },
  { id: "pickup", name: "Pickup", desc: "Collect from our Nairobi pickup point", price: 0 },
];

export default function CartPage() {
  const { items, removeItem, updateQuantity, subtotal } = useCart();
  const router = useRouter();

  const [zone, setZone] = useState(DELIVERY_ZONES[0].id);
  const [form, setForm] = useState({
    firstName: "", lastName: "", phone: "", email: "",
    address: "", town: "", county: "", notes: "",
  });
  const [promo, setPromo] = useState("");

  const selectedZone = DELIVERY_ZONES.find((z) => z.id === zone)!;
  const total = subtotal + selectedZone.price;

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  /* Validate required fields before proceeding */
  function handleProceed() {
    if (!form.firstName || !form.phone || !form.address || !form.county) {
      alert("Please fill in your name, phone, address and county.");
      return;
    }
    /* Store order info in sessionStorage so checkout page can read it */
    sessionStorage.setItem("orderInfo", JSON.stringify({ form, zone: selectedZone, total }));
    router.push("/checkout");
  }

  if (items.length === 0) {
    return (
      <div className="bg-[#fcf0e4] min-h-screen flex flex-col items-center justify-center gap-4">
        <ShoppingBag size={48} className="text-[#063c28] opacity-30" />
        <p className="font-serif text-2xl text-[#063c28]">Your cart is empty</p>
        <a href="/browse" className="bg-[#063c28] text-white px-6 py-3 rounded-lg text-sm hover:bg-[#0a5438] transition-colors">
          Browse books
        </a>
      </div>
    );
  }

  return (
    <div className="bg-[#fcf0e4] min-h-screen">
      <CheckoutSteps currentStep={2} />

      <div className="max-w-7xl mx-auto px-6 py-8 grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-6">

        {/* Left column with cart items, info form and delivery */}
        <div className="flex flex-col gap-5">

          {/* Cart items card */}
          <div className="glass-card p-5">
            <h2 className="font-serif text-lg text-[#063c28] flex items-center gap-2 mb-4">
              <ShoppingBag size={18} className="text-[#fb6c08]" /> Your cart
            </h2>
            {items.map((item) => (
              <div key={item.id} className="flex items-center gap-4 py-3 border-b border-[#f0e8e0] last:border-0 last:pb-0">
                <div
                  className="w-12 h-16 rounded shrink-0 flex items-center justify-center"
                  style={{ background: item.coverColor || "#e8864a" }}
                >
                  <span className="text-[9px] text-white text-center px-1 leading-tight font-serif">{item.title}</span>
                </div>
                <div className="flex-1">
                  <p className="font-serif text-sm font-medium text-[#111] mb-0.5">{item.title}</p>
                  <p className="text-xs text-[#888] mb-2">{item.author}</p>
                  <div className="flex items-center border border-[#ddd] rounded-lg overflow-hidden bg-[#fafafa] w-fit">
                    <button onClick={() => updateQuantity(item.id, item.quantity - 1)} className="w-7 h-7 flex items-center justify-center text-[#063c28] hover:bg-[#f0f7f4] text-sm">−</button>
                    <span className="w-7 text-center text-xs font-medium border-x border-[#eee]">{item.quantity}</span>
                    <button onClick={() => updateQuantity(item.id, item.quantity + 1)} className="w-7 h-7 flex items-center justify-center text-[#063c28] hover:bg-[#f0f7f4] text-sm">+</button>
                  </div>
                </div>
                <div className="flex flex-col items-end gap-2">
                  <p className="text-sm font-medium text-[#063c28]">KES {(item.price * item.quantity).toLocaleString()}</p>
                  <button onClick={() => removeItem(item.id)} className="text-[#ccc] hover:text-[#e05555] transition-colors" aria-label="Remove item">
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
            ))}
          </div>

          {/* Customer details form */}
          <div className="glass-card p-5">
            <h2 className="font-serif text-lg text-[#063c28] flex items-center gap-2 mb-1">
              <User size={18} className="text-[#fb6c08]" /> Your details
            </h2>
            <p className="font-hand text-[#fb6c08] text-sm mb-5">✦ Tell us where to send your books</p>

            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">First name</label>
                <input name="firstName" value={form.firstName} onChange={handleChange} placeholder="Amara" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
              </div>
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Last name</label>
                <input name="lastName" value={form.lastName} onChange={handleChange} placeholder="Wanjiku" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
              </div>
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Phone number</label>
                <input name="phone" value={form.phone} onChange={handleChange} placeholder="07XX XXX XXX" type="tel" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
              </div>
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Email (optional)</label>
                <input name="email" value={form.email} onChange={handleChange} placeholder="amara@gmail.com" type="email" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
              </div>
              <div className="col-span-2">
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Delivery address</label>
                <input name="address" value={form.address} onChange={handleChange} placeholder="Street, estate, building..." className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
              </div>
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Town / City</label>
                <input name="town" value={form.town} onChange={handleChange} placeholder="e.g. Kisumu" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
              </div>
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">County</label>
                <select name="county" value={form.county} onChange={handleChange} className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#333] outline-none cursor-pointer">
                  <option value="">Select county...</option>
                  <option>Nairobi</option><option>Mombasa</option><option>Kisumu</option>
                  <option>Nakuru</option><option>Kiambu</option><option>Machakos</option>
                  <option>Eldoret</option><option>Nyeri</option><option>Other</option>
                </select>
              </div>
              <div className="col-span-2">
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Order notes (optional)</label>
                <input name="notes" value={form.notes} onChange={handleChange} placeholder="e.g. Call before delivery, gate code..." className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none focus:border-[#063c28]" />
              </div>
            </div>
          </div>

          {/* Delivery zone selector */}
          <div className="glass-card p-5">
            <h2 className="font-serif text-lg text-[#063c28] flex items-center gap-2 mb-4">
              <Truck size={18} className="text-[#fb6c08]" /> Delivery options
            </h2>
            <div className="flex flex-col gap-2">
              {DELIVERY_ZONES.map((z) => (
                <label
                  key={z.id}
                  className={`flex items-center gap-3 border rounded-xl px-4 py-3 cursor-pointer transition-colors
                    ${zone === z.id ? "border-[#063c28] bg-[#f0f7f4]" : "border-[#ddd] bg-white hover:border-[#063c28]/40"}`}
                >
                  <input type="radio" name="zone" value={z.id} checked={zone === z.id} onChange={() => setZone(z.id)} className="accent-[#063c28]" />
                  <div className="flex-1">
                    <p className="text-sm font-medium text-[#1a1a1a]">{z.name}</p>
                    <p className="text-xs text-[#888]">{z.desc}</p>
                  </div>
                  <span className={`text-sm font-medium ${z.price === 0 ? "text-[#3b9c3c]" : "text-[#063c28]"}`}>
                    {z.price === 0 ? "Free" : `KES ${z.price}`}
                  </span>
                </label>
              ))}
            </div>
            <p className="text-xs text-[#888] mt-3 flex items-center gap-1">
              ℹ️ Delivery rate updates based on your county selection above.
            </p>
          </div>
        </div>

        {/* Right sticky order summary */}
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
              <span>Delivery</span>
              <span className="text-[#3b9c3c]">{selectedZone.price === 0 ? "Free" : `KES ${selectedZone.price}`}</span>
            </div>

            <div className="border-t border-[#e8ddd4] pt-3 mt-1 flex justify-between text-base font-medium text-[#063c28]">
              <span>Total</span>
              <span>KES {total.toLocaleString()}</span>
            </div>

            {/* Promo code input */}
            <div className="flex gap-2 my-4">
              <input
                type="text"
                value={promo}
                onChange={(e) => setPromo(e.target.value)}
                placeholder="Promo code"
                className="flex-1 px-3 py-2 border border-[#ccc] rounded-lg text-xs bg-white text-[#111] outline-none"
              />
              <button className="bg-[#063c28] text-white px-4 rounded-lg text-xs hover:bg-[#0a5438] transition-colors">Apply</button>
            </div>

            <button
              onClick={handleProceed}
              className="w-full bg-[#fb6c08] text-white py-4 rounded-xl font-serif text-base flex items-center justify-center gap-2 hover:bg-[#e05e00] transition-colors"
            >
              Proceed to payment →
            </button>

            <p className="flex items-center justify-center gap-1 text-xs text-[#aaa] mt-3">
              <Lock size={11} /> Secured with M-Pesa
            </p>

            {/* Payment method badges */}
            <div className="mt-4 pt-4 border-t border-[#f0e8e0]">
              <p className="text-[11px] text-[#aaa] text-center mb-2">We accept</p>
              <div className="flex justify-center gap-2">
                <span className="bg-[#4caf50] text-white text-[10px] font-medium px-3 py-1 rounded-md">M-PESA</span>
                <span className="bg-[#f0f0f0] text-[#555] text-[10px] font-medium px-3 py-1 rounded-md">Cash on Delivery</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
