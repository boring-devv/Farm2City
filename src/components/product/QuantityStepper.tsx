"use client";

import type { ChangeEvent } from "react";

interface QuantityStepperProps {
  value: number;
  onChange: (value: number) => void;
  min?: number;
}

export function QuantityStepper({ value, onChange, min = 1 }: QuantityStepperProps) {
  const handleInput = (e: ChangeEvent<HTMLInputElement>) => {
    const next = Math.max(min, Number(e.target.value) || min);
    onChange(next);
  };

  return (
    <div className="inline-flex items-center gap-1 rounded-full border border-milletGrey bg-white/90 px-2 py-1 text-xs">
      <button
        type="button"
        className="px-2 rounded-full hover:bg-marketSand/70"
        onClick={() => onChange(Math.max(min, value - 1))}
      >
        -
      </button>
      <input
        type="number"
        min={min}
        className="w-10 bg-transparent text-center outline-none"
        value={value}
        onChange={handleInput}
      />
      <button
        type="button"
        className="px-2 rounded-full hover:bg-marketSand/70"
        onClick={() => onChange(value + 1)}
      >
        +
      </button>
    </div>
  );
}
