"use client";

import { useEffect, useState } from "react";
import { useParams } from "next/navigation";
import { api } from "@/lib/api";
import { ProductCard } from "@/components/product/ProductCard";
import { demoProducts, type DemoProduct } from "@/data/demoProducts";

interface Product {
  id: string;
  name: string;
  category: string;
  price: number;
  unit: string;
}

export default function CategoryPage() {
  const params = useParams<{ slug: string }>();
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function load() {
      try {
        const res = await api.get<Product[]>("/products");
        if (res.data && res.data.length > 0) {
          setProducts(res.data);
          return;
        }
      } catch {
        // fall back to demo data below
      } finally {
        setLoading(false);
      }

      const mappedFromDemo: Product[] = demoProducts.map((p: DemoProduct): Product => ({
        id: String(p.id),
        name: p.name,
        category: p.category,
        price: p.price,
        unit: p.unit,
      }));
      setProducts(mappedFromDemo);
    }
    load();
  }, []);

  const slug = params?.slug ?? "all";
  const label = slug === "all" ? "All products" : slug.replace(/-/g, " ");
  const filtered =
    slug === "all"
      ? products
      : products.filter((p) => p.category.toLowerCase().includes(String(slug).toLowerCase()));

  return (
    <div className="mx-auto max-w-6xl px-4 py-8 space-y-4">
      <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
        <div>
          <h1 className="font-heading text-2xl tracking-tight text-earthBrown capitalize">{label}</h1>
          <p className="text-xs text-earthBrown/70">
            Browse fresh items that match this category. Pay safely into escrow and track delivery to your street.
          </p>
        </div>
      </div>

      {loading && <p className="text-sm text-earthBrown/70">Loading products…</p>}
      {!loading && filtered.length === 0 && (
        <p className="text-sm text-earthBrown/70">No products yet in this category.</p>
      )}

      <div className="grid gap-4 sm:grid-cols-2 md:grid-cols-3">
        {filtered.map((p) => (
          <ProductCard
            key={p.id}
            id={p.id}
            name={p.name}
            category={p.category}
            price={p.price}
            unit={p.unit}
          />
        ))}
      </div>
    </div>
  );
}
