"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { Home, ShoppingCart, User, Package } from "lucide-react";

const items = [
  { href: "/", label: "Home", icon: Home },
  { href: "/buyer/cart", label: "Cart", icon: ShoppingCart },
  { href: "/buyer", label: "Orders", icon: Package },
  { href: "/register/buyer", label: "Account", icon: User },
];

export function BottomNav() {
  const pathname = usePathname();

  return (
    <nav className="fixed bottom-0 inset-x-0 z-40 border-t border-milletGrey/70 bg-marketSand/95 backdrop-blur md:hidden">
      <div className="mx-auto max-w-6xl px-2 py-1.5 flex items-center justify-between gap-1 text-[11px] text-earthBrown/80">
        {items.map((item) => {
          const Icon = item.icon;
          const active = pathname === item.href || pathname.startsWith(item.href + "/");
          return (
            <Link
              key={item.href}
              href={item.href}
              className={`flex flex-1 flex-col items-center justify-center gap-0.5 rounded-full px-2 py-1 transition-colors ${
                active ? "text-freshGreen" : "text-earthBrown/75"
              }`}
            >
              <Icon className="h-4 w-4" />
              <span>{item.label}</span>
            </Link>
          );
        })}
      </div>
    </nav>
  );
}
