"use client";

import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { Shield, Truck, CheckCircle2, ShoppingCart, TrendingUp, Clock } from "lucide-react";
import { demoProducts, type DemoProduct } from "@/data/demoProducts";
import { useCart } from "@/context/CartContext";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
  photoUrl?: string | null;
}

export default function BuyerHomePage() {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);
  const [justAddedId, setJustAddedId] = useState<string | null>(null);

  const { addItem } = useCart();

  useEffect(() => {
    // Simulate API call
    async function load() {
      try {
        // Mock API delay
        await new Promise((resolve) => setTimeout(resolve, 800));

        const mappedFromDemo: Product[] = demoProducts.map((p: DemoProduct): Product => ({
          id: String(p.id),
          name: p.name,
          category: p.category,
          price: p.price,
          unit: p.unit,
          photoUrl: p.image ?? p.image_page,
        }));

        setProducts(mappedFromDemo);
      } catch {
        // fallback
      } finally {
        setLoading(false);
      }
    }

    load();
  }, []);

  const categories = ["All", "Vegetables", "Fruits", "Tubers", "Grains", "Proteins"];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30">
      {/* Hero Section */}
      <div className="relative overflow-hidden bg-gradient-to-br from-emerald-600 via-teal-600 to-emerald-700">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2Mi1IMjR2LTJoMXpNMzYgMjR2MkgyNHYtMmgxeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
        
        <div className="relative mx-auto max-w-7xl px-4 py-16">
          <div className="max-w-3xl space-y-6">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/20 backdrop-blur-sm border border-white/30"
            >
              <TrendingUp className="w-4 h-4 text-white" />
              <span className="text-sm font-semibold text-white">Fresh arrivals daily</span>
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 }}
              className="text-5xl md:text-6xl font-bold text-white leading-tight"
            >
              Buy Fresh Food
            </motion.h1>

            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 }}
              className="text-xl text-emerald-50 leading-relaxed"
            >
              Browse vegetables, fruits, grains and more from trusted farmers and market sellers
            </motion.p>

            {/* Trust Badges */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3 }}
              className="flex flex-wrap gap-3"
            >
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                <Shield className="w-5 h-5 text-white" />
                <span className="text-sm font-medium text-white">Escrow Protected</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                <Truck className="w-5 h-5 text-white" />
                <span className="text-sm font-medium text-white">Real-time Tracking</span>
              </div>
              <div className="flex items-center gap-2 px-4 py-2.5 rounded-xl bg-white/10 backdrop-blur-sm border border-white/20">
                <Clock className="w-5 h-5 text-white" />
                <span className="text-sm font-medium text-white">Same-day Delivery</span>
              </div>
            </motion.div>
          </div>
        </div>
      </div>

      {/* Category Filter */}
      <div className="sticky top-20 z-30 backdrop-blur-xl bg-white/80 border-b border-white/20 shadow-lg">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <div className="flex gap-2 overflow-x-auto pb-2 scrollbar-hide">
            {categories.map((cat, idx) => (
              <motion.button
                key={cat}
                initial={{ opacity: 0, y: -10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.05 }}
                className={`shrink-0 px-5 py-2.5 rounded-xl text-sm font-semibold transition-all ${
                  idx === 0
                    ? "bg-emerald-600 text-white shadow-lg shadow-emerald-500/25"
                    : "bg-white border border-slate-200 text-slate-700 hover:border-emerald-300 hover:text-emerald-600"
                }`}
              >
                {cat}
              </motion.button>
            ))}
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        {loading && (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {[...Array(6)].map((_, i) => (
              <div key={i} className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl overflow-hidden animate-pulse">
                <div className="h-64 bg-slate-200" />
                <div className="p-6 space-y-3">
                  <div className="h-6 bg-slate-200 rounded-lg w-3/4" />
                  <div className="h-4 bg-slate-200 rounded-lg w-1/2" />
                  <div className="h-8 bg-slate-200 rounded-lg w-1/3" />
                </div>
              </div>
            ))}
          </div>
        )}

        {!loading && products.length === 0 && (
          <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-xl p-16 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-6">
              <ShoppingCart className="w-12 h-12 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">No products yet</h2>
            <p className="text-slate-600">Sellers will appear here soon</p>
          </div>
        )}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p, idx) => (
            <motion.article
              key={p.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: idx * 0.08 }}
              className="group backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all duration-500"
            >
              {/* Product Image */}
              {p.photoUrl ? (
                <div className="relative h-64 w-full overflow-hidden">
                  <Image
                    src={p.photoUrl}
                    alt={p.name}
                    fill
                    sizes="(min-width: 768px) 33vw, 100vw"
                    className="object-cover group-hover:scale-110 transition-transform duration-700"
                  />
                </div>
              ) : (
                <div className="relative h-64 bg-gradient-to-br from-emerald-100 via-teal-50 to-orange-100 overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-br from-emerald-500/20 to-transparent group-hover:scale-110 transition-transform duration-700" />
                  <div className="absolute top-4 right-4 px-3 py-1.5 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-emerald-600 shadow-lg">
                    Fresh
                  </div>
                </div>
              )}

              {/* Product Info */}
              <div className="p-6 space-y-4">
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <h2 className="text-xl font-bold text-slate-900 line-clamp-1 group-hover:text-emerald-600 transition-colors">
                      {p.name}
                    </h2>
                  </div>
                  <div className="inline-block px-3 py-1 rounded-lg bg-emerald-50 text-xs font-semibold text-emerald-700 uppercase tracking-wider">
                    {p.category}
                  </div>
                </div>

                <div className="flex items-end justify-between">
                  <div>
                    <div className="text-3xl font-bold text-slate-900">
                      ₦{p.price.toLocaleString()}
                    </div>
                    <div className="text-sm text-slate-600">per {p.unit}</div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex items-center gap-3 pt-2">
                  <Link
                    href={`/buyer/product/${p.id}`}
                    className="flex-1 px-4 py-3 bg-slate-100 text-slate-700 rounded-xl font-semibold text-sm hover:bg-slate-200 transition-all text-center"
                  >
                    View Details
                  </Link>
                  <button
                    onClick={() => {
                      addItem({
                        productId: p.id,
                        name: p.name,
                        unit: p.unit,
                        price: p.price,
                        quantity: 1,
                        photoUrl: p.photoUrl,
                      });

                      setJustAddedId(p.id);
                      setTimeout(() => setJustAddedId((current) => (current === p.id ? null : current)), 1200);
                    }}
                    className={`flex-1 px-4 py-3 rounded-xl font-semibold text-sm transition-all flex items-center justify-center gap-2 ${
                      justAddedId === p.id
                        ? "bg-emerald-100 text-emerald-700"
                        : "bg-gradient-to-r from-emerald-600 to-teal-600 text-white shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40"
                    }`}
                  >
                    {justAddedId === p.id ? (
                      <>
                        <CheckCircle2 className="w-4 h-4" />
                        Added
                      </>
                    ) : (
                      <>
                        <ShoppingCart className="w-4 h-4" />
                        Add
                      </>
                    )}
                  </button>
                </div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>

      {/* Bottom CTA Section */}
      <div className="mx-auto max-w-7xl px-4 py-12">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="backdrop-blur-xl bg-gradient-to-br from-emerald-600 to-teal-600 rounded-[3rem] overflow-hidden shadow-2xl"
        >
          <div className="relative px-12 py-16 text-center space-y-6">
            <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmZmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzR2Mi1IMjR2LTJoMXpNMzYgMjR2MkgyNHYtMmgxeiIvPjwvZz48L2c+PC9zdmc+')] opacity-30" />
            
            <div className="relative z-10 space-y-4">
              <h2 className="text-4xl font-bold text-white">
                Can't find what you're looking for?
              </h2>
              <p className="text-xl text-emerald-50 max-w-2xl mx-auto">
                Request specific items and we'll connect you with sellers who have them
              </p>
              <button className="px-8 py-4 bg-white text-emerald-600 rounded-2xl font-bold text-lg shadow-2xl hover:shadow-white/50 hover:scale-105 transition-all">
                Make a Request
              </button>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );
}