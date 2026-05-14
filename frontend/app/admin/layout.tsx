import Link from "next/link";
import { LayoutDashboard, ShoppingBag, BookOpen, Plus, Tag, Star, PenLine, FilePlus, Truck, Users, Settings } from "lucide-react";

const NAV = [
  { section: "Overview", items: [
    { label: "Dashboard", icon: LayoutDashboard, href: "/admin" },
    { label: "Orders", icon: ShoppingBag, href: "/admin/orders", badge: 4 },
  ]},
  { section: "Catalogue", items: [
    { label: "Inventory", icon: BookOpen, href: "/admin/inventory" },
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

export default function AdminLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen bg-[#f8f4ef]" style={{ fontFamily: "Poppins, sans-serif" }}>

      {/* Shared sidebar across all admin pages */}
      <aside className="w-56 shrink-0 bg-[#063c28] flex flex-col py-6 sticky top-0 h-screen overflow-y-auto">
        <div className="px-5 pb-5 border-b border-white/10 mb-4 font-serif text-[#fcf0e4] text-base flex items-center gap-2">
          🌸 Admin Panel
        </div>
        {NAV.map((group) => (
          <div key={group.section}>
            <p className="text-[10px] text-[#5a9a78] uppercase tracking-widest px-5 mt-4 mb-1">{group.section}</p>
            {group.items.map((item) => (
              <Link
                key={item.label}
                href={item.href}
                className="flex items-center gap-3 px-5 py-2.5 text-sm text-[#a8c5b5] hover:text-[#fcf0e4] hover:bg-white/6 border-l-2 border-transparent hover:border-[#fb6c08] transition-colors"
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
        <div className="mt-auto px-5 pt-4 border-t border-white/10">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-[#fb6c08] flex items-center justify-center text-xs font-medium text-white">BB</div>
            <div>
              <p className="text-xs text-[#fcf0e4] font-medium">Blossom Admin</p>
              <p className="text-[10px] text-[#5a9a78]">Store owner</p>
            </div>
          </div>
        </div>
      </aside>

      {/* Page content renders here */}
      <main className="flex-1">{children}</main>
    </div>
  );
}
