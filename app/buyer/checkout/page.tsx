"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useCart } from "@/context/CartContext";
import { useAuth } from "@/context/AuthContext";
import { db } from "@/lib/firebase";
import { addDoc, collection, serverTimestamp } from "firebase/firestore";

import { motion } from "framer-motion";
import { 
  Shield, Truck, CreditCard, CheckCircle2, AlertCircle, 
  Package, MapPin, MessageSquare, Lock, ArrowRight 
} from "lucide-react";

export default function CheckoutPage() {
  const router = useRouter();
  const { items, subtotal, totalItems, clearCart } = useCart();
  const { user } = useAuth();
  const [note, setNote] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const deliveryFee = totalItems > 0 ? 1200 : 0;
  const total = subtotal + deliveryFee;

  async function handlePlaceOrder() {
    if (!user) {
      setError("Please log in or create an account as a buyer before placing an order.");
      return;
    }
    if (items.length === 0) {
      setError("Your basket is empty.");
      return;
    }

    setSubmitting(true);
    setError(null);
    try {
      const payload = {
        buyerUid: user.id,
        items: items.map((i) => ({
          productId: i.productId,
          name: i.name,
          unit: i.unit,
          price: i.price,
          quantity: i.quantity,
        })),
        subtotal,
        deliveryFee,
        total,
        note,
        status: "pending",
        createdAt: serverTimestamp(),
      };

      await addDoc(collection(db, "orders"), payload);
      clearCart();
      router.push(`/buyer`);
    } catch (err: any) {
      const message = err?.message ?? "Failed to create order";
      setError(message);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 py-12 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <div className="flex items-center gap-3 mb-4">
            <div className="h-12 w-12 rounded-2xl bg-gradient-to-br from-emerald-500 to-teal-600 flex items-center justify-center shadow-lg shadow-emerald-500/25">
              <CreditCard className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-4xl font-bold text-slate-900">Checkout</h1>
              <p className="text-slate-600 mt-1">Review your order and complete payment</p>
            </div>
          </div>

          {/* Escrow Badge */}
          <div className="inline-flex items-center gap-3 px-6 py-4 rounded-2xl backdrop-blur-xl bg-emerald-50/80 border border-emerald-200/50">
            <Shield className="w-6 h-6 text-emerald-600" />
            <div>
              <p className="font-semibold text-emerald-900">Escrow Protection Active</p>
              <p className="text-sm text-emerald-700">
                Your payment is held safely until you confirm delivery
              </p>
            </div>
          </div>
        </motion.div>

        {items.length === 0 ? (
          /* Empty Cart State */
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-xl p-16 text-center"
          >
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-6">
              <Package className="w-12 h-12 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Your cart is empty</h2>
            <p className="text-slate-600 mb-6">Add some fresh produce to get started</p>
            <button
              onClick={() => router.push("/buyer")}
              className="inline-flex items-center gap-2 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-semibold shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all"
            >
              Browse Products
              <ArrowRight className="w-5 h-5" />
            </button>
          </motion.div>
        ) : (
          <div className="grid lg:grid-cols-[1.5fr_1fr] gap-8">
            {/* Left Column - Order Details */}
            <div className="space-y-6">
              {/* Order Items */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 }}
                className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Package className="w-6 h-6 text-emerald-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Order Items</h2>
                </div>

                <div className="space-y-4">
                  {items.map((item, idx) => (
                    <motion.div
                      key={item.productId}
                      initial={{ opacity: 0, x: -20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: 0.1 + idx * 0.05 }}
                      className="flex items-center justify-between p-4 rounded-2xl bg-slate-50 border border-slate-200"
                    >
                      <div className="flex-1">
                        <h3 className="font-bold text-slate-900 mb-1">{item.name}</h3>
                        <p className="text-sm text-slate-600">
                          {item.quantity} × {item.unit}
                        </p>
                      </div>
                      <div className="text-right">
                        <p className="text-xl font-bold text-slate-900">
                          ₦{(item.price * item.quantity).toLocaleString()}
                        </p>
                        <p className="text-sm text-slate-600">
                          ₦{item.price.toLocaleString()} each
                        </p>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>

              {/* Delivery Instructions */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-xl p-8"
              >
                <div className="flex items-center gap-3 mb-4">
                  <MessageSquare className="w-6 h-6 text-blue-600" />
                  <h2 className="text-2xl font-bold text-slate-900">Delivery Instructions</h2>
                </div>

                <p className="text-sm text-slate-600 mb-4">
                  Add a note for the rider or seller (e.g., "Call when you reach the junction" or "Green gate")
                </p>

                <textarea
                  value={note}
                  onChange={(e) => setNote(e.target.value)}
                  placeholder="Enter your delivery instructions here..."
                  rows={4}
                  className="w-full px-4 py-3 rounded-xl border-2 border-slate-200 focus:border-emerald-500 focus:outline-none transition-colors text-slate-900 resize-none"
                />
              </motion.div>

              {/* How Escrow Works */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="backdrop-blur-xl bg-gradient-to-br from-blue-50 to-teal-50 border border-blue-200/50 rounded-3xl p-8"
              >
                <div className="flex items-center gap-3 mb-6">
                  <Lock className="w-6 h-6 text-blue-600" />
                  <h2 className="text-xl font-bold text-slate-900">How Escrow Works</h2>
                </div>

                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                      1
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 mb-1">Payment Held Safely</p>
                      <p className="text-sm text-slate-700">
                        You pay into escrow now, not directly to the seller
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                      2
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 mb-1">Order Prepared & Delivered</p>
                      <p className="text-sm text-slate-700">
                        Riders pick up from the market and bring to your address
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-blue-600 text-white flex items-center justify-center font-bold text-sm">
                      3
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 mb-1">You Confirm Quality</p>
                      <p className="text-sm text-slate-700">
                        Check quantity and freshness before tapping "Order received"
                      </p>
                    </div>
                  </div>

                  <div className="flex items-start gap-3">
                    <div className="flex-shrink-0 w-8 h-8 rounded-full bg-emerald-600 text-white flex items-center justify-center font-bold text-sm">
                      4
                    </div>
                    <div>
                      <p className="font-semibold text-slate-900 mb-1">Seller Gets Paid</p>
                      <p className="text-sm text-slate-700">
                        Only after your confirmation do we release funds to the seller
                      </p>
                    </div>
                  </div>
                </div>
              </motion.div>
            </div>

            {/* Right Column - Payment Summary */}
            <div className="lg:sticky lg:top-24">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.2 }}
                className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-xl p-8 space-y-6"
              >
                <h2 className="text-2xl font-bold text-slate-900">Payment Summary</h2>

                {/* Price Breakdown */}
                <div className="space-y-4">
                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <span className="text-slate-600">Subtotal ({totalItems} items)</span>
                    <span className="text-lg font-semibold text-slate-900">
                      ₦{subtotal.toLocaleString()}
                    </span>
                  </div>

                  <div className="flex justify-between items-center pb-3 border-b border-slate-200">
                    <div className="flex items-center gap-2">
                      <Truck className="w-5 h-5 text-slate-500" />
                      <span className="text-slate-600">Delivery Fee</span>
                    </div>
                    <span className="text-lg font-semibold text-slate-900">
                      ₦{deliveryFee.toLocaleString()}
                    </span>
                  </div>

                  <div className="pt-2">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-lg font-bold text-slate-900">Total to Pay</span>
                      <span className="text-3xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                        ₦{total.toLocaleString()}
                      </span>
                    </div>
                    <p className="text-xs text-slate-500 text-right">Held in escrow until delivery</p>
                  </div>
                </div>

                {/* Error Message */}
                {error && (
                  <motion.div
                    initial={{ opacity: 0, y: -10 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="flex items-start gap-3 p-4 rounded-xl bg-red-50 border border-red-200"
                  >
                    <AlertCircle className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
                    <p className="text-sm text-red-700">{error}</p>
                  </motion.div>
                )}

                {/* Place Order Button */}
                <button
                  type="button"
                  onClick={handlePlaceOrder}
                  disabled={submitting || items.length === 0}
                  className="group w-full flex items-center justify-center gap-3 px-8 py-5 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {submitting ? (
                    <>
                      <div className="w-6 h-6 border-2 border-white border-t-transparent rounded-full animate-spin" />
                      Placing Order...
                    </>
                  ) : (
                    <>
                      <Lock className="w-6 h-6" />
                      Place Order & Pay into Escrow
                      <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                    </>
                  )}
                </button>

                {/* Trust Indicators */}
                <div className="space-y-3 pt-4 border-t border-slate-200">
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <span>Your payment is 100% protected by escrow</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <span>Free cancellation before delivery</span>
                  </div>
                  <div className="flex items-center gap-3 text-sm text-slate-600">
                    <CheckCircle2 className="w-5 h-5 text-emerald-600 flex-shrink-0" />
                    <span>Real-time order tracking included</span>
                  </div>
                </div>

                {/* Security Badge */}
                <div className="rounded-2xl bg-slate-50 border border-slate-200 p-4 text-center">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Shield className="w-5 h-5 text-slate-600" />
                    <span className="text-sm font-semibold text-slate-900">Secure Payment</span>
                  </div>
                  <p className="text-xs text-slate-600">
                    256-bit SSL encryption protects your data
                  </p>
                </div>
              </motion.div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}