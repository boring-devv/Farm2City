"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import { Shield, Truck, ShoppingBag, Store, ArrowRight } from "lucide-react";

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-gradient-to-b from-white via-gray-50 to-emerald-50/40 py-20 px-4">
      <div className="mx-auto max-w-6xl space-y-16">
        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="text-center space-y-6"
        >
          <span className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-4 py-2 text-xs font-semibold text-emerald-700">
            <span className="h-2 w-2 rounded-full bg-emerald-500" />
            Building trust between farmers, markets and city buyers
          </span>

          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
            Fresh food from real sellers,
            <span className="block bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
              protected by escrow
            </span>
          </h1>

          <p className="mx-auto max-w-2xl text-sm sm:text-base md:text-lg text-slate-600">
            Farm2City connects buyers in the city to verified farmers and market sellers. You get fresh produce
            delivered to your door, while payments are kept safe in escrow until you confirm everything is okay.
          </p>

          <div className="flex flex-wrap justify-center gap-3 text-xs sm:text-sm text-slate-600">
            <span className="px-3 py-1 rounded-full bg-white shadow-sm border border-emerald-100 flex items-center gap-2">
              <span className="h-2 w-2 rounded-full bg-emerald-500" />
              Escrow-protected payments
            </span>
            <span className="px-3 py-1 rounded-full bg-white shadow-sm border border-emerald-100">
              Verified sellers & locations
            </span>
            <span className="px-3 py-1 rounded-full bg-white shadow-sm border border-emerald-100">
              Local delivery riders
            </span>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1 }}
          className="grid md:grid-cols-2 gap-8"
        >
          <div className="space-y-4 rounded-3xl bg-white shadow-xl border border-slate-100 p-6 md:p-8">
            <div className="inline-flex items-center justify-center h-11 w-11 rounded-2xl bg-emerald-50 text-emerald-700 mb-1">
              <ShoppingBag className="w-5 h-5" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">For buyers</h2>
            <p className="text-sm md:text-base text-slate-600">
              Order market-fresh food from your phone. Choose from trusted sellers, pay once, and let Farm2City
              handle the rider and dispute process so you only release money after you are happy with your order.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• Browse verified farmers and market stalls in one place</li>
              <li>• Pay into escrow, not directly to sellers</li>
              <li>• Check quantity and freshness before you confirm delivery</li>
            </ul>
            <Link
              href="/register/buyer"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 mt-2"
            >
              Create a buyer account
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="space-y-4 rounded-3xl bg-white shadow-xl border border-slate-100 p-6 md:p-8">
            <div className="inline-flex items-center justify-center h-11 w-11 rounded-2xl bg-emerald-50 text-emerald-700 mb-1">
              <Store className="w-5 h-5" />
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-slate-900">For sellers</h2>
            <p className="text-sm md:text-base text-slate-600">
              Turn your farm or market stall into an online storefront. Receive prepaid orders, work with riders,
              and get paid after buyers confirm that everything arrived in good condition.
            </p>
            <ul className="space-y-2 text-sm text-slate-700">
              <li>• List your products and update availability easily</li>
              <li>• Reach more buyers without leaving your stall or farm</li>
              <li>• Escrow payouts straight to your bank account</li>
            </ul>
            <Link
              href="/register/seller"
              className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-700 hover:text-emerald-800 mt-2"
            >
              Register as a seller
              <ArrowRight className="w-4 h-4" />
            </Link>
          </div>
        </motion.section>

        <motion.section
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.15 }}
          className="grid md:grid-cols-3 gap-8"
        >
          <div className="rounded-3xl bg-white shadow-lg border border-slate-100 p-6 space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <Shield className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-900">Escrow protection</h3>
            <p className="text-sm text-slate-600">
              Payments are held in a secure wallet until the buyer confirms that quantity and quality match the
              order. If there is a problem, support can step in before funds are released.
            </p>
          </div>

          <div className="rounded-3xl bg-white shadow-lg border border-slate-100 p-6 space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <Truck className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-900">Local delivery</h3>
            <p className="text-sm text-slate-600">
              Riders help move food quickly from markets to homes. Sellers focus on good produce while Farm2City
              coordinates pickups and drop-offs.
            </p>
          </div>

          <div className="rounded-3xl bg-white shadow-lg border border-slate-100 p-6 space-y-3">
            <div className="inline-flex h-10 w-10 items-center justify-center rounded-2xl bg-emerald-50 text-emerald-700">
              <CheckCircle2 className="w-5 h-5" />
            </div>
            <h3 className="font-semibold text-slate-900">Simple experience</h3>
            <p className="text-sm text-slate-600">
              Clear steps for ordering, confirming delivery, and rating sellers so that both sides can build reliable
              history over time.
            </p>
          </div>
        </motion.section>
      </div>
    </div>
  );
}
