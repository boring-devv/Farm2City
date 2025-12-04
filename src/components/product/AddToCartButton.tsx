"use client";

import { useState } from "react";
import { useCart } from "@/context/CartContext";

interface AddToCartButtonProps {
  productId: string;
  name: string;
  unit: string;
  price: number;
  quantity: number;
}

export function AddToCartButton({ productId, name, unit, price, quantity, photoUrl }: AddToCartButtonProps & { photoUrl?: string | null }) {
  const { addItem } = useCart();
  const [justAdded, setJustAdded] = useState(false);

  return (
    <button
      type="button"
      className="button-primary w-full"
      onClick={() => {
        addItem({ productId, name, unit, price, quantity, photoUrl });
        setJustAdded(true);
        window.setTimeout(() => setJustAdded(false), 1200);
      }}
    >
      {justAdded ? "Added" : "Add to cart"}
    </button>
  );
}
