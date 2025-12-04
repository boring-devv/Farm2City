"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { motion } from "framer-motion";
import Image from "next/image";
import { api } from "@/lib/api";
import { QuantityStepper } from "@/components/product/QuantityStepper";
import { AddToCartButton } from "@/components/product/AddToCartButton";
import { demoProducts, type DemoProduct } from "@/data/demoProducts";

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
  const [product, setProduct] = useState<Product | null>(null);
  const [loading, setLoading] = useState(true);
  const [quantity, setQuantity] = useState(1);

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
          name: raw.name,
          category: raw.category,
          description: raw.description,
          price: raw.price,
          unit: raw.unit,
          photoUrl: raw.photoUrl ?? fallbackDemo?.image ?? fallbackDemo?.image_page ?? null,
        };

        setProduct(mapped);
      } finally {
        setLoading(false);
      }
    }
    load();
  }, [params?.id]);

  if (loading) {
    return <div className="mx-auto max-w-3xl px-4 py-8 text-sm text-earthBrown/70">Loading product…</div>;
  }

  if (!product) {
    return <div className="mx-auto max-w-3xl px-4 py-8 text-sm text-earthBrown/70">Product not found.</div>;
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 grid gap-8 md:grid-cols-[1.2fr_1fr] items-start">
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        className="card-surface overflow-hidden"
      >
        <div className="relative h-64 w-full">
          {product.photoUrl ? (
            <Image
              src={product.photoUrl}
              alt={product.name}
              fill
              sizes="(min-width: 768px) 50vw, 100vw"
              className="object-cover"
            />
          ) : (
            <div className="h-full w-full bg-gradient-to-br from-freshGreen/25 to-tomatoRed/15" />
          )}
        </div>
      </motion.div>
      <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="space-y-4">
        <h1 className="font-heading text-2xl tracking-tight text-earthBrown">{product.name}</h1>
        <p className="text-xs uppercase tracking-wide text-earthBrown/60">{product.category}</p>
        <p className="font-label text-lg">
          ₦{product.price.toLocaleString()} <span className="text-xs text-earthBrown/70">/ {product.unit}</span>
        </p>
        <p className="text-sm text-earthBrown/80">
          {product.description || "Fresh from today&apos;s market, sourced directly from farmers and trusted sellers."}
        </p>
        <div className="rounded-xl bg-marketSand/80 border border-milletGrey px-3 py-2 text-xs text-earthBrown/80">
          <p className="font-medium mb-1">Payment protection</p>
          <p>
            Your money is held in escrow with Farm2City and only released to the seller after you confirm that your order
            was delivered in good condition.
          </p>
        </div>
        <div className="space-y-3">
          <div className="flex items-center gap-3 text-xs">
            <span className="text-earthBrown/75">Quantity</span>
            <QuantityStepper value={quantity} onChange={setQuantity} />
          </div>
          <AddToCartButton
            productId={product.id}
            name={product.name}
            unit={product.unit}
            price={product.price}
            quantity={quantity}
          />
        </div>
      </motion.div>
    </div>
  );
}
