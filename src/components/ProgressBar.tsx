"use client";

import { gifts, getTotalGoal, getUnlockedGifts } from "@/data/gifts";

interface ProgressBarProps {
  total: number;
}

export default function ProgressBar({ total }: ProgressBarProps) {
  const goal = getTotalGoal();
  const percentage = Math.min((total / goal) * 100, 100);
  const unlocked = getUnlockedGifts(total);
  const sorted = [...gifts].sort((a, b) => a.price - b.price);

  let accumulated = 0;
  const milestones = sorted.map((gift) => {
    accumulated += gift.price;
    return {
      ...gift,
      threshold: accumulated,
      position: (accumulated / goal) * 100,
      isUnlocked: unlocked.includes(gift.id),
    };
  });

  const formatPrice = (price: number) =>
    new Intl.NumberFormat("es-AR", {
      style: "currency",
      currency: "ARS",
      maximumFractionDigits: 0,
    }).format(price);

  return (
    <section className="px-6 py-10 max-w-2xl mx-auto w-full animate-fade-in-up">
      <div className="text-center mb-6">
        <p
          className="text-3xl md:text-4xl font-serif"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          {formatPrice(total)}
        </p>
        <p className="text-sm mt-1" style={{ color: "var(--color-warm-gray)" }}>
          recaudados de {formatPrice(goal)}
        </p>
      </div>

      <div className="relative">
        <div
          className="h-3 rounded-full overflow-hidden"
          style={{ background: "var(--color-crema-dark)" }}
        >
          <div
            className="h-full rounded-full animate-fill-bar transition-all duration-1000"
            style={{
              width: `${percentage}%`,
              background: `linear-gradient(90deg, var(--color-bordo), var(--color-bordo-light))`,
            }}
          />
        </div>

        <div className="flex justify-between mt-6">
          {milestones.map((milestone) => (
            <div
              key={milestone.id}
              className="flex flex-col items-center text-center transition-all duration-500"
              style={{
                opacity: milestone.isUnlocked ? 1 : 0.4,
                transform: milestone.isUnlocked ? "scale(1)" : "scale(0.9)",
              }}
            >
              <span
                className="text-2xl mb-1"
                style={{
                  filter: milestone.isUnlocked ? "none" : "grayscale(1)",
                }}
              >
                {milestone.emoji}
              </span>
              <span
                className="text-xs font-medium"
                style={{
                  color: milestone.isUnlocked
                    ? "var(--color-bordo)"
                    : "var(--color-warm-light)",
                }}
              >
                {formatPrice(milestone.price)}
              </span>
              <span
                className="text-[11px] mt-0.5"
                style={{ color: "var(--color-warm-gray)" }}
              >
                {milestone.name}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
