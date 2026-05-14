import Link from "next/link";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Blossom Books — Your Online Bookstore",
};

/* Fetch all books from the backend */
async function getBooks() {
  const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";
  try {
    const res = await fetch(`${API}/books`, { cache: "no-store" });
    if (!res.ok) return [];
    const data = await res.json();
    return Array.isArray(data) ? data : [];
  } catch {
    return [];
  }
}

/* Placeholder cover colors for books without a cover image */
const COVER_COLORS = ["#e8864a", "#2d6a8f", "#7b5ea7", "#3b9c3c", "#8b4513", "#6b3a6b", "#c47a3a", "#1a5c3a"];

export default async function HomePage() {
  const books = await getBooks();
  const newArrivals = books.slice(0, 8);

  return (
    <div className="bg-[#fcf0e4] min-h-screen">

      {/* Hero section */}
      <section className="bg-[#063c28] relative overflow-hidden">
        <svg className="vine-overlay" viewBox="0 0 1200 420" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g opacity="0.12" stroke="#a8e6c0" strokeWidth="2" fill="none">
            <path d="M0,380 C40,320 60,260 90,200 C120,140 160,110 180,60 C195,22 190,5 210,0" />
            <path d="M90,200 C70,215 50,222 40,242 C30,262 36,284 20,300" />
            <path d="M90,200 C110,185 128,172 132,150 C136,128 122,108 130,88" />
            <ellipse cx="92" cy="197" rx="10" ry="6" transform="rotate(-20 92 197)" opacity="0.9" />
            <ellipse cx="55" cy="230" rx="8" ry="5" transform="rotate(35 55 230)" opacity="0.8" />
            <path d="M1200,0 C1160,55 1145,112 1110,165 C1075,218 1035,232 1020,288 C1008,336 1020,375 1005,410" />
            <path d="M1110,165 C1128,150 1148,142 1154,122 C1160,102 1148,82 1156,62" />
            <ellipse cx="1112" cy="162" rx="10" ry="6" transform="rotate(28 1112 162)" opacity="0.9" />
          </g>
        </svg>

        <div className="max-w-7xl mx-auto px-6 py-20 relative z-10 grid grid-cols-1 md:grid-cols-2 gap-12 items-center">
          <div>
            <span className="bg-[#fb6c08] text-white text-xs px-3 py-1 rounded-full inline-block mb-5">
              ✦ New arrivals this week
            </span>
            <h1 className="font-serif text-5xl text-[#fcf0e4] leading-tight mb-5">
              Your next <span className="text-[#fb6c08]">obsession</span> is one page away.
            </h1>
            <p className="text-[#a8c5b5] text-sm leading-relaxed mb-8">
              Curated reads for bookworms, students and curious minds across Kenya.
            </p>
            <div className="flex gap-3">
              <Link
                href="/browse"
                className="bg-[#fb6c08] text-white px-6 py-3 rounded-lg text-sm font-medium hover:bg-[#e05e00] transition-colors"
              >
                Browse books
              </Link>
              <Link
                href="#editors-pick"
                className="border border-[#fcf0e4] text-[#fcf0e4] px-6 py-3 rounded-lg text-sm hover:bg-white/10 transition-colors"
              >
                This month&apos;s pick
              </Link>
            </div>
          </div>

          {/* Stacked book spines illustration */}
          <div className="hidden md:flex items-end justify-center gap-3">
            {["The Alchemist", "Americanah", "Homegoing", "Things Fall Apart"].map((title, i) => (
              <div
                key={title}
                className="rounded-lg flex items-end justify-center pb-2"
                style={{
                  background: COVER_COLORS[i],
                  width: 70,
                  height: [100, 115, 105, 95][i],
                }}
              >
                <span className="font-serif text-[10px] text-white text-center px-1 leading-tight">{title}</span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* New arrivals grid */}
      <section className="max-w-7xl mx-auto px-6 py-14 relative">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-serif text-3xl text-[#063c28]">New arrivals</h2>
          <Link href="/browse" className="text-xs text-[#fb6c08] hover:underline">See all →</Link>
        </div>

        {newArrivals.length === 0 ? (
          <p className="text-[#888] text-sm">No books available yet.</p>
        ) : (
          <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-5">
            {newArrivals.map((book, i) => (
              <Link key={book.id} href={`/book/${book.id}`}>
                <div className="bg-white/90 rounded-xl border border-[#e8ddd4] overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                  <div
                    className="h-32 flex items-center justify-center"
                    style={{ background: book.cover_image ? undefined : COVER_COLORS[i % COVER_COLORS.length] }}
                  >
                    {book.cover_image ? (
                      <img src={book.cover_image} alt={book.title} className="h-full w-full object-cover" />
                    ) : (
                      <span className="font-serif text-xs text-white text-center px-3 leading-snug">{book.title}</span>
                    )}
                  </div>
                  <div className="p-3">
                    <span className="text-[10px] bg-[#fde8d8] text-[#b84d00] px-2 py-0.5 rounded-full inline-block mb-1">
                      {i % 2 === 0 ? "Trending at uni" : "New"}
                    </span>
                    <p className="font-serif text-sm text-[#1a1a1a] leading-tight mb-1">{book.title}</p>
                    <p className="text-xs text-[#888] mb-2">{book.author}</p>
                    <div className="flex items-center justify-between">
                      <span className="text-sm font-medium text-[#063c28]">KES {book.price.toLocaleString()}</span>
                      <button
                        className="bg-[#063c28] text-white rounded-md w-7 h-7 flex items-center justify-center text-base hover:bg-[#0a5438] transition-colors"
                        aria-label={`Add ${book.title} to cart`}
                      >
                        +
                      </button>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </section>

      {/* Editors monthly pick */}
      <section id="editors-pick" className="max-w-7xl mx-auto px-6 pb-14">
        <div className="bg-[#063c28] rounded-2xl p-8 md:p-10 grid grid-cols-1 md:grid-cols-2 gap-8 items-center relative overflow-hidden">
          <svg className="vine-overlay" viewBox="0 0 800 280" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
            <g opacity="0.14" stroke="#a8e6c0" strokeWidth="1.5" fill="none">
              <path d="M0,240 C30,200 40,158 65,120 C90,82 118,70 128,35 C134,12 130,0 142,0" />
              <path d="M65,120 C50,132 35,138 28,155 C20,172 26,190 14,204" />
              <ellipse cx="66" cy="118" rx="9" ry="5" transform="rotate(-18 66 118)" opacity="0.9" />
              <path d="M800,40 C770,75 760,112 735,146 C710,180 682,190 672,226 C664,256 670,272 656,280" />
              <ellipse cx="737" cy="144" rx="9" ry="5" transform="rotate(22 737 144)" opacity="0.9" />
            </g>
          </svg>
          <div className="relative z-10 flex flex-col items-center">
            <div className="w-28 h-40 bg-[#fb6c08] rounded-lg flex items-center justify-center shadow-lg">
              <span className="font-serif text-sm text-white text-center px-3 leading-snug">Things Fall Apart</span>
            </div>
            <p className="text-xs text-[#a8c5b5] mt-3">Chinua Achebe</p>
          </div>
          <div className="relative z-10">
            <p className="font-hand text-[#fb6c08] text-lg mb-2">✦ Editor&apos;s pick — {new Date().toLocaleString("default", { month: "long", year: "numeric" })}</p>
            <h3 className="font-serif text-2xl text-[#fcf0e4] mb-1">Things Fall Apart</h3>
            <p className="text-sm text-[#a8c5b5] mb-3">Chinua Achebe · KES 750</p>
            <div className="text-[#fb6c08] text-base mb-4">★★★★★</div>
            <p className="text-sm text-[#c8ddd5] italic leading-relaxed mb-6">
              "A masterpiece that every African student must read. Achebe writes with a quiet power that stays with you long after the last page."
            </p>
            <Link
              href="/book/editors-pick"
              className="bg-[#fb6c08] text-white px-5 py-2.5 rounded-lg text-sm font-medium hover:bg-[#e05e00] transition-colors inline-block"
            >
              Add to cart — KES 750
            </Link>
          </div>
        </div>
      </section>

      {/* Blog preview */}
      <section className="max-w-7xl mx-auto px-6 pb-16">
        <div className="flex items-baseline justify-between mb-8">
          <h2 className="font-serif text-3xl text-[#063c28]">From the blog</h2>
          <Link href="/blog" className="text-xs text-[#fb6c08] hover:underline">Read all posts →</Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
          {[
            { cat: "For when you're procrastinating", title: "5 books to read instead of studying", date: "May 3, 2026", read: "4 min", bg: "#fde8d8", slug: "5-books-instead-of-studying" },
            { cat: "African lit", title: "Why Kenyan stories deserve more shelf space", date: "Apr 20, 2026", read: "6 min", bg: "#e0f0e6", slug: "kenyan-stories-shelf-space" },
            { cat: "Mood reads", title: "Books to read when you need a reset", date: "Apr 10, 2026", read: "3 min", bg: "#ede0f0", slug: "books-for-a-reset" },
          ].map((post) => (
            <Link key={post.slug} href={`/blog/${post.slug}`}>
              <div className="bg-white/90 rounded-xl border border-[#e8ddd4] overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                <div className="h-24 flex items-center justify-center" style={{ background: post.bg }}>
                  <span className="text-3xl">📖</span>
                </div>
                <div className="p-4">
                  <p className="text-[10px] text-[#fb6c08] uppercase tracking-wide mb-1">{post.cat}</p>
                  <p className="font-serif text-sm text-[#1a1a1a] leading-snug mb-2">{post.title}</p>
                  <p className="text-[10px] text-[#aaa]">{post.date} · {post.read} read</p>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>
    </div>
  );
}
