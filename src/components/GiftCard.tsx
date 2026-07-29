"use client";

import Image from "next/image";
import { Gift } from "@/types";
import { formatPrice } from "@/lib/utils";
import { Badge } from "@/components/ui";

interface GiftCardProps {
  gift: Gift;
  isUnlocked: boolean;
  index: number;
}

export default function GiftCard({ gift, isUnlocked, index }: GiftCardProps) {
  return (
    <a
      href={gift.link}
      target="_blank"
      rel="noopener noreferrer"
      className={`group block rounded-[var(--radius-card)] overflow-hidden transition-all duration-300 hover:scale-[1.02] hover:shadow-lg opacity-0 animate-fade-in-up stagger-${index + 1} bg-white border`}
      style={{
        borderColor: isUnlocked ? "var(--color-rosa)" : "var(--color-border)",
        borderWidth: isUnlocked ? "2px" : "1px",
      }}
    >
      <div className="relative aspect-square overflow-hidden">
        <Image
          src={gift.image}
          alt={gift.name}
          fill
          className="object-cover transition-all duration-500 group-hover:scale-105 grayscale"
          sizes="(max-width: 768px) 100vw, 50vw"
        />
        {isUnlocked && (
          <div className="absolute top-3 right-3">
            <Badge>✓</Badge>
          </div>
        )}
      </div>
      <div className="p-5">
        <h3
          className="text-lg mb-1 text-[var(--color-negro)]"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {gift.name}
        </h3>
        <p className="text-lg font-medium text-[var(--color-rosa)]">
          {formatPrice(gift.price)}
        </p>
        <p className="text-xs mt-2 text-[var(--color-gris)] group-hover:underline">
          Ver producto →
        </p>
      </div>
    </a>
  );
}
