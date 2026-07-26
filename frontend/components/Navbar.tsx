import Link from "next/link";
import { Search, ShoppingBag, User } from "lucide-react";

export default function Navbar() {
  return (
    <header className="border-b" style={{ borderColor: "var(--line)" }}>
      <div className="max-w-6xl mx-auto px-6 py-4 flex items-center justify-between gap-6">
        <Link href="/" className="font-display text-2xl tracking-tight" style={{ fontFamily: "var(--font-display)" }}>
          Viraasat
        </Link>

        <div className="hidden md:flex items-center flex-1 max-w-md">
          <div className="flex items-center w-full border rounded-full px-4 py-2" style={{ borderColor: "var(--line)" }}>
            <Search size={16} className="opacity-60 mr-2" />
            <input
              type="text"
              placeholder="Search handcrafted pieces, artisans, regions…"
              className="bg-transparent outline-none text-sm w-full placeholder:opacity-60"
            />
          </div>
        </div>

        <nav className="flex items-center gap-5 text-sm">
          <Link href="/products" className="hover:opacity-70">Shop</Link>
          <Link href="/artisan/dashboard" className="hover:opacity-70">Sell</Link>
          <Link href="/login" className="hover:opacity-70"><User size={18} /></Link>
          <Link href="/cart" className="hover:opacity-70"><ShoppingBag size={18} /></Link>
        </nav>
      </div>
    </header>
  );
}
