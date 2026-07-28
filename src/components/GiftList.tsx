"use client";

import { gifts, getUnlockedGifts } from "@/data/gifts";
import GiftCard from "./GiftCard";

interface GiftListProps {
  total: number;
}

export default function GiftList({ total }: GiftListProps) {
  const unlocked = getUnlockedGifts(total);
  const sorted = [...gifts].sort((a, b) => a.price - b.price);

  return (
    <section className="px-6 py-10 max-w-2xl mx-auto w-full">
      <h2
        className="text-2xl md:text-3xl font-serif text-center mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Los regalos
      </h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sorted.map((gift, i) => (
          <GiftCard
            key={gift.id}
            gift={gift}
            isUnlocked={unlocked.includes(gift.id)}
            index={i}
          />
        ))}
      </div>
    </section>
  );
}
