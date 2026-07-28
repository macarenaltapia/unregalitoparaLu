import { Gift } from "@/types";

export const gifts: Gift[] = [
  {
    id: "anorak-zara",
    name: "Anorak Zara",
    price: 165990,
    image: "/gifts/descarga.jfif",
    link: "https://www.zara.com/ar/en/short-water-repellent-windproof-puffer-anorak-p03046227.html?v1=546003996",
    emoji: "🧥",
  },
  {
    id: "regalo-2",
    name: "Regalo sorpresa",
    price: 85000,
    image: "/gifts/placeholder.jpg",
    link: "#",
    emoji: "🎁",
  },
];

export const PAYMENT_ALIAS = "macatapia";
export const PAYMENT_BANK = "BBVA";

export function getTotalGoal(): number {
  return gifts.reduce((sum, gift) => sum + gift.price, 0);
}

export function getUnlockedGifts(total: number): string[] {
  const sorted = [...gifts].sort((a, b) => a.price - b.price);
  const unlocked: string[] = [];
  let accumulated = 0;

  for (const gift of sorted) {
    accumulated += gift.price;
    if (total >= accumulated) {
      unlocked.push(gift.id);
    }
  }

  return unlocked;
}
