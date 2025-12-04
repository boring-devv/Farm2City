"use client";

import { useState } from "react";
import Link from "next/link";
import { Search, ShoppingCart, Menu, X } from "lucide-react";
import { useCart } from "@/context/CartContext";

export function Navbar() {
  const [pathname, setPathname] = useState("/");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { totalItems } = useCart();

  const isBuyerRoute = pathname.startsWith("/buyer") || pathname.startsWith("/register/buyer");
  const isSellerRoute = pathname.startsWith("/seller") || pathname.startsWith("/register/seller");

  const navLinks = [
    { href: "/buyer", label: "Shop", active: isBuyerRoute },
    { href: "/register/seller", label: "For Sellers", active: isSellerRoute },
    { href: "/about", label: "About", active: pathname === "/about" },
  ];

  return (
    <>
      {/* Desktop Navbar */}
      <header className="fixed top-0 left-0 right-0 z-50 transition-all duration-300">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <nav className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl shadow-2xl px-6 py-4">
            <div className="flex items-center justify-between gap-8">
              {/* Logo */}
              <Link href="/" className="flex items-center gap-2.5 shrink-0 group">
                <div className="h-10 w-10 rounded-xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25 group-hover:shadow-xl group-hover:shadow-emerald-500/40 transition-all group-hover:scale-105">
                  <span className="text-white font-bold text-lg">F2C</span>
                </div>
                <span className="font-bold text-xl text-slate-800 hidden sm:block">
                  <span className="bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">Farm</span>
                  <span className="text-slate-800">2City</span>
                </span>
              </Link>

              {/* Center Navigation - Desktop */}
              <div className="hidden lg:flex items-center gap-2">
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                      link.active
                        ? "bg-emerald-100 text-emerald-700 shadow-sm"
                        : "text-slate-600 hover:text-emerald-600 hover:bg-emerald-50"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>

              {/* Right Side Actions */}
              <div className="flex items-center gap-3">
                {/* Search Bar - Desktop */}
                <div className="hidden md:flex relative w-64">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent transition-all"
                  />
                </div>

                {/* Cart Button */}
                <Link
                  href="/buyer/cart"
                  className="relative flex items-center justify-center h-11 w-11 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600 transition-all shadow-sm hover:shadow-md group"
                  aria-label="View cart"
                >
                  <ShoppingCart className="h-5 w-5 group-hover:scale-110 transition-transform" />
                  {totalItems > 0 && (
                    <span className="absolute -top-1.5 -right-1.5 h-5 w-5 rounded-full bg-gradient-to-br from-emerald-500 to-teal-600 text-white text-xs font-bold flex items-center justify-center shadow-lg animate-pulse">
                      {totalItems}
                    </span>
                  )}
                </Link>

                {/* Mobile Menu Button */}
                <button
                  onClick={() => setIsMenuOpen(!isMenuOpen)}
                  className="lg:hidden flex items-center justify-center h-11 w-11 rounded-xl bg-slate-50 border border-slate-200 text-slate-700 hover:bg-emerald-50 hover:border-emerald-300 hover:text-emerald-600 transition-all"
                  aria-label="Toggle menu"
                >
                  {isMenuOpen ? (
                    <X className="h-5 w-5" />
                  ) : (
                    <Menu className="h-5 w-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Mobile Navigation Menu */}
            {isMenuOpen && (
              <div className="lg:hidden mt-4 pt-4 border-t border-slate-200 space-y-2 animate-in fade-in slide-in-from-top-2 duration-300">
                {/* Mobile Search */}
                <div className="md:hidden relative mb-3">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                  <input
                    type="text"
                    placeholder="Search products..."
                    className="w-full pl-11 pr-4 py-2.5 bg-slate-50 border border-slate-200 rounded-xl text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                </div>

                {/* Mobile Nav Links */}
                {navLinks.map((link) => (
                  <Link
                    key={link.href}
                    href={link.href}
                    onClick={() => setIsMenuOpen(false)}
                    className={`block px-4 py-3 rounded-xl text-sm font-semibold transition-all ${
                      link.active
                        ? "bg-emerald-100 text-emerald-700"
                        : "text-slate-600 hover:bg-emerald-50 hover:text-emerald-600"
                    }`}
                  >
                    {link.label}
                  </Link>
                ))}
              </div>
            )}
          </nav>
        </div>
      </header>

      {/* Spacer to prevent content from going under fixed navbar */}
      <div className="h-24" />
    </>
  );
}