import { Gift } from "@/types";

export const gifts: Gift[] = [
  {
    id: "campera",
    name: "Campera Anorak Zara",
    price: 165990,
    image: "/gifts/campera.jpg",
    link: "https://www.zara.com/ar/en/short-water-repellent-windproof-puffer-anorak-p03046227.html?v1=546003996",
    emoji: "🧥",
  },
  {
    id: "pantalon",
    name: "Pantalón Adidas Classic",
    price: 139999,
    image: "/gifts/pantalon.jpg",
    link: "https://www.moov.com.ar/pantalon-adidas-classic-tp-mujer/ADKD7965.html",
    emoji: "👖",
  },
  {
    id: "cepillo",
    name: "Cepillo Daewoo 5 en 1",
    price: 49586,
    image: "/gifts/cepillo.jpg",
    link: "https://casadelaudio.com/cepillo-multifuncion-airflow-dcs-1001-daewoo-5-en-1-1400watts.html",
    emoji: "💆",
  },
  {
    id: "serum",
    name: "Sérum Kérastase Genesis",
    price: 132033,
    image: "/gifts/serum.jpg",
    link: "https://www.juleriaque.com.ar/genesis-serum-activate-365-65525/p",
    emoji: "✨",
  },
  {
    id: "malla",
    name: "Malla My Fair (top + bombacha)",
    price: 83920,
    image: "/gifts/malla-top.webp",
    link: "https://myfair.com/productos/top-milena-choco-reloc/",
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
