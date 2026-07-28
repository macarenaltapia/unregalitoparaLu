"use client";

import { ContributionPublic } from "@/types";

interface MessageWallProps {
  messages: ContributionPublic[];
}

export default function MessageWall({ messages }: MessageWallProps) {
  if (messages.length === 0) return null;

  return (
    <section className="px-6 py-10 max-w-2xl mx-auto w-full">
      <h2
        className="text-2xl md:text-3xl font-serif text-center mb-8"
        style={{ fontFamily: "var(--font-playfair)" }}
      >
        Mensajes para Lu
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
        {messages.map((msg, i) => (
          <div
            key={`${msg.name}-${msg.created_at}`}
            className={`rounded-2xl p-5 opacity-0 animate-fade-in-up stagger-${(i % 5) + 1}`}
            style={{ background: "#FFFFFF" }}
          >
            <p
              className="text-sm leading-relaxed mb-3"
              style={{ color: "var(--color-negro)" }}
            >
              &ldquo;{msg.message}&rdquo;
            </p>
            <p
              className="text-xs font-medium"
              style={{ color: "var(--color-bordo)" }}
            >
              — {msg.name}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
