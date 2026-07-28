"use client";

import { useState } from "react";
import { PAYMENT_ALIAS, PAYMENT_BANK } from "@/data/gifts";

export default function PaymentInfo() {
  const [copied, setCopied] = useState(false);

  const handleCopy = async () => {
    await navigator.clipboard.writeText(PAYMENT_ALIAS);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div
      className="rounded-2xl p-6 text-center animate-fade-in-up"
      style={{ background: "var(--color-crema-dark)" }}
    >
      <p
        className="text-sm uppercase tracking-[0.2em] mb-3"
        style={{ color: "var(--color-warm-gray)" }}
      >
        Transferí a
      </p>
      <p
        className="text-2xl font-serif mb-1"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        {PAYMENT_ALIAS}
      </p>
      <p className="text-sm mb-4" style={{ color: "var(--color-warm-gray)" }}>
        {PAYMENT_BANK}
      </p>
      <button
        onClick={handleCopy}
        className="px-6 py-2.5 rounded-full text-sm font-medium text-white transition-all duration-300"
        style={{
          background: copied
            ? "var(--color-warm-gray)"
            : "var(--color-bordo)",
        }}
      >
        {copied ? "¡Copiado!" : "Copiar alias"}
      </button>
    </div>
  );
}
