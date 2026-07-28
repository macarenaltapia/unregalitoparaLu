"use client";

export default function Hero() {
  return (
    <section className="text-center py-16 px-6 animate-fade-in">
      <p
        className="text-sm uppercase tracking-[0.3em] mb-4"
        style={{ color: "var(--color-bordo)" }}
      >
        entre todos le hacemos
      </p>
      <h1
        className="text-5xl md:text-7xl font-serif leading-tight mb-6"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Un regalito
        <br />
        <span style={{ color: "var(--color-bordo)" }}>para Lu</span>
      </h1>
      <p
        className="text-lg md:text-xl max-w-md mx-auto leading-relaxed"
        style={{ color: "var(--color-warm-gray)" }}
      >
        Juntamos entre todos para hacerle un regalo especial.
        <br />
        Dejá tu aporte y un mensajito.
      </p>
      <div
        className="mt-8 w-24 h-[2px] mx-auto"
        style={{ background: "var(--color-bordo)" }}
      />
    </section>
  );
}
