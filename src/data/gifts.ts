import { Gift } from "@/types";

export const gifts: Gift[] = [
  {
    id: "campera",
    name: "Campera",
    price: 100000,
    image: "/gifts/placeholder.jpg",
    link: "#",
    emoji: "🧥",
  },
  {
    id: "pantalon",
    name: "Pantalón",
    price: 80000,
    image: "/gifts/placeholder.jpg",
    link: "#",
    emoji: "👖",
  },
  {
    id: "cepillo",
    name: "Cepillo",
    price: 50000,
    image: "/gifts/placeholder.jpg",
    link: "#",
    emoji: "💆",
  },
  {
    id: "serum",
    name: "Serum",
    price: 40000,
    image: "/gifts/placeholder.jpg",
    link: "#",
    emoji: "✨",
  },
  {
    id: "malla",
    name: "Malla",
    price: 60000,
    image: "/gifts/placeholder.jpg",
    link: "#",
    emoji: "👙",
  },
];

export const PAYMENT_ALIAS = "macatapia";
export const PAYMENT_BANK = "BBVA";

export function getTotalGoal(): number {
  return gifts.reduce((sum, gift) => sum + gift.price, 0);
}

export function getUnlockedGifts(total: number): string[] {
  const unlocked: string[] = [];
  let accumulated = 0;

  for (const gift of gifts) {
    accumulated += gift.price;
    if (total >= accumulated) {
      unlocked.push(gift.id);
    }
  }

  return unlocked;
}
