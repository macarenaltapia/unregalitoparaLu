"use client";

import Image from "next/image";
import { Gift } from "@/types";

interface GiftCardProps {
  gift: Gift;
  isUnlocked: boolean;
  index: number;
}

export default function GiftCard({ gift, isUnlocked, index }: GiftCardProps) {
  const formatPrice = (price: number) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <a
      href={gift.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block rounded-2xl overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg opacity-0 animate-fade-in-up stagger-${index + 1}`}
      style={{
        background: "#FFFFFF",
        border: isUnlocked
          ? "2px solid var(--color-bordo)"
          : "2px solid transparent",
      }}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={gift.image}
          alt={gift.name}
          fill
          className="object-cover transition-transform duration-500 group-hover:scale-105"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {isUnlocked && (
          <div
            className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center text-white text-sm animate-scale-in"
            style={{ background: "var(--color-bordo)" }}
          >
            ✓
          </div>
        )}
      </div>
      <div className="p-5">
        <h3
          className="font-serif text-lg mb-1"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {gift.name}
        </h3>
        <p
          className="text-lg font-medium"
          style={{ color: "var(--color-bordo)" }}
        >
          {formatPrice(gift.price)}
        </p>
        <p
          className="text-xs mt-2 flex items-center gap-1 transition-colors group-hover:underline"
          style={{ color: "var(--color-warm-gray)" }}
        >
          Ver producto →
        </p>
      </div>
    </a>
  );
}
