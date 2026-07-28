"use client";

import { useState } from "react";
import PaymentInfo from "./PaymentInfo";

interface ContributionFormProps {
  onSuccess: () => void;
}

export default function ContributionForm({
  onSuccess,
}: ContributionFormProps) {
  const [name, setName] = useState("");
  const [amount, setAmount] = useState("");
  const [message, setMessage] = useState("");
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !amount) return;

    setStatus("submitting");

    try {
      const res = await fetch("/api/contributions", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: name.trim(),
          amount: Number(amount),
          message: message.trim(),
        }),
      });

      if (!res.ok) throw new Error("Error al enviar");

      setStatus("success");
      setName("");
      setAmount("");
      setMessage("");
      onSuccess();

      setTimeout(() => setStatus("idle"), 3000);
    } catch {
      setStatus("error");
      setTimeout(() => setStatus("idle"), 3000);
    }
  };

  return (
    <section className="px-6 py-10 max-w-lg mx-auto w-full">
      <h2
        className="text-2xl md:text-3xl font-serif text-center mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Quiero contribuir
      </h2>

      <PaymentInfo />

      <form onSubmit={handleSubmit} className="mt-8 space-y-4">
        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--color-negro)" }}
          >
            Tu nombre
          </label>
          <input
            type="text"
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            placeholder="Ej: María"
            className="w-full px-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 border border-[var(--color-crema-dark)] bg-white focus:ring-2 focus:ring-[var(--color-bordo)]"
          />
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--color-negro)" }}
          >
            Monto que transferiste
          </label>
          <div className="relative">
            <span
              className="absolute left-4 top-1/2 -translate-y-1/2 text-sm"
              style={{ color: "var(--color-warm-gray)" }}
            >
              $
            </span>
            <input
              type="number"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
              min="1"
              placeholder="10000"
              className="w-full pl-8 pr-4 py-3 rounded-xl text-sm outline-none transition-all duration-200 border border-[var(--color-crema-dark)] bg-white focus:ring-2 focus:ring-[var(--color-bordo)]"
            />
          </div>
        </div>

        <div>
          <label
            className="block text-sm font-medium mb-1.5"
            style={{ color: "var(--color-negro)" }}
          >
            Mensaje{" "}
            <span style={{ color: "var(--color-warm-light)" }}>(opcional)</span>
          </label>
          <textarea
            value={message}
            onChange={(e) => setMessage(e.target.value)}
            placeholder="Un mensajito para Lu..."
            rows={3}
            className="w-full px-4 py-3 rounded-xl text-sm outline-none resize-none transition-all duration-200 border border-[var(--color-crema-dark)] bg-white focus:ring-2 focus:ring-[var(--color-bordo)]"
          />
        </div>

        <button
          type="submit"
          disabled={status === "submitting"}
          className="w-full py-3.5 rounded-full text-white font-medium transition-all duration-300 hover:opacity-90 disabled:opacity-50"
          style={{ background: "var(--color-bordo)" }}
        >
          {status === "submitting"
            ? "Enviando..."
            : status === "success"
              ? "¡Gracias por tu aporte!"
              : status === "error"
                ? "Hubo un error, intentá de nuevo"
                : "Confirmar aporte"}
        </button>

        {status === "success" && (
          <p
            className="text-center text-sm animate-fade-in-up"
            style={{ color: "var(--color-bordo)" }}
          >
            Tu mensaje va a aparecer en el muro
          </p>
        )}
      </form>
    </section>
  );
}
