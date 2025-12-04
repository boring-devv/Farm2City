"use client";

import { motion } from "framer-motion";
import Link from "next/link";

export interface ProductCardProps {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  sellerName?: string;
}

export function ProductCard({ id, name, category, price, unit, sellerName }: ProductCardProps) {
  return (
    <motion.article
      initial={{ opacity: 0, y: 14 }}
      animate={{ opacity: 1, y: 0 }}
      className="card-surface overflow-hidden flex flex-col hover:shadow-xl transition-shadow"
    >
      <Link href={`/product/${id}`} className="block">
        <div className="h-28 bg-gradient-to-br from-freshGreen/25 via-marketSand/50 to-tomatoRed/20" />
      </Link>
      <div className="p-4 flex-1 flex flex-col gap-2">
        <div className="flex items-baseline justify-between gap-2">
          <h3 className="font-heading text-base line-clamp-2">{name}</h3>
          <span className="text-[10px] uppercase tracking-wide text-earthBrown/60">{category}</span>
        </div>
        {sellerName && (
          <p className="text-[11px] text-earthBrown/65">{sellerName}</p>
        )}
        <p className="font-label text-sm">
          ₦{price.toLocaleString()} <span className="text-xs text-earthBrown/70">/ {unit}</span>
        </p>
        <div className="mt-auto flex items-center justify-between gap-2 pt-2">
          <div className="flex items-center gap-2 text-[11px] text-earthBrown/70">
            <span className="inline-flex h-5 w-5 items-center justify-center rounded-full bg-freshGreen/10 text-[10px] text-freshGreen font-medium">
              4.8
            </span>
            <span>Escrow protected</span>
          </div>
          <Link href={`/product/${id}`} className="button-primary text-xs px-4 py-1.5">
            View
          </Link>
        </div>
      </div>
    </motion.article>
  );
}
