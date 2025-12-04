"use client";

import { motion } from "framer-motion";
import Link from "next/link";
import Image from "next/image";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { demoProducts, type DemoProduct } from "@/data/demoProducts";

const crops = ["Garri", "Yam", "Tomato", "Plantain", "Pepper"];

const categories = [
  "Vegetables",
  "Grains",
  "Tubers",
  "Fruits",
  "Proteins",
  "Spices",
  "Others",
];

type FeaturedProduct = {
  id: string;
  name: string;
  price: number;
  unit: string;
};

const featuredProducts: (FeaturedProduct & { imageUrl?: string })[] = demoProducts
  .slice(0, 6)
  .map((p: DemoProduct): FeaturedProduct & { imageUrl?: string } => ({
    id: `demo-${p.id}`,
    name: p.name,
    price: p.price,
    unit: p.unit,
    imageUrl: p.image ?? p.image_page,
  }));

const sellers = [
  { name: "Mama Nkechi", market: "Mile 12 Market", rating: "4.8" },
  { name: "Green Acres Farm", market: "Ijanikin", rating: "4.9" },
  { name: "Uncle Tunde", market: "Oyingbo Market", rating: "4.7" },
  { name: "Zainab Fresh Foods", market: "Wuse Market", rating: "4.9" },
];

export default function LandingPage() {
  return (
    <div className="bg-gradient-to-b from-white via-gray-50 to-white -mt-20">
      {/* HERO SECTION */}
      <section className="relative overflow-hidden bg-gradient-to-br from-emerald-50 via-white to-green-50">
        <div className="absolute inset-0 bg-grid-slate-100 [mask-image:linear-gradient(0deg,white,rgba(255,255,255,0.6))] -z-10" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-200 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-green-300 rounded-full mix-blend-multiply filter blur-3xl opacity-20 animate-pulse" style={{animationDelay: '1s'}} />
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 py-20 lg:py-28">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              className="space-y-8"
            >
              <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-emerald-100 text-emerald-700 text-sm font-medium">
                <span className="relative flex h-2 w-2">
                  <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                  <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
                </span>
                Fresh from farm to your door
              </div>

              <h1 className="text-5xl lg:text-6xl xl:text-7xl font-bold tracking-tight text-gray-900 leading-tight">
                Fresh food from
                <span className="block bg-gradient-to-r from-emerald-600 to-green-600 bg-clip-text text-transparent">
                  local farmers
                </span>
              </h1>

              <p className="text-lg lg:text-xl text-gray-600 leading-relaxed max-w-xl">
                Shop trusted produce from verified farmers and nearby markets. Your payment is held safely in escrow until you confirm delivery.
              </p>

              <div className="flex flex-wrap gap-4">
                <Link 
                  href="/register/buyer" 
                  className="group relative inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-white bg-gradient-to-r from-emerald-600 to-green-600 rounded-xl overflow-hidden shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
                >
                  <span className="relative z-10">Start shopping</span>
                  <div className="absolute inset-0 bg-gradient-to-r from-emerald-700 to-green-700 opacity-0 group-hover:opacity-100 transition-opacity" />
                </Link>
                <Link
                  href="/register/seller"
                  className="inline-flex items-center justify-center px-8 py-4 text-base font-semibold text-gray-700 bg-white border-2 border-gray-200 rounded-xl hover:border-emerald-600 hover:text-emerald-600 transition-all duration-300 shadow-sm hover:shadow-md"
                >
                  Become a seller
                </Link>
              </div>

              <div className="grid grid-cols-3 gap-6 pt-6 border-t border-gray-200">
                <div>
                  <div className="text-3xl font-bold text-gray-900">100%</div>
                  <div className="text-sm text-gray-600 mt-1">Escrow Protected</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">20+</div>
                  <div className="text-sm text-gray-600 mt-1">Verified Sellers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-gray-900">24/7</div>
                  <div className="text-sm text-gray-600 mt-1">Fast Delivery</div>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.8, delay: 0.2 }}
              className="relative"
            >
              <div className="relative bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
                <div className="absolute -top-24 -right-24 w-64 h-64 bg-gradient-to-br from-emerald-400 to-green-500 rounded-full opacity-20 blur-3xl" />
                <div className="absolute -bottom-24 -left-24 w-64 h-64 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full opacity-20 blur-3xl" />
                
                <div className="relative p-8 space-y-6">
                  <div className="flex items-center justify-between">
                    <h3 className="text-2xl font-bold text-gray-900">Market Fresh</h3>
                    <span className="px-4 py-2 bg-emerald-100 text-emerald-700 rounded-full text-sm font-medium">
                      Today's picks
                    </span>
                  </div>
                  
                  <div className="grid grid-cols-2 gap-4">
                    {crops.map((crop, i) => (
                      <motion.div
                        key={crop}
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.4 + i * 0.1 }}
                        className="group relative bg-gradient-to-br from-gray-50 to-white p-4 rounded-2xl border border-gray-200 hover:border-emerald-300 hover:shadow-lg transition-all duration-300"
                      >
                        <div className="absolute top-2 right-2 w-2 h-2 bg-emerald-500 rounded-full" />
                        <div className="text-3xl mb-2">🌾</div>
                        <div className="font-semibold text-gray-900">{crop}</div>
                        <div className="text-xs text-gray-500 mt-1">Available now</div>
                      </motion.div>
                    ))}
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* SEARCH & CATEGORIES
      <section className="py-16 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="bg-gradient-to-br from-gray-50 to-white rounded-3xl shadow-lg border border-gray-200 p-8 space-y-6">
            <div className="max-w-2xl">
              <div className="relative">
                <input
                  type="text"
                  placeholder="Search for tomatoes, yam, peppers…"
                  className="w-full pl-12 pr-4 py-4 rounded-2xl border-2 border-gray-200 focus:border-emerald-500 focus:outline-none transition-colors text-gray-900 placeholder:text-gray-400 bg-white shadow-sm"
                />
                <svg className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                </svg>
              </div>
            </div>
            
            <div className="flex flex-wrap gap-3">
              {categories.map((cat, idx) => (
                <motion.button
                  key={cat}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.05 * idx }}
                  className="px-6 py-2.5 rounded-xl bg-white border-2 border-gray-200 text-gray-700 font-medium text-sm hover:border-emerald-500 hover:bg-emerald-50 hover:text-emerald-700 transition-all duration-300 shadow-sm hover:shadow-md"
                  type="button"
                >
                  {cat}
                </motion.button>
              ))}
            </div>
          </div>
        </div>
      </section> */}

      {/* FEATURED PRODUCTS */}
      <section className="py-20 bg-gradient-to-b from-white to-gray-50">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <div className="text-center mb-12">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="space-y-4"
            >
              <h2 className="text-4xl lg:text-5xl font-bold text-gray-900">Featured Produce</h2>
              <p className="text-lg text-gray-600 max-w-2xl mx-auto">
                Handpicked fresh items from our trusted sellers
              </p>
            </motion.div>
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {featuredProducts.map((p, idx) => (
              <motion.article
                key={p.id}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="group bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 border border-gray-100"
              >
                <div className="relative h-56 overflow-hidden">
                  {p.imageUrl ? (
                    <Image
                      src={p.imageUrl}
                      alt={p.name}
                      fill
                      sizes="(min-width: 1024px) 33vw, 50vw"
                      className="object-cover"
                    />
                  ) : (
                    <div className="absolute inset-0 bg-gradient-to-br from-emerald-100 via-green-50 to-emerald-50" />
                  )}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/20 to-transparent" />
                  <div className="absolute top-4 right-4 px-3 py-1 bg-white/90 backdrop-blur-sm rounded-full text-xs font-semibold text-emerald-700 shadow-lg">
                    Fresh
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div>
                    <h3 className="text-xl font-bold text-gray-900 line-clamp-2 group-hover:text-emerald-600 transition-colors">
                      {p.name}
                    </h3>
                    <p className="text-sm text-gray-500 mt-1">Verified seller</p>
                  </div>

                  <div className="flex items-baseline gap-2">
                    <span className="text-3xl font-bold text-gray-900">₦{p.price.toLocaleString()}</span>
                    <span className="text-gray-500">/ {p.unit}</span>
                  </div>

                  <div className="flex items-center justify-between gap-4 pt-4 border-t border-gray-100">
                    <div className="flex items-center gap-2">
                      <div className="flex items-center justify-center w-8 h-8 bg-amber-100 rounded-full">
                        <span className="text-sm font-bold text-amber-700">4.8</span>
                      </div>
                      <span className="text-sm text-gray-600">Top rated</span>
                    </div>

                    <div className="w-32">
                      <AddToCartButton
                        productId={p.id}
                        name={p.name}
                        unit={p.unit}
                        price={p.price}
                        quantity={1}
                        photoUrl={p.imageUrl}
                      />
                    </div>
                  </div>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </section>

      {/* TRUST SECTION */}
      <section className="py-20 bg-gray-900 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-emerald-900/20 to-green-900/20" />
        <div className="absolute top-0 right-0 w-96 h-96 bg-emerald-500 rounded-full mix-blend-multiply filter blur-3xl opacity-10" />
        
        <div className="mx-auto max-w-7xl px-6 lg:px-8 relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold mb-4">Why Choose Farm2City</h2>
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              Built with trust, security, and convenience in mind
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                title: "Escrow Protected",
                description: "Your money stays safe with us until you confirm delivery. No payment is released without your approval.",
                icon: "🔒"
              },
              {
                title: "Verified Sellers",
                description: "Every seller passes rigorous verification checks and maintains excellent dispute history.",
                icon: "✓"
              },
              {
                title: "Fast Delivery",
                description: "Local riders across the city ensure your fresh produce arrives at your doorstep quickly.",
                icon: "🚚"
              }
            ].map((item, idx) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * idx }}
                className="group bg-white/5 backdrop-blur-sm rounded-3xl p-8 border border-white/10 hover:bg-white/10 hover:border-emerald-500/50 transition-all duration-300"
              >
                <div className="text-5xl mb-6">{item.icon}</div>
                <h3 className="text-2xl font-bold mb-4">{item.title}</h3>
                <p className="text-gray-300 leading-relaxed">{item.description}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* POPULAR SELLERS */}
      <section className="py-20 bg-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">Popular Sellers</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Trusted farmers and market vendors with excellent ratings
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {sellers.map((s, idx) => (
              <motion.div
                key={s.name}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 * idx }}
                className="group bg-gradient-to-br from-gray-50 to-white rounded-2xl p-6 shadow-lg hover:shadow-xl border border-gray-200 hover:border-emerald-300 transition-all duration-300"
              >
                <div className="flex items-start gap-4">
                  <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-emerald-400 to-green-500 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-bold text-gray-900 text-lg truncate">{s.name}</h3>
                    <p className="text-sm text-gray-600 mt-1">{s.market}</p>
                    <div className="flex items-center gap-2 mt-3">
                      <div className="flex items-center gap-1">
                        {[...Array(5)].map((_, i) => (
                          <svg key={i} className="w-4 h-4 text-amber-400" fill="currentColor" viewBox="0 0 20 20">
                            <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
                          </svg>
                        ))}
                      </div>
                      <span className="text-sm font-semibold text-gray-900">{s.rating}</span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
        <div className="mx-auto max-w-7xl px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-gray-900 mb-4">How It Works</h2>
            <p className="text-lg text-gray-600 max-w-2xl mx-auto">
              Three simple steps from browsing to delivery
            </p>
          </motion.div>

          <div className="grid md:grid-cols-3 gap-8 relative">
            <div className="hidden md:block absolute top-1/3 left-0 right-0 h-0.5 bg-gradient-to-r from-emerald-200 via-green-300 to-emerald-200 -z-10" />
            
            {[
              {
                step: "1",
                title: "Order Fresh Food",
                description: "Browse our marketplace and add items to your cart. Search by category or find exactly what you need."
              },
              {
                step: "2",
                title: "Pay Safely in Escrow",
                description: "Your payment is held securely until delivery is confirmed. No direct payment to sellers means zero risk."
              },
              {
                step: "3",
                title: "Delivered to Your Door",
                description: "Local riders bring your order from the market to your doorstep. Confirm quality before we release payment."
              }
            ].map((item, idx) => (
              <motion.div
                key={item.step}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2 * idx }}
                className="relative"
              >
                <div className="bg-white rounded-3xl p-8 shadow-xl border border-gray-100 hover:shadow-2xl transition-all duration-300 h-full">
                  <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold mb-6 shadow-lg">
                    {item.step}
                  </div>
                  <h3 className="text-2xl font-bold text-gray-900 mb-4">{item.title}</h3>
                  <p className="text-gray-600 leading-relaxed">{item.description}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA SECTION */}
      <section className="py-20 bg-gradient-to-br from-emerald-600 to-green-600 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iNjAiIGhlaWdodD0iNjAiIHZpZXdCb3g9IjAgMCA2MCA2MCIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj48ZyBmaWxsPSJub25lIiBmaWxsLXJ1bGU9ImV2ZW5vZGQiPjxnIGZpbGw9IiNmZmYiIGZpbGwtb3BhY2l0eT0iMC4xIj48cGF0aCBkPSJNMzYgMzBoLTJWMGgydjMwem0wIDMwdi0yaDB2MnoiLz48L2c+PC9nPjwvc3ZnPg==')] opacity-20" />
        
        <div className="mx-auto max-w-4xl px-6 lg:px-8 text-center relative">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="space-y-8"
          >
            <h2 className="text-4xl lg:text-5xl font-bold text-white">
              Ready to get fresh produce delivered?
            </h2>
            <p className="text-xl text-emerald-100 max-w-2xl mx-auto">
              Join thousands of satisfied customers who trust Farm2City for their daily fresh food needs
            </p>
            <div className="flex flex-wrap justify-center gap-4">
              <Link
                href="/register/buyer"
                className="group inline-flex items-center justify-center px-8 py-4 text-lg font-semibold text-emerald-600 bg-white rounded-xl shadow-xl hover:shadow-2xl transition-all duration-300 hover:scale-105"
              >
                Get started now
                <svg className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </Link>
            </div>
          </motion.div>
        </div>
      </section>
    </div>
  );
}