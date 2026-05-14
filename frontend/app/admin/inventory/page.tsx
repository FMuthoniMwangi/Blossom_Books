"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import { Search, Plus, Edit2, Eye, Trash2, Download, X } from "lucide-react";

const API = process.env.NEXT_PUBLIC_API_URL || "http://localhost:5000";

type Book = {
  id: string;
  title: string;
  author: string;
  price: number;
  stock: number;
  description?: string;
  cover_image?: string;
  created_at?: string;
};

const STATUS_LABELS: Record<string, string> = {
  in: "In stock",
  low: "Low stock",
  out: "Out of stock",
};

const STATUS_STYLES: Record<string, string> = {
  in: "bg-[#e0f0e6] text-[#1a6b36]",
  low: "bg-[#fef3e2] text-[#b45d00]",
  out: "bg-[#fde8e8] text-[#a02020]",
};

/* Determine stock status label from quantity */
function stockStatus(qty: number) {
  if (qty === 0) return "out";
  if (qty <= 3) return "low";
  return "in";
}

/* Stock bar fill color based on status */
function barColor(qty: number) {
  if (qty === 0) return "#e05555";
  if (qty <= 3) return "#fb6c08";
  return "#3b9c3c";
}

const EMPTY_FORM = { title: "", author: "", price: "", stock: "", category: "African Literature", description: "", cover_image: "" };

export default function InventoryPage() {
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState("");
  const [filterStock, setFilterStock] = useState("All stock");
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState(EMPTY_FORM);
  const [saving, setSaving] = useState(false);

  /* Load books from the backend on first render */
  useEffect(() => {
    fetch(`${API}/books`)
      .then((r) => r.json())
      .then((data) => setBooks(Array.isArray(data) ? data : []))
      .catch(() => {});
  }, []);

  /* Filter books by search input and stock status */
  const filtered = books.filter((b) => {
    const matchSearch = b.title.toLowerCase().includes(search.toLowerCase()) || b.author.toLowerCase().includes(search.toLowerCase());
    const status = stockStatus(b.stock ?? 0);
    const matchStock = filterStock === "All stock" || STATUS_LABELS[status] === filterStock;
    return matchSearch && matchStock;
  });

  function handleChange(e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  /* Submit new book to backend then refresh the list */
  async function handleSave() {
    if (!form.title || !form.author || !form.price || !form.stock) {
      alert("Please fill in title, author, price and stock.");
      return;
    }
    setSaving(true);
    try {
      const res = await fetch(`${API}/books`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          title: form.title,
          author: form.author,
          price: Number(form.price),
          stock: Number(form.stock),
          description: form.description,
          cover_image: form.cover_image,
        }),
      });
      if (res.ok) {
        const newBook = await res.json();
        setBooks((prev) => [newBook, ...prev]);
        setForm(EMPTY_FORM);
        setShowModal(false);
      }
    } catch {
      alert("Failed to save book. Check the backend connection.");
    } finally {
      setSaving(false);
    }
  }

  async function handleDelete(id: string) {
    if (!confirm("Delete this book from inventory?")) return;
    await fetch(`${API}/books/${id}`, { method: "DELETE" });
    setBooks((prev) => prev.filter((b) => b.id !== id));
  }

  return (
    <div className="p-6">

      {/* Page header */}
      <div className="flex items-center justify-between mb-6">
        <div>
          <h1 className="font-serif text-2xl text-[#063c28]">Inventory</h1>
          <p className="text-xs text-[#888]">Manage your books, prices and stock levels</p>
        </div>
        <div className="flex gap-2">
          <button className="border border-[#ccc] bg-white text-[#555] text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 hover:bg-[#f5ede4] transition-colors">
            <Download size={13} /> Export CSV
          </button>
          <button
            onClick={() => setShowModal(true)}
            className="bg-[#063c28] text-white text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 hover:bg-[#0a5438] transition-colors"
          >
            <Plus size={13} /> Add book
          </button>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-6">
        {[
          { label: "Total books", value: books.length },
          { label: "Total stock", value: books.reduce((s, b) => s + (b.stock ?? 0), 0) },
          { label: "Low stock", value: books.filter((b) => stockStatus(b.stock ?? 0) === "low").length },
          { label: "Out of stock", value: books.filter((b) => stockStatus(b.stock ?? 0) === "out").length },
        ].map((s) => (
          <div key={s.label} className="bg-white rounded-xl border border-[#e8ddd4] p-4">
            <p className="text-[11px] text-[#aaa] mb-1">{s.label}</p>
            <p className="font-serif text-2xl text-[#063c28] font-bold">{s.value}</p>
          </div>
        ))}
      </div>

      {/* Search and filter toolbar */}
      <div className="flex gap-3 mb-4 flex-wrap">
        <div className="relative flex-1 min-w-[200px]">
          <Search size={14} className="absolute left-3 top-1/2 -translate-y-1/2 text-[#aaa]" />
          <input
            type="text"
            placeholder="Search by title or author..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full pl-9 pr-3 py-2.5 border border-[#ddd] rounded-lg text-xs bg-white text-[#111] outline-none focus:border-[#063c28]"
          />
        </div>
        <select
          value={filterStock}
          onChange={(e) => setFilterStock(e.target.value)}
          className="border border-[#ddd] rounded-lg px-3 py-2.5 text-xs bg-white text-[#555] outline-none cursor-pointer"
        >
          {["All stock", "In stock", "Low stock", "Out of stock"].map((o) => <option key={o}>{o}</option>)}
        </select>
      </div>

      {/* Books table */}
      <div className="bg-white rounded-xl border border-[#e8ddd4] overflow-hidden">
        <table className="w-full text-xs border-collapse">
          <thead>
            <tr className="bg-[#f8f4ef] border-b border-[#e8ddd4] text-[10px] text-[#888] uppercase tracking-wide">
              <th className="text-left px-4 py-3">Book</th>
              <th className="text-left px-4 py-3">Price</th>
              <th className="text-left px-4 py-3">Stock</th>
              <th className="text-left px-4 py-3">Status</th>
              <th className="text-left px-4 py-3">Actions</th>
            </tr>
          </thead>
          <tbody>
            {filtered.length === 0 ? (
              <tr><td colSpan={5} className="text-center py-10 text-[#888]">No books found.</td></tr>
            ) : filtered.map((b) => {
              const status = stockStatus(b.stock ?? 0);
              const fillPct = Math.min(100, ((b.stock ?? 0) / 20) * 100);
              return (
                <tr key={b.id} className="border-b border-[#f5f0eb] last:border-0 hover:bg-[#fdf9f5] transition-colors">
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-3">
                      <div className="w-7 h-9 rounded shrink-0 bg-[#e8864a]" />
                      <div>
                        <p className="font-medium text-[#111]">{b.title}</p>
                        <p className="text-[10px] text-[#888]">{b.author}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-4 py-3 text-[#063c28] font-medium">KES {b.price.toLocaleString()}</td>
                  <td className="px-4 py-3">
                    <div className="flex items-center gap-2">
                      <div className="w-14 h-1.5 bg-[#eee] rounded-full overflow-hidden">
                        <div className="h-full rounded-full" style={{ width: `${fillPct}%`, background: barColor(b.stock ?? 0) }} />
                      </div>
                      <span className="text-[#555]">{b.stock ?? 0}</span>
                    </div>
                  </td>
                  <td className="px-4 py-3">
                    <span className={`text-[10px] px-2 py-0.5 rounded-lg font-medium ${STATUS_STYLES[status]}`}>
                      {STATUS_LABELS[status]}
                    </span>
                  </td>
                  <td className="px-4 py-3">
                    <div className="flex gap-1.5">
                      <Link href={`/admin/inventory/${b.id}`} className="w-7 h-7 border border-[#ddd] rounded-lg flex items-center justify-center hover:border-[#063c28] hover:text-[#063c28] transition-colors text-[#555]">
                        <Edit2 size={12} />
                      </Link>
                      <Link href={`/book/${b.id}`} className="w-7 h-7 border border-[#ddd] rounded-lg flex items-center justify-center hover:border-[#063c28] hover:text-[#063c28] transition-colors text-[#555]">
                        <Eye size={12} />
                      </Link>
                      <button onClick={() => handleDelete(b.id)} className="w-7 h-7 border border-[#ddd] rounded-lg flex items-center justify-center hover:border-[#a02020] hover:text-[#a02020] transition-colors text-[#555]">
                        <Trash2 size={12} />
                      </button>
                    </div>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      {/* Add book modal */}
      {showModal && (
        <div className="fixed inset-0 bg-[#063c28]/50 z-50 flex items-center justify-center p-4" onClick={() => setShowModal(false)}>
          <div className="bg-[#fcf0e4] rounded-2xl w-full max-w-md p-8 relative border border-[#ddd0c4]" onClick={(e) => e.stopPropagation()}>
            <button onClick={() => setShowModal(false)} className="absolute top-4 right-4 bg-white border border-[#ccc] rounded-full w-8 h-8 flex items-center justify-center hover:bg-[#f0e8e0] transition-colors">
              <X size={14} />
            </button>

            <h2 className="font-serif text-xl text-[#063c28] mb-1">Add new book</h2>
            <p className="font-hand text-[#fb6c08] text-sm mb-5">✦ Fill in the book details below</p>

            <div className="grid grid-cols-2 gap-3 mb-3">
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Title</label>
                <input name="title" value={form.title} onChange={handleChange} placeholder="Book title" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none" />
              </div>
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Author</label>
                <input name="author" value={form.author} onChange={handleChange} placeholder="Author name" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none" />
              </div>
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Price (KES)</label>
                <input name="price" type="number" value={form.price} onChange={handleChange} placeholder="e.g. 1200" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none" />
              </div>
              <div>
                <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Stock quantity</label>
                <input name="stock" type="number" value={form.stock} onChange={handleChange} placeholder="e.g. 10" className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none" />
              </div>
            </div>

            <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Category</label>
            <select name="category" value={form.category} onChange={handleChange} className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#333] outline-none mb-3">
              {["African Literature", "Self-help", "Fiction", "Academic", "Biography", "Poetry"].map((c) => <option key={c}>{c}</option>)}
            </select>

            <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Description</label>
            <textarea name="description" value={form.description} onChange={handleChange} placeholder="Short description of the book..." className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none resize-none min-h-[72px] mb-3" />

            <label className="text-[11px] text-[#555] uppercase tracking-wide font-medium block mb-1">Cover image URL</label>
            <input name="cover_image" value={form.cover_image} onChange={handleChange} placeholder="https://..." className="w-full px-3 py-2.5 border border-[#ccc] rounded-lg text-sm bg-white text-[#111] outline-none mb-4" />

            <button onClick={handleSave} disabled={saving} className="w-full bg-[#063c28] text-white py-3.5 rounded-xl font-serif text-sm hover:bg-[#0a5438] transition-colors disabled:opacity-60">
              {saving ? "Saving..." : "Save book to inventory"}
            </button>
          </div>
        </div>
      )}
    </div>
  );
}
