"use client";

import { useEffect, useState } from "react";
import { useParams, useRouter } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { api } from "@/lib/api";
import { useCart } from "@/context/CartContext";
import { demoProducts, type DemoProduct } from "@/data/demoProducts";
import { 
  ShoppingCart, Shield, Truck, Star, Plus, Minus, 
  ArrowLeft, CheckCircle2, Package, MapPin, Zap
} from "lucide-react";

interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  price: number;
  unit: string;
  photoUrl?: string | null;
}

type ApiProduct = Product & {
  photoUrl?: string | null;
};

export default function ProductPage() {
  const params = useParams<{ id: string }>();
  const router = useRouter();
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);
  const [addedToCart, setAddedToCart] = useState(false);
  const { addItem } = useCart();

  useEffect(() => {
    async function load() {
      try {
        if (!params?.id) return;
        const res = await api.get<ApiProduct>(`/products/${params.id}`);

        const raw = res.data;
        const fallbackDemo: DemoProduct | undefined = demoProducts.find(
          (p) => String(p.id) === String(params.id)
        );

        const mapped: Product = {
          id: String(raw.id),
          name: raw.name ?? fallbackDemo?.name ?? "Product",
          category: raw.category ?? fallbackDemo?.category ?? "",
          description:
            raw.description ||
            "Fresh from today's market, sourced directly from farmers and trusted sellers.",
          price: raw.price ?? fallbackDemo?.price ?? 0,
          unit: raw.unit ?? fallbackDemo?.unit ?? "unit",
          photoUrl: raw.photoUrl ?? fallbackDemo?.image ?? fallbackDemo?.image_page ?? null,
        };

        setProduct(mapped);
        return;
      } catch {
        // Fallback entirely to demo data when API is unavailable
        if (!params?.id) return;
        const fallbackDemo: DemoProduct | undefined = demoProducts.find(
          (p) => String(p.id) === String(params.id)
        );
        if (fallbackDemo) {
          const mappedFromDemo: Product = {
            id: String(fallbackDemo.id),
            name: fallbackDemo.name,
            category: fallbackDemo.category,
            description:
              "Fresh from today's demo market listing. Replace with real product description once backend is ready.",
            price: fallbackDemo.price,
            unit: fallbackDemo.unit,
            photoUrl: fallbackDemo.image ?? fallbackDemo.image_page ?? null,
          };
          setProduct(mappedFromDemo);
        }
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params?.id]);

  const incrementQuantity = () => setQuantity(prev => prev + 1);
  const decrementQuantity = () => setQuantity(prev => Math.max(1, prev - 1));

  const handleAddToCart = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      unit: product.unit,
      price: product.price,
      quantity,
      photoUrl: product.photoUrl,
    });
    setAddedToCart(true);
    setTimeout(() => setAddedToCart(false), 2000);
  };

  const handleBuyNow = () => {
    if (!product) return;
    addItem({
      productId: product.id,
      name: product.name,
      unit: product.unit,
      price: product.price,
      quantity,
      photoUrl: product.photoUrl,
    });
    router.push("/buyer/checkout");
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 py-12 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="grid lg:grid-cols-2 gap-12 items-start">
            <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl overflow-hidden shadow-xl">
              <div className="h-[500px] bg-slate-200 animate-pulse" />
            </div>
            <div className="space-y-6">
              <div className="h-10 bg-slate-200 rounded-lg w-3/4 animate-pulse" />
              <div className="h-6 bg-slate-200 rounded-lg w-1/4 animate-pulse" />
              <div className="h-20 bg-slate-200 rounded-lg animate-pulse" />
            </div>
          </div>
        </div>
      </div>
    );
  }

  if (!product) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 py-12 px-4">
        <div className="mx-auto max-w-7xl">
          <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl shadow-xl p-16 text-center">
            <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-br from-slate-100 to-slate-200 flex items-center justify-center mb-6">
              <Package className="w-12 h-12 text-slate-400" />
            </div>
            <h2 className="text-2xl font-bold text-slate-900 mb-2">Product not found</h2>
            <p className="text-slate-600 mb-6">The product you're looking for doesn't exist or has been removed</p>
            <button
              onClick={() => router.push("/buyer")}
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-all"
            >
              <ArrowLeft className="w-5 h-5" />
              Back to Products
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-white to-emerald-50/30 py-12 px-4">
      <div className="mx-auto max-w-7xl">
        {/* Back Button */}
        <motion.button
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => router.push("/buyer")}
          className="inline-flex items-center gap-2 px-4 py-2 text-slate-600 hover:text-emerald-600 font-medium mb-8 transition-colors"
        >
          <ArrowLeft className="w-5 h-5" />
          Back to Products
        </motion.button>

        <div className="grid lg:grid-cols-2 gap-12 items-start">
          {/* Product Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="space-y-4"
          >
            <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-3xl overflow-hidden shadow-2xl">
              <div className="relative h-[500px] w-full">
                {product.photoUrl ? (
                  <Image
                    src={product.photoUrl}
                    alt={product.name}
                    fill
                    sizes="(min-width: 1024px) 50vw, 100vw"
                    className="object-cover"
                  />
                ) : (
                  <div className="h-full w-full bg-gradient-to-br from-emerald-100 via-teal-50 to-orange-100 flex items-center justify-center">
                    <div className="text-center space-y-3">
                      <Package className="w-24 h-24 text-emerald-600 mx-auto" />
                      <p className="text-slate-600 font-medium">Fresh Product Image</p>
                    </div>
                  </div>
                )}
                <div className="absolute top-4 right-4 px-4 py-2 bg-white/90 backdrop-blur-sm rounded-full text-sm font-semibold text-emerald-600 shadow-lg">
                  Fresh Today
                </div>
              </div>
            </div>

            {/* Trust Badges */}
            <div className="grid grid-cols-3 gap-3">
              <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl p-4 text-center">
                <Shield className="w-6 h-6 text-emerald-600 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700">Escrow Protected</p>
              </div>
              <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl p-4 text-center">
                <Truck className="w-6 h-6 text-blue-600 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700">Fast Delivery</p>
              </div>
              <div className="backdrop-blur-xl bg-white/80 border border-white/20 rounded-2xl p-4 text-center">
                <Star className="w-6 h-6 text-yellow-600 mx-auto mb-2" />
                <p className="text-xs font-semibold text-slate-700">Quality Assured</p>
              </div>
            </div>
          </motion.div>

          {/* Product Details */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="space-y-6"
          >
            {/* Category Badge */}
            <div className="inline-block px-4 py-2 rounded-xl bg-emerald-100 text-emerald-700 text-sm font-semibold uppercase tracking-wider">
              {product.category}
            </div>

            {/* Product Name */}
            <h1 className="text-4xl md:text-5xl font-bold text-slate-900 leading-tight">
              {product.name}
            </h1>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-4">
              <div className="flex items-center gap-1">
                {[...Array(5)].map((_, i) => (
                  <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
                ))}
              </div>
              <span className="text-slate-600 text-sm">(4.8 rating)</span>
              <span className="text-slate-400">•</span>
              <span className="text-slate-600 text-sm">127 orders</span>
            </div>

            {/* Price */}
            <div className="py-6 border-y border-slate-200">
              <div className="flex items-baseline gap-3">
                <span className="text-5xl font-bold bg-gradient-to-r from-emerald-600 to-teal-600 bg-clip-text text-transparent">
                  ₦{product.price.toLocaleString()}
                </span>
                <span className="text-xl text-slate-600">per {product.unit}</span>
              </div>
            </div>

            {/* Description */}
            <div className="space-y-2">
              <h3 className="text-lg font-bold text-slate-900">About this product</h3>
              <p className="text-slate-600 leading-relaxed">
                {product.description || "Fresh from today's market."}
              </p>
            </div>

            {/* Seller Info */}
            <div className="backdrop-blur-xl bg-gradient-to-br from-blue-50 to-teal-50 border border-blue-200/50 rounded-2xl p-6 space-y-3">
              <div className="flex items-center gap-3">
                <div className="h-12 w-12 rounded-full bg-gradient-to-br from-emerald-400 to-teal-500" />
                <div className="flex-1">
                  <p className="font-bold text-slate-900">Fresh Farms Lagos</p>
                  <div className="flex items-center gap-2 text-sm text-slate-600">
                    <MapPin className="w-4 h-4" />
                    <span>Mile 12 Market</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="flex items-center gap-1">
                    <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                    <span className="font-bold text-slate-900">4.9</span>
                  </div>
                  <span className="text-xs text-slate-600">Verified</span>
                </div>
              </div>
            </div>

            {/* Escrow Protection Info */}
            <div className="backdrop-blur-xl bg-emerald-50 border border-emerald-200 rounded-2xl p-6 space-y-3">
              <div className="flex items-start gap-3">
                <Shield className="w-6 h-6 text-emerald-600 flex-shrink-0 mt-0.5" />
                <div className="space-y-1">
                  <h3 className="font-bold text-slate-900">Payment Protection</h3>
                  <p className="text-sm text-slate-700">
                    Your money is held in escrow with Farm2City and only released to the seller 
                    after you confirm that your order was delivered in good condition.
                  </p>
                </div>
              </div>
            </div>

            {/* Quantity Selector */}
            <div className="space-y-3">
              <label className="block text-sm font-bold text-slate-900">Quantity</label>
              <div className="flex items-center gap-4">
                <div className="flex items-center gap-3">
                  <button
                    onClick={decrementQuantity}
                    className="h-12 w-12 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-600 font-bold transition-all flex items-center justify-center"
                  >
                    <Minus className="w-5 h-5" />
                  </button>
                  <input
                    type="number"
                    min={1}
                    value={quantity}
                    onChange={(e) => setQuantity(Math.max(1, Number(e.target.value) || 1))}
                    className="w-20 h-12 rounded-xl border-2 border-slate-200 text-center font-bold text-xl text-slate-900 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-transparent"
                  />
                  <button
                    onClick={incrementQuantity}
                    className="h-12 w-12 rounded-xl bg-slate-100 hover:bg-emerald-100 text-slate-700 hover:text-emerald-600 font-bold transition-all flex items-center justify-center"
                  >
                    <Plus className="w-5 h-5" />
                  </button>
                </div>
                <div className="flex-1 text-right">
                  <div className="text-sm text-slate-600">Total</div>
                  <div className="text-2xl font-bold text-slate-900">
                    ₦{(product.price * quantity).toLocaleString()}
                  </div>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="space-y-3 pt-4">
              <button
                onClick={handleAddToCart}
                disabled={addedToCart}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-gradient-to-r from-emerald-600 to-teal-600 text-white rounded-2xl font-bold text-lg shadow-lg shadow-emerald-500/25 hover:shadow-xl hover:shadow-emerald-500/40 transition-all disabled:opacity-50"
              >
                {addedToCart ? (
                  <>
                    <CheckCircle2 className="w-6 h-6" />
                    Added to Cart!
                  </>
                ) : (
                  <>
                    <ShoppingCart className="w-6 h-6" />
                    Add to Cart
                  </>
                )}
              </button>

              <button
                onClick={handleBuyNow}
                className="w-full flex items-center justify-center gap-3 px-8 py-4 bg-white border-2 border-slate-200 text-slate-700 rounded-2xl font-bold text-lg hover:border-emerald-300 hover:bg-emerald-50 hover:text-emerald-600 transition-all"
              >
                <Zap className="w-6 h-6" />
                Buy Now – Pay into Escrow
              </button>
            </div>

            {/* Additional Info */}
            <div className="pt-4 space-y-2 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Same-day delivery available</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Freshness guaranteed or money back</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-5 h-5 text-emerald-600" />
                <span>Secure escrow payment protection</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </div>
  );
}