import Link from "next/link";

export default function Footer() {
  return (
    <footer className="bg-[#063c28] mt-20">
      <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

        {/* Brand column */}
        <div>
          <p className="font-serif text-[#fcf0e4] text-lg mb-3">🌸 Blossom Books</p>
          <p className="text-sm text-[#a8c5b5] leading-relaxed">
            Curated reads delivered across Kenya. For bookworms, students and everyone in between.
          </p>
        </div>

        {/* Shop links */}
        <div>
          <h4 className="font-serif text-[#fcf0e4] text-sm mb-4">Shop</h4>
          <div className="flex flex-col gap-2">
            <Link href="/browse" className="text-xs text-[#a8c5b5] hover:text-[#fcf0e4] transition-colors">Browse all books</Link>
            <Link href="/browse?tag=new" className="text-xs text-[#a8c5b5] hover:text-[#fcf0e4] transition-colors">New arrivals</Link>
            <Link href="/browse?tag=editors-pick" className="text-xs text-[#a8c5b5] hover:text-[#fcf0e4] transition-colors">Editor&apos;s picks</Link>
            <Link href="/blog" className="text-xs text-[#a8c5b5] hover:text-[#fcf0e4] transition-colors">Blog</Link>
          </div>
        </div>

        {/* Help links */}
        <div>
          <h4 className="font-serif text-[#fcf0e4] text-sm mb-4">Help</h4>
          <div className="flex flex-col gap-2">
            <Link href="/delivery" className="text-xs text-[#a8c5b5] hover:text-[#fcf0e4] transition-colors">Delivery info</Link>
            <Link href="/returns" className="text-xs text-[#a8c5b5] hover:text-[#fcf0e4] transition-colors">Returns</Link>
            <Link href="/contact" className="text-xs text-[#a8c5b5] hover:text-[#fcf0e4] transition-colors">Contact us</Link>
            <Link href="/login" className="text-xs text-[#a8c5b5] hover:text-[#fcf0e4] transition-colors">My account</Link>
          </div>
        </div>
      </div>

      {/* Bottom bar */}
      <div className="bg-[#042819] py-3 px-6 text-center text-xs text-[#a8c5b5]">
        © {new Date().getFullYear()} Blossom Books. Made with love in Nairobi 🇰🇪
      </div>
    </footer>
  );
}
