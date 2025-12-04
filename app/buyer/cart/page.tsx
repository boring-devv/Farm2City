"use client";

import { useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { ShoppingBag, Trash2, Plus, Minus, Shield, Truck, ArrowRight, Package } from "lucide-react";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, subtotal, totalItems, updateQuantity, removeItem } = useCart();
  const deliveryEstimate = totalItems > 0 ? 1200 : 0;
  const estimatedTotal = subtotal + deliveryEstimate;

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 py-8 px-4">
      <div className="mx-auto max-w-7xl space-y-8">
        {/* Header */}
        <div className="space-y-4">
          <div className="flex items-center gap-3">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-slate-900">Your Cart</h1>
              <p className="text-slate-600 mt-1">
                {totalItems} {totalItems === 1 ? 'item' : 'items'} ready for checkout
              </p>
            </div>
          </div>

          {/* Trust Badge */}
          <div className="inline-flex items-center gap-3 px-5 py-3 rounded-2xl backdrop-blur-xl bg-emerald-50/80 border border-emerald-200/50">
            <Shield className="w-5 h-5 text-emerald-600" />
            <span className="text-sm font-semibold text-emerald-700">
              Payment held in escrow until you confirm delivery
            </span>
          </div>
        </div>

        {items.length === 0 ? (
          /* Empty Cart State */
          <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-xl p-16 text-center space-y-6">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center">
              <Package className="w-12 h-12 text-slate-400" />
            </div>
            <div className="space-y-2">
              <h2 className="text-2xl font-bold text-slate-900">Your cart is empty</h2>
              <p className="text-slate-600">Start adding fresh produce from local farmers</p>
            </div>
            <Link
              href="/buyer"
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all"
            >
              Browse Products
              <ArrowRight className="w-5 h-5" />
            </Link>
          </div>
        ) : (
          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8 items-start">
            {/* Cart Items */}
            <div className="space-y-4">
              <div className="flex items-center justify-between mb-2">
                <h2 className="text-xl font-bold text-slate-900">Cart Items</h2>
                <span className="text-sm text-slate-600">{totalItems} items</span>
              </div>

              {items.map((item, index) => (
                <div
                  key={item.productId}
                  className="group backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl shadow-lg hover:shadow-xl transition-all overflow-hidden"
                >
                  <div className="flex gap-4 p-6">
                    {/* Product Image */}
                    <div className="w-24 h-24 rounded-xl overflow-hidden bg-gradient-to-br from-emerald-100 via-teal-50 to-orange-100 flex-shrink-0">
                      {item.photoUrl ? (
                        <div className="relative w-full h-full">
                          <Image
                            src={item.photoUrl}
                            alt={item.name}
                            fill
                            sizes="96px"
                            className="object-cover"
                          />
                        </div>
                      ) : null}
                    </div>

                    {/* Product Info */}
                    <div className="flex-1 space-y-2">
                      <div className="flex items-start justify-between gap-4">
                        <div>
                          <h3 className="text-lg font-bold text-slate-900 group-hover:text-emerald-600 transition-colors">
                            {item.name}
                          </h3>
                          <p className="text-sm text-slate-600">per {item.unit}</p>
                        </div>
                        <button
                          onClick={() => removeItem(item.productId)}
                          className="p-2 rounded-xl text-slate-400 hover:bg-red-50 hover:text-red-600 transition-all"
                          aria-label="Remove item"
                        >
                          <Trash2 className="w-5 h-5" />
                        </button>
                      </div>

                      <div className="flex items-center justify-between pt-2">
                        {/* Quantity Controls */}
                        <div className="flex items-center gap-3">
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity - 1)}
                            className="h-10 w-10 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-600 font-bold transition-all flex items-center justify-center"
                          >
                            <Minus className="w-4 h-4" />
                          </button>
                          <input
                            type="number"
                            min={1}
                            value={item.quantity}
                            onChange={(e) => updateQuantity(item.productId, Math.max(1, Number(e.target.value) || 1))}
                            className="w-16 h-10 rounded-xl border-2 border-slate-200 text-center font-bold text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                          />
                          <button
                            onClick={() => updateQuantity(item.productId, item.quantity + 1)}
                            className="h-10 w-10 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-600 font-bold transition-all flex items-center justify-center"
                          >
                            <Plus className="w-4 h-4" />
                          </button>
                        </div>

                        {/* Price */}
                        <div className="text-right">
                          <div className="text-xs text-slate-600 mb-1">
                            ₦{item.price.toLocaleString()} × {item.quantity}
                          </div>
                          <div className="text-xl font-bold text-slate-900">
                            ₦{(item.price * item.quantity).toLocaleString()}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>

            {/* Order Summary Sidebar */}
            <div className="lg:sticky lg:top-24 space-y-4">
              <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-xl p-8 space-y-6">
                <h2 className="text-2xl font-bold text-slate-900">Order Summary</h2>

                {/* Price Breakdown */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-slate-600">Subtotal ({totalItems} items)</span>
                    <span className="text-lg font-semibold text-slate-900">
                      ₦{subtotal.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Truck className="w-4 h-4 text-slate-500" />
                      <span className="text-slate-600">Delivery fee</span>
                    </div>
                    <span className="text-lg font-semibold text-slate-900">
                      ₦{deliveryEstimate.toLocaleString()}
                    </span>
                  </div>

                  <div className="pt-4 border-t-2 border-slate-200">
                    <div className="flex justify-between items-center">
                      <span className="text-lg font-bold text-slate-900">Total</span>
                      <span className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        ₦{estimatedTotal.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Checkout Button */}
                <Link
                  href="/buyer/checkout"
                  className="group w-full flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all"
                >
                  Proceed to Checkout
                  <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                </Link>

                {/* Info Text */}
                <p className="text-sm text-slate-600 text-center leading-relaxed">
                  You won't be charged until you review and confirm your order on the next screen
                </p>
              </div>

              {/* Trust Indicators */}
              <div className="backdrop-blur-xl bg-gradient-to-br from-emerald-50/80 to-teal-50/80 border border-emerald-200/50 rounded-2xl p-6 space-y-4">
                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-100">
                    <Shield className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Secure Payment</h3>
                    <p className="text-sm text-slate-600">
                      Your money is held in escrow until delivery confirmation
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-3">
                  <div className="p-2 rounded-lg bg-emerald-100">
                    <Truck className="w-5 h-5 text-emerald-600" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-slate-900 mb-1">Fast Delivery</h3>
                    <p className="text-sm text-slate-600">
                      Local riders deliver from market to your doorstep
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}