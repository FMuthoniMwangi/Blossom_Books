"use client";

import Link from "next/link";
import { ShoppingBag, Search, User } from "lucide-react";
import { useCart } from "@/context/CartContext";
import Image from "next/image";



export default function Header() {
  const { totalItems } = useCart();

  return (
    <header className="bg-[#063c28] sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

        {/* Logo and site name */}
        <Link href="/" className="flex items-center gap-3 text-[#fcf0e4] font-serif text-xl">
          <Image src="/icon.png" alt="Blossom Books" width={36} height={36} className="rounded" />
          Blossom Books
        </Link>

        {/* Main nav links */}
        <nav className="hidden md:flex items-center gap-8">
          <Link href="/browse" className="text-[#fcf0e4] text-sm opacity-85 hover:opacity-100 transition-opacity">
            Browse
          </Link>
          <Link href="/blog" className="text-[#fcf0e4] text-sm opacity-85 hover:opacity-100 transition-opacity">
            Blog
          </Link>
          <Link href="/about" className="text-[#fcf0e4] text-sm opacity-85 hover:opacity-100 transition-opacity">
            About
          </Link>
        </nav>

        {/* Right side icons */}
        <div className="flex items-center gap-5 text-[#fcf0e4]">
          <Link href="/browse" aria-label="Search books">
            <Search size={20} className="hover:opacity-75 transition-opacity" />
          </Link>

          <Link href="/login" aria-label="Account">
            <User size={20} className="hover:opacity-75 transition-opacity" />
          </Link>

          {/* Cart icon with item count badge */}
          <Link href="/cart" className="relative" aria-label={`Cart with ${totalItems} items`}>
            <ShoppingBag size={20} className="hover:opacity-75 transition-opacity" />
            {totalItems > 0 && (
              <span className="absolute -top-2 -right-2 bg-[#fb6c08] text-white text-[10px] font-medium rounded-full w-4 h-4 flex items-center justify-center">
                {totalItems}
              </span>
            )}
          </Link>
        </div>
      </div>
    </header>
  );
}
