"use client";

import { motion } from "framer-motion";

export function NeonWordmark() {
  return (
    <div className="relative">
      <motion.div
        initial={{ opacity: 0.7 }}
        animate={{ opacity: [0.7, 1, 0.8, 1, 0.7] }}
        transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
        className="relative"
      >
        <div className="absolute -inset-3 rounded-[40px] bg-freshGreen/30 blur-3xl" />
        <p className="relative px-10 py-3 text-3xl md:text-4xl font-heading tracking-[0.25em] text-freshGreen drop-shadow-[0_0_18px_rgba(106,168,79,0.7)]">
          FARM2CITY
        </p>
      </motion.div>
    </div>
  );
}
