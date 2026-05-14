"use client";

import { useState } from "react";
import Link from "next/link";
import { Search } from "lucide-react";

/* Delivery zone definitions with prices */
const GENRES = [
  { label: "All genres", count: 47 },
  { label: "African Literature", count: 12 },
  { label: "Self-help", count: 9 },
  { label: "Fiction", count: 11 },
  { label: "Academic", count: 6 },
  { label: "Biography", count: 5 },
  { label: "Poetry", count: 4 },
];

const SORT_OPTIONS = ["Popularity", "Price: low to high", "Price: high to low", "Newest first", "Top rated", "A to Z"];

const COVER_COLORS = ["#e8864a", "#2d6a8f", "#7b5ea7", "#3b9c3c", "#8b4513", "#6b3a6b", "#c47a3a", "#1a5c3a"];

/* Sample books used until real data loads */
const SAMPLE_BOOKS = [
  { id: "1", title: "Things Fall Apart", author: "Chinua Achebe", price: 750, genre: "African Literature", rating: 4.9, tag: "trending" },
  { id: "2", title: "Americanah", author: "Chimamanda Adichie", price: 850, genre: "African Literature", rating: 4.8, tag: "new" },
  { id: "3", title: "Homegoing", author: "Yaa Gyasi", price: 920, genre: "African Literature", rating: 4.7, tag: "editors-pick" },
  { id: "4", title: "Weep Not Child", author: "Ngugi wa Thiongo", price: 700, genre: "African Literature", rating: 4.5, tag: "trending" },
  { id: "5", title: "Purple Hibiscus", author: "Chimamanda Adichie", price: 780, genre: "African Literature", rating: 4.8, tag: "new" },
  { id: "6", title: "Atomic Habits", author: "James Clear", price: 1200, genre: "Self-help", rating: 4.9, tag: "trending" },
  { id: "7", title: "Educated", author: "Tara Westover", price: 980, genre: "Biography", rating: 4.7, tag: "new" },
  { id: "8", title: "The Midnight Library", author: "Matt Haig", price: 1100, genre: "Fiction", rating: 4.6, tag: "editors-pick" },
];

const TAG_STYLES: Record<string, string> = {
  trending: "bg-[#fde8d8] text-[#b84d00]",
  new: "bg-[#e0f0e6] text-[#1a6b36]",
  "editors-pick": "bg-[#f3eaff] text-[#6b3a9c]",
};

const TAG_LABELS: Record<string, string> = {
  trending: "Trending at uni",
  new: "New",
  "editors-pick": "Editor's pick",
};

export default function BrowsePage() {
  const [selectedGenre, setSelectedGenre] = useState("All genres");
  const [minPrice, setMinPrice] = useState(300);
  const [maxPrice, setMaxPrice] = useState(2500);
  const [sortBy, setSortBy] = useState("Popularity");
  const [search, setSearch] = useState("");

  /* Filter books based on selected genre, price range and search query */
  const filtered = SAMPLE_BOOKS.filter((b) => {
    const matchesGenre = selectedGenre === "All genres" || b.genre === selectedGenre;
    const matchesPrice = b.price >= minPrice && b.price <= maxPrice;
    const matchesSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
    return matchesGenre && matchesPrice && matchesSearch;
  });

  return (
    <div className="bg-[#fcf0e4] min-h-screen">

      {/* Browse hero with search bar */}
      <div className="bg-[#063c28] relative overflow-hidden">
        <svg className="vine-overlay" viewBox="0 0 1200 130" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g opacity="0.12" stroke="#a8e6c0" strokeWidth="1.5" fill="none">
            <path d="M1200,0 C1165,32 1148,66 1122,98 C1100,124 1074,128 1056,130" />
            <ellipse cx="1124" cy="96" rx="8" ry="4" transform="rotate(22 1124 96)" opacity="0.9" />
            <path d="M0,20 C28,48 32,78 55,104 C74,124 100,128 116,130" />
            <ellipse cx="57" cy="102" rx="8" ry="4" transform="rotate(-18 57 102)" opacity="0.9" />
          </g>
        </svg>
        <div className="max-w-7xl mx-auto px-6 py-10 relative z-10">
          <p className="font-hand text-[#fb6c08] text-base mb-1">✦ Browse the collection</p>
          <h1 className="font-serif text-3xl text-[#fcf0e4] mb-5">Find your next favourite read</h1>
          <div className="flex gap-3 max-w-2xl">
            <div className="relative flex-1">
              <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
              <input
                type="text"
                placeholder="Search by title, author or keyword..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                className="w-full pl-9 pr-3 py-3 rounded-lg text-sm font-[Poppins] bg-white text-[#111] outline-none"
              />
            </div>
            <button className="bg-[#fb6c08] text-white px-5 py-3 rounded-lg text-sm font-medium hover:bg-[#e05e00] transition-colors">
              Search
            </button>
          </div>
        </div>
      </div>

      {/* Main content area split into filters and book grid */}
      <div className="max-w-7xl mx-auto flex relative">

        {/* Left filter sidebar */}
        <aside className="w-56 shrink-0 px-4 py-6 border-r border-[#e0d4c8]">

          {/* Genre filter */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-3">
              <p className="font-serif text-sm text-[#063c28]">Genre</p>
              <button onClick={() => setSelectedGenre("All genres")} className="text-[10px] text-[#fb6c08]">Clear</button>
            </div>
            {GENRES.map((g) => (
              <button
                key={g.label}
                onClick={() => setSelectedGenre(g.label)}
                className={`w-full text-left flex items-center justify-between px-2.5 py-1.5 rounded-lg text-xs mb-0.5 transition-colors
                  ${selectedGenre === g.label ? "bg-[#063c28] text-[#fcf0e4] font-medium" : "text-[#555] hover:bg-[#063c28]/8 hover:text-[#063c28]"}`}
              >
                {g.label}
                <span className="opacity-60 text-[10px]">{g.count}</span>
              </button>
            ))}
          </div>

          <div className="h-px bg-[#e0d4c8] mb-6" />

          {/* Price range */}
          <div className="mb-6">
            <p className="font-serif text-sm text-[#063c28] mb-3">Price range</p>
            <div className="flex gap-2 items-center">
              <input
                type="number"
                value={minPrice}
                onChange={(e) => setMinPrice(Number(e.target.value))}
                className="flex-1 px-2 py-1.5 border border-[#ccc] rounded-lg text-xs bg-white text-[#111] outline-none"
                placeholder="Min"
              />
              <span className="text-[10px] text-[#aaa]">—</span>
              <input
                type="number"
                value={maxPrice}
                onChange={(e) => setMaxPrice(Number(e.target.value))}
                className="flex-1 px-2 py-1.5 border border-[#ccc] rounded-lg text-xs bg-white text-[#111] outline-none"
                placeholder="Max"
              />
            </div>
          </div>

          <div className="h-px bg-[#e0d4c8] mb-6" />

          {/* Rating filter */}
          <div className="mb-6">
            <p className="font-serif text-sm text-[#063c28] mb-3">Rating</p>
            {["5 stars ★★★★★", "4+ stars ★★★★☆", "3+ stars ★★★☆☆"].map((r) => (
              <label key={r} className="flex items-center gap-2 mb-2 cursor-pointer">
                <input type="checkbox" defaultChecked={r.includes("5") || r.includes("4")} className="accent-[#063c28]" />
                <span className="text-xs text-[#555]">{r}</span>
              </label>
            ))}
          </div>

          <div className="h-px bg-[#e0d4c8] mb-6" />

          {/* Tags filter */}
          <div className="mb-6">
            <p className="font-serif text-sm text-[#063c28] mb-3">Tags</p>
            {["Trending at uni", "Editor's pick", "New arrivals", "Kenyan authors"].map((t) => (
              <label key={t} className="flex items-center gap-2 mb-2 cursor-pointer">
                <input type="checkbox" className="accent-[#063c28]" />
                <span className="text-xs text-[#555]">{t}</span>
              </label>
            ))}
          </div>

          <button className="w-full bg-[#063c28] text-white py-2.5 rounded-lg text-sm font-serif hover:bg-[#0a5438] transition-colors mb-2">
            Apply filters
          </button>
          <button
            onClick={() => { setSelectedGenre("All genres"); setMinPrice(300); setMaxPrice(2500); setSearch(""); }}
            className="w-full border border-[#ccc] text-[#888] py-2 rounded-lg text-xs hover:bg-[#f5ede4] transition-colors"
          >
            Clear all
          </button>
        </aside>

        {/* Book results area */}
        <div className="flex-1 px-6 py-6">

          {/* Results count and sort */}
          <div className="flex items-center justify-between mb-4 flex-wrap gap-3">
            <p className="text-sm text-[#555]">
              Showing <strong className="text-[#063c28]">{filtered.length} books</strong>
              {selectedGenre !== "All genres" && ` · ${selectedGenre}`}
            </p>
            <div className="flex items-center gap-3">
              <span className="text-xs text-[#888]">Sort by</span>
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="border border-[#ccc] rounded-lg px-3 py-1.5 text-xs bg-white text-[#333] outline-none cursor-pointer"
              >
                {SORT_OPTIONS.map((o) => <option key={o}>{o}</option>)}
              </select>
            </div>
          </div>

          {/* Book grid */}
          {filtered.length === 0 ? (
            <p className="text-sm text-[#888] py-12 text-center">No books match your filters.</p>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
              {filtered.map((book, i) => (
                <Link key={book.id} href={`/book/${book.id}`}>
                  <div className="bg-white/90 rounded-xl border border-[#e8ddd4] overflow-hidden hover:shadow-md transition-shadow cursor-pointer">
                    <div className="h-[110px] flex items-center justify-center" style={{ background: COVER_COLORS[i % COVER_COLORS.length] }}>
                      <span className="font-serif text-xs text-white text-center px-2 leading-snug">{book.title}</span>
                    </div>
                    <div className="p-3">
                      <span className={`text-[10px] px-2 py-0.5 rounded-full inline-block mb-1 ${TAG_STYLES[book.tag]}`}>
                        {TAG_LABELS[book.tag]}
                      </span>
                      <p className="font-serif text-sm text-[#1a1a1a] leading-tight mb-1">{book.title}</p>
                      <p className="text-xs text-[#888] mb-1">{book.author}</p>
                      <p className="text-[#fb6c08] text-xs mb-2">{"★".repeat(Math.floor(book.rating))} <span className="text-[#aaa]">{book.rating}</span></p>
                      <div className="flex items-center justify-between">
                        <span className="text-sm font-medium text-[#063c28]">KES {book.price.toLocaleString()}</span>
                        <button className="bg-[#063c28] text-white rounded-md w-7 h-7 flex items-center justify-center text-base hover:bg-[#0a5438] transition-colors">
                          +
                        </button>
                      </div>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
