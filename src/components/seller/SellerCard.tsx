"use client";

import { motion } from "framer-motion";

export interface SellerCardProps {
  name: string;
  market: string;
  rating: number;
}

export function SellerCard({ name, market, rating }: SellerCardProps) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      className="shrink-0 card-surface px-4 py-3 flex items-center gap-3 min-w-[220px]"
    >
      <div className="h-10 w-10 rounded-full bg-gradient-to-br from-freshGreen/40 to-tomatoRed/25" />
      <div className="flex-1">
        <p className="font-heading text-sm leading-tight">{name}</p>
        <p className="text-[11px] text-earthBrown/70">{market}</p>
      </div>
      <span className="inline-flex items-center rounded-full bg-freshGreen/10 px-2 py-0.5 text-[11px] text-freshGreen font-medium">
        {rating.toFixed(1)}
      </span>
    </motion.div>
  );
}
