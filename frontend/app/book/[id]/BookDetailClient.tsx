"use client";

import { useState } from "react";
import Link from "next/link";
import { useCart } from "@/context/CartContext";
import { ShoppingBag, Zap, Heart, Clock, Truck, ShieldCheck, X, ChevronRight, UserCircle } from "lucide-react";
import { useRouter } from "next/navigation";

const COVER_COLORS = ["#e8864a", "#2d6a8f", "#7b5ea7", "#3b9c3c", "#8b4513", "#6b3a6b", "#c47a3a"];

type Book = {
  id: string;
  title: string;
  author: string;
  price: number;
  description?: string;
  cover_image?: string;
  stock?: number;
};

export default function BookDetailClient({ book, related }: { book: Book; related: Book[] }) {
  const { addItem } = useCart();
  const router = useRouter();
  const [qty, setQty] = useState(1);
  const [showAuthor, setShowAuthor] = useState(false);
  const [wishlisted, setWishlisted] = useState(false);

  const coverColor = COVER_COLORS[book.title.charCodeAt(0) % COVER_COLORS.length];
  const inStock = !book.stock || book.stock > 0;

  /* Add selected quantity to cart */
  function handleAddToCart() {
    for (let i = 0; i < qty; i++) {
      addItem({
        id: book.id,
        title: book.title,
        author: book.author,
        price: book.price,
        coverColor,
      });
    }
  }

  /* Add to cart then navigate straight to checkout */
  function handleBuyNow() {
    handleAddToCart();
    router.push("/cart");
  }

  return (
    <div className="bg-[#fcf0e4] min-h-screen">

      {/* Breadcrumb navigation */}
      <div className="max-w-7xl mx-auto px-6 py-4 text-xs text-[#888]">
        <Link href="/" className="text-[#063c28] hover:underline">Home</Link>
        <span className="mx-2">›</span>
        <Link href="/browse" className="text-[#063c28] hover:underline">Browse</Link>
        <span className="mx-2">›</span>
        {book.title}
      </div>

      {/* Main book detail grid */}
      <div className="max-w-7xl mx-auto px-6 pb-16 grid grid-cols-1 md:grid-cols-[280px_1fr] gap-10 relative">
        <svg className="vine-overlay pointer-events-none" viewBox="0 0 1200 700" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g opacity="0.06" stroke="#4a7c5a" strokeWidth="2" fill="none">
            <path d="M0,600 C30,555 35,510 60,468 C85,426 115,410 125,368" />
            <path d="M60,468 C44,480 28,486 20,502" />
            <ellipse cx="62" cy="465" rx="9" ry="5" transform="rotate(-20 62 465)" opacity="0.9" />
            <path d="M1200,500 C1170,458 1165,415 1138,375 C1111,335 1082,322 1072,282" />
            <ellipse cx="1140" cy="372" rx="9" ry="5" transform="rotate(25 1140 372)" opacity="0.9" />
          </g>
        </svg>

        {/* Left column with cover and delivery badges */}
        <div className="flex flex-col gap-5 relative z-10">
          <div
            className="w-full max-w-[220px] h-[310px] rounded-xl flex items-center justify-center shadow-lg relative overflow-hidden"
            style={{ background: book.cover_image ? undefined : coverColor }}
          >
            {book.cover_image ? (
              <img src={book.cover_image} alt={book.title} className="w-full h-full object-cover" />
            ) : (
              <p className="font-serif text-lg text-white text-center px-5 leading-snug">{book.title}</p>
            )}
          </div>

          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2 bg-white/85 rounded-lg px-3 py-2 border border-[#e8ddd4] text-xs text-[#444]">
              <Clock size={14} className="text-[#063c28]" />
              ~5 hr read · 200+ pages
            </div>
            <div className="flex items-center gap-2 bg-white/85 rounded-lg px-3 py-2 border border-[#e8ddd4] text-xs text-[#444]">
              <Truck size={14} className="text-[#063c28]" />
              Delivery in 2–5 business days
            </div>
            <div className="flex items-center gap-2 bg-white/85 rounded-lg px-3 py-2 border border-[#e8ddd4] text-xs text-[#444]">
              <ShieldCheck size={14} className="text-[#063c28]" />
              Secure M-Pesa checkout
            </div>
          </div>
        </div>

        {/* Right column with info, buttons, author popup trigger */}
        <div className="relative z-10">
          <span className="text-[11px] bg-[#fde8d8] text-[#b84d00] px-2.5 py-0.5 rounded-full inline-block mb-3">
            Trending at uni
          </span>
          <h1 className="font-serif text-4xl text-[#063c28] mb-2 leading-tight">{book.title}</h1>
          <p className="text-sm text-[#555] mb-4">
            by <strong>{book.author}</strong>
          </p>

          {/* Star rating */}
          <div className="flex items-center gap-2 mb-5">
            <span className="text-[#fb6c08] text-base">★★★★★</span>
            <span className="text-xs text-[#888]">4.8 · 214 reviews</span>
          </div>

          <div className="h-px bg-[#e0d4c8] mb-5" />

          {/* Price and stock */}
          <div className="flex items-baseline gap-3 mb-5">
            <span className="font-serif text-3xl text-[#063c28] font-bold">KES {book.price.toLocaleString()}</span>
            <span className="text-xs bg-[#e0f0e6] text-[#3b9c3c] px-2.5 py-0.5 rounded-full">
              {inStock ? "✓ In stock" : "Out of stock"}
            </span>
          </div>

          {/* Quantity selector */}
          <div className="flex items-center gap-4 mb-6">
            <span className="text-sm text-[#555]">Quantity</span>
            <div className="flex items-center border border-[#ccc] rounded-lg overflow-hidden bg-white">
              <button onClick={() => setQty(Math.max(1, qty - 1))} className="w-9 h-9 flex items-center justify-center text-[#063c28] hover:bg-[#f0f7f4] text-lg">−</button>
              <span className="w-9 text-center text-sm font-medium border-x border-[#eee]">{qty}</span>
              <button onClick={() => setQty(qty + 1)} className="w-9 h-9 flex items-center justify-center text-[#063c28] hover:bg-[#f0f7f4] text-lg">+</button>
            </div>
          </div>

          {/* Action buttons */}
          <div className="flex gap-3 mb-6">
            <button
              onClick={handleAddToCart}
              disabled={!inStock}
              className="flex-1 bg-[#063c28] text-white py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#0a5438] transition-colors disabled:opacity-50"
            >
              <ShoppingBag size={15} /> Add to cart
            </button>
            <button
              onClick={handleBuyNow}
              disabled={!inStock}
              className="flex-1 bg-[#fb6c08] text-white py-3 rounded-lg text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#e05e00] transition-colors disabled:opacity-50"
            >
              <Zap size={15} /> Buy now
            </button>
            <button
              onClick={() => setWishlisted(!wishlisted)}
              className="bg-white border border-[#ccc] px-4 rounded-lg hover:bg-[#f5ede4] transition-colors"
              aria-label="Add to wishlist"
            >
              <Heart size={18} className={wishlisted ? "fill-[#fb6c08] text-[#fb6c08]" : "text-[#063c28]"} />
            </button>
          </div>

          <div className="h-px bg-[#e0d4c8] mb-5" />

          {/* Book description */}
          <h2 className="font-serif text-base text-[#063c28] mb-2">About this book</h2>
          <p className="text-sm text-[#555] leading-relaxed mb-5">
            {book.description || "A captivating read that will stay with you long after the last page. Part of our curated collection of must-read titles."}
          </p>

          {/* About the author button that opens a popup */}
          <button
            onClick={() => setShowAuthor(true)}
            className="w-full flex items-center gap-3 bg-[#063c28] text-[#fcf0e4] rounded-xl px-4 py-3.5 text-sm font-medium hover:bg-[#0a5438] transition-colors mb-5"
          >
            <UserCircle size={18} className="text-[#fb6c08]" />
            About the author — {book.author}
            <ChevronRight size={15} className="ml-auto text-[#a8c5b5]" />
          </button>

          {/* Book metadata grid */}
          <div className="grid grid-cols-2 gap-3">
            {[
              { label: "Genre", value: "African Literature" },
              { label: "Language", value: "English" },
              { label: "Est. read time", value: "~5 hours" },
              { label: "In stock", value: book.stock ? `${book.stock} copies` : "Available" },
            ].map(({ label, value }) => (
              <div key={label} className="bg-white/75 rounded-lg px-3 py-2.5 border border-[#e8ddd4]">
                <p className="text-[10px] text-[#aaa] uppercase tracking-wide mb-0.5">{label}</p>
                <p className="text-sm text-[#333] font-medium">{value}</p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Related books section */}
      {related.length > 0 && (
        <section className="max-w-7xl mx-auto px-6 pb-16">
          <h2 className="font-serif text-2xl text-[#063c28] mb-6">You might also like</h2>
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            {related.map((r, i) => (
              <Link key={r.id} href={`/book/${r.id}`}>
                <div className="bg-white/90 rounded-xl border border-[#e8ddd4] overflow-hidden hover:shadow-md transition-shadow">
                  <div className="h-24 flex items-center justify-center" style={{ background: COVER_COLORS[i % COVER_COLORS.length] }}>
                    <span className="font-serif text-xs text-white text-center px-2 leading-tight">{r.title}</span>
                  </div>
                  <div className="p-3">
                    <p className="font-serif text-xs text-[#1a1a1a] mb-0.5">{r.title}</p>
                    <p className="text-[10px] text-[#888] mb-1">{r.author}</p>
                    <p className="text-xs font-medium text-[#063c28]">KES {r.price.toLocaleString()}</p>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Author popup overlay */}
      {showAuthor && (
        <div
          className="fixed inset-0 bg-[#063c28]/55 z-50 flex items-center justify-center p-4"
          onClick={() => setShowAuthor(false)}
        >
          <div
            className="bg-[#fcf0e4] rounded-2xl w-full max-w-md p-8 relative border border-[#ddd0c4] overflow-hidden"
            onClick={(e) => e.stopPropagation()}
          >
            {/* Close button */}
            <button
              onClick={() => setShowAuthor(false)}
              className="absolute top-4 right-4 bg-white border border-[#ccc] rounded-full w-8 h-8 flex items-center justify-center hover:bg-[#f0e8e0] transition-colors"
              aria-label="Close author popup"
            >
              <X size={14} />
            </button>

            {/* Author initials avatar */}
            <div className="float-right ml-4 mb-3 w-16 h-16 rounded-full bg-[#063c28] border-2 border-[#fb6c08] flex items-center justify-center font-serif text-xl text-[#fcf0e4]">
              {book.author.split(" ").map((n) => n[0]).join("").slice(0, 2)}
            </div>

            <p className="font-hand text-[#fb6c08] text-base mb-1">✦ About the author</p>
            <h3 className="font-serif text-2xl text-[#000] mb-1">{book.author}</h3>
            <p className="text-xs text-[#333] mb-4">Author · Writer · Storyteller</p>

            <div className="h-px bg-[#ddd0c4] mb-4 clear-both" />

            <p className="text-sm text-[#111] leading-relaxed mb-3">
              {book.author} is the acclaimed author of <em>{book.title}</em> and several other celebrated works. Their writing has touched readers across generations and continues to be a staple in academic and literary circles worldwide.
            </p>
            <p className="text-sm text-[#111] leading-relaxed mb-5">
              Known for vivid storytelling and deep cultural insight, this author&apos;s work explores identity, society and the human experience with clarity and power.
            </p>

            {/* Genre tags */}
            <div className="flex flex-wrap gap-2">
              {["Contemporary fiction", "Literary fiction", "Cultural writing"].map((tag) => (
                <span key={tag} className="text-[11px] bg-[#e8f4ec] text-[#0d3d1a] border border-[#c0ddc8] px-3 py-1 rounded-full font-medium">
                  {tag}
                </span>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
