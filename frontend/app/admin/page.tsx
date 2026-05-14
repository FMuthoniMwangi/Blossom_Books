import Link from "next/link";
import { LayoutDashboard, ShoppingBag, Books, Plus, Tag, Star, PenLine, FilePlus, Truck, Users, Settings, Bell } from "lucide-react";

/* Sidebar navigation items grouped by section */
type NavItem = {
  label: string;
  icon: any;
  href: string;
  badge?: number;
  active?: boolean;
};

type NavGroup = {
  section: string;
  items: NavItem[];
};

const NAV: NavGroup[] = [
  { section: "Overview", items: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/admin", active: true },
    { label: "Orders", icon: ShoppingBag, href: "/admin/orders", badge: 4 },
  ]},
  { section: "Catalogue", items: [
    { label: "Inventory", icon: Books, href: "/admin/inventory" },
    { label: "Add book", icon: Plus, href: "/admin/inventory/new" },
    { label: "Categories", icon: Tag, href: "/admin/categories" },
  ]},
  { section: "Content", items: [
    { label: "Editor's pick", icon: Star, href: "/admin/editor-pick" },
    { label: "Blog posts", icon: PenLine, href: "/admin/blog" },
    { label: "New post", icon: FilePlus, href: "/admin/blog/new" },
  ]},
  { section: "Settings", items: [
    { label: "Delivery rates", icon: Truck, href: "/admin/delivery" },
    { label: "Customers", icon: Users, href: "/admin/customers" },
    { label: "Settings", icon: Settings, href: "/admin/settings" },
  ]},
];

/* Placeholder for summary stat cards */
const STATS = [
  { label: "Total orders", value: "128", change: "+12 this week", up: true },
  { label: "Revenue (KES)", value: "94.2K", change: "+8% vs last month", up: true },
  { label: "Books in stock", value: "47", change: "3 low stock", up: false },
  { label: "Customers", value: "312", change: "+24 this month", up: true },
];

/* Placeholder for recent orders table */
const RECENT_ORDERS = [
  { ref: "#BB-04821", name: "Amara Wanjiku", amount: 3800, status: "Paid" },
  { ref: "#BB-04820", name: "Brian Otieno", amount: 1200, status: "Shipped" },
  { ref: "#BB-04819", name: "Cynthia Muthoni", amount: 750, status: "Pending" },
  { ref: "#BB-04818", name: "David Kamau", amount: 2150, status: "Paid" },
  { ref: "#BB-04817", name: "Esther Achieng", amount: 980, status: "Shipped" },
];

/* Placeholder stock levels for quick overview */
const STOCK_ITEMS = [
  { title: "Atomic Habits", author: "James Clear", stock: 12, color: "#e8864a" },
  { title: "Things Fall Apart", author: "Chinua Achebe", stock: 2, color: "#2d6a8f" },
  { title: "Americanah", author: "Chimamanda Adichie", stock: 8, color: "#7b5ea7" },
  { title: "Educated", author: "Tara Westover", stock: 1, color: "#3b9c3c" },
];

const STATUS_STYLES: Record<string, string> = {
  Paid: "bg-[#e0f0e6] text-[#1a6b36]",
  Shipped: "bg-[#e0edf8] text-[#1a4a7a]",
  Pending: "bg-[#fef3e2] text-[#b45d00]",
};

export default function AdminDashboard() {
  return (
    <div className="flex min-h-screen bg-[#f8f4ef]" style={{ fontFamily: "Poppins, sans-serif" }}>

      {/* Sidebar */}
      <aside className="w-56 shrink-0 bg-[#063c28] flex flex-col py-6 relative overflow-hidden">
        <svg className="vine-overlay" viewBox="0 0 220 640" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
          <g opacity="0.1" stroke="#a8e6c0" strokeWidth="1.5" fill="none">
            <path d="M0,580 C20,545 22,508 40,472 C58,436 78,424 86,390" />
            <ellipse cx="41" cy="470" rx="8" ry="4" transform="rotate(-18 41 470)" opacity="0.9" />
            <path d="M220,100 C200,135 198,172 180,208 C162,244 142,254 134,288" />
            <ellipse cx="182" cy="206" rx="8" ry="4" transform="rotate(25 182 206)" opacity="0.9" />
          </g>
        </svg>

        {/* Admin logo */}
        <div className="px-5 pb-5 border-b border-white/10 mb-4 relative z-10 font-serif text-[#fcf0e4] text-base flex items-center gap-2">
          🌸 Admin Panel
        </div>

        {/* Navigation sections */}
        {NAV.map((group) => (
          <div key={group.section} className="relative z-10">
            <p className="text-[10px] text-[#5a9a78] uppercase tracking-widest px-5 mt-4 mb-1">{group.section}</p>
            {group.items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className={`flex items-center gap-3 px-5 py-2.5 text-sm transition-colors border-l-2
                  ${item.active ? "text-[#fcf0e4] bg-white/8 border-[#fb6c08]" : "text-[#a8c5b5] hover:text-[#fcf0e4] hover:bg-white/6 border-transparent"}`}
              >
                <item.icon size={16} />
                {item.label}
                {"badge" in item && item.badge && (
                  <span className="ml-auto bg-[#fb6c08] text-white text-[10px] px-2 py-0.5 rounded-full">{item.badge}</span>
                )}
              </Link>
            ))}
          </div>
        ))}

        {/* Admin profile at bottom */}
        <div className="mt-auto px-5 pt-4 border-t border-white/10 relative z-10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#fb6c08] flex items-center justify-center text-xs font-medium text-white">BB</div>
            <div>
              <p className="text-xs text-[#fcf0e4] font-medium">Blossom Admin</p>
              <p className="text-[10px] text-[#5a9a78]">Store owner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Main content area */}
      <div className="flex-1 flex flex-col">

        {/* Top bar */}
        <div className="bg-white border-b border-[#e8ddd4] px-6 py-4 flex items-center justify-between">
          <div>
            <h1 className="font-serif text-xl text-[#063c28]">Good morning 🌸</h1>
            <p className="text-xs text-[#888]">{new Date().toLocaleDateString("en-KE", { weekday: "long", year: "numeric", month: "long", day: "numeric" })}</p>
          </div>
          <div className="flex items-center gap-3">
            <Link href="/admin/inventory/new" className="bg-[#063c28] text-white text-xs px-4 py-2 rounded-lg flex items-center gap-1.5 hover:bg-[#0a5438] transition-colors">
              <Plus size={13} /> Add book
            </Link>
            <button className="relative text-[#888] hover:text-[#063c28]" aria-label="Notifications">
              <Bell size={20} />
              <span className="absolute -top-0.5 -right-0.5 w-2 h-2 bg-[#fb6c08] rounded-full border border-white" />
            </button>
          </div>
        </div>

        <div className="p-6 flex flex-col gap-5">

          {/* Stat summary cards */}
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
            {STATS.map((s) => (
              <div key={s.label} className="bg-white rounded-xl border border-[#e8ddd4] p-4">
                <p className="text-[11px] text-[#aaa] mb-1">{s.label}</p>
                <p className="font-serif text-2xl text-[#063c28] font-bold mb-1">{s.value}</p>
                <p className={`text-[11px] flex items-center gap-1 ${s.up ? "text-[#3b9c3c]" : "text-[#e05555]"}`}>
                  {s.up ? "↑" : "↓"} {s.change}
                </p>
              </div>
            ))}
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-5">

            {/* Recent orders table */}
            <div className="bg-white rounded-xl border border-[#e8ddd4] p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-base text-[#063c28]">Recent orders</h2>
                <Link href="/admin/orders" className="text-xs text-[#fb6c08] hover:underline">View all →</Link>
              </div>
              {RECENT_ORDERS.map((o) => (
                <div key={o.ref} className="flex items-center gap-3 py-2.5 border-b border-[#f5f0eb] last:border-0 text-xs">
                  <span className="text-[#888] w-24 shrink-0">{o.ref}</span>
                  <span className="flex-1 font-medium text-[#111]">{o.name}</span>
                  <span className={`px-2 py-0.5 rounded-lg text-[10px] font-medium ${STATUS_STYLES[o.status]}`}>{o.status}</span>
                  <span className="font-medium text-[#063c28] w-20 text-right shrink-0">KES {o.amount.toLocaleString()}</span>
                </div>
              ))}
            </div>

            {/* Stock levels overview */}
            <div className="bg-white rounded-xl border border-[#e8ddd4] p-5">
              <div className="flex items-center justify-between mb-4">
                <h2 className="font-serif text-base text-[#063c28]">Stock levels</h2>
                <Link href="/admin/inventory" className="text-xs text-[#fb6c08] hover:underline">Manage →</Link>
              </div>
              {STOCK_ITEMS.map((b) => (
                <div key={b.title} className="flex items-center gap-3 py-2.5 border-b border-[#f5f0eb] last:border-0">
                  <div className="w-7 h-9 rounded shrink-0" style={{ background: b.color }} />
                  <div className="flex-1">
                    <p className="text-xs font-medium text-[#111]">{b.title}</p>
                    <p className="text-[10px] text-[#888]">{b.author}</p>
                  </div>
                  <span className={`text-xs font-medium ${b.stock <= 2 ? "text-[#e05555]" : "text-[#3b9c3c]"}`}>
                    {b.stock} left
                  </span>
                </div>
              ))}
            </div>
          </div>

          {/* Quick action buttons */}
          <div className="bg-white rounded-xl border border-[#e8ddd4] p-5">
            <h2 className="font-serif text-base text-[#063c28] mb-4">Quick actions</h2>
            <div className="grid grid-cols-3 md:grid-cols-6 gap-3">
              {[
                { label: "Add new book", icon: "📚", href: "/admin/inventory/new" },
                { label: "Update editor's pick", icon: "⭐", href: "/admin/editor-pick" },
                { label: "Write blog post", icon: "✍️", href: "/admin/blog/new" },
                { label: "Edit delivery rates", icon: "🚚", href: "/admin/delivery" },
                { label: "View all orders", icon: "🧾", href: "/admin/orders" },
                { label: "Sales report", icon: "📊", href: "/admin/reports" },
              ].map((a) => (
                <Link
                  key={a.label}
                  href={a.href}
                  className="bg-[#f8f4ef] border border-[#e8ddd4] rounded-xl py-4 px-2 flex flex-col items-center gap-2 text-xs text-[#555] text-center hover:bg-[#f0ece6] transition-colors"
                >
                  <span className="text-xl">{a.icon}</span>
                  {a.label}
                </Link>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
