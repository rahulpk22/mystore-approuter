"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { useState, useEffect } from "react";
import { FaShoppingCart } from "react-icons/fa";
import { useCart } from "@/app/context/CartContext";

export default function Navbar() {
  const pathname = usePathname();
  const router = useRouter();

  const { cartItems } = useCart();

  const [search, setSearch] = useState("");

  // Cart Count
  const cartCount = cartItems.reduce(
    (total, item) => total + (item.quantity ?? 1),
    0,
  );

  // Live Search with 500ms debounce
  useEffect(() => {
    const timer = setTimeout(() => {
      if (search.trim() !== "") {
        router.push(`/products?search=${encodeURIComponent(search)}`);
      }
    }, 500);

    return () => clearTimeout(timer);
  }, [search, router]);

  const navLink = (href: string, label: string) => (
    <Link
      href={href}
      className={`font-medium ${
        pathname === href
          ? "text-white font-bold"
          : "text-gray-700 hover:text-white-600"
      }`}
    >
      {label}
    </Link>
  );

  return (
    <nav className="bg-linear-to-r from-gray-300 via-yellow-500 to-amber-400 shadow sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center gap-6">
        {/* Logo */}
        <Link href="/" className="text-3xl font-bold text-stone-800">
          MyStore
        </Link>

        {/* Search */}
        <div className="flex-1">
          <input
            type="text"
            placeholder="Search products..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full border rounded-lg px-4 py-3 outline-none"
          />
        </div>

        {/* Navigation */}
        <div className="flex items-center gap-6 fond-bold">
          {navLink("/", "Home")}
          {navLink("/products", "Products")}
          {navLink("/about", "About")}
          {navLink("/contact", "Contact")}

          <Link href="/cart" className="relative">
            <FaShoppingCart size={24} />

            {cartCount > 0 && (
              <span className="absolute -top-2 -right-3 bg-orange-500 text-white w-5 h-5 rounded-full flex items-center justify-center text-xs">
                {cartCount}
              </span>
            )}
          </Link>
        </div>
      </div>
    </nav>
  );
}
