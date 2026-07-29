"use client";

import { Label, Nebulosa } from "@/components/ui";

export default function Hero() {
  return (
    <section className="relative text-center py-20 md:py-28 px-6 animate-fade-in overflow-hidden">
      <Nebulosa color="rosa" position="top-right" size="lg" />
      <Nebulosa color="azul" position="bottom-left" size="lg" />

      <Label className="mb-6">entre todos le hacemos</Label>

      <h1 className="leading-none mb-8">
        <span
          className="block text-[48px] md:text-[56px] text-[#D94F8A]"
          style={{ fontFamily: "var(--font-dancing)" }}
        >
          un regalito
        </span>
        <span
          className="block text-[56px] md:text-[72px] font-semibold text-[#1A1A1A] mt-1"
          style={{ fontFamily: "var(--font-playfair)" }}
        >
          para Lu
        </span>
      </h1>

      <p className="text-lg md:text-xl max-w-md mx-auto leading-relaxed text-[#8A7E72]">
        Juntamos entre todos para hacerle un regalo especial.
        <br />
        Dejá tu aporte y un mensajito.
      </p>

      <div className="mt-10 w-20 h-[2px] mx-auto bg-[#D94F8A]" />
    </section>
  );
}
