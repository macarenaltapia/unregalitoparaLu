"use client";

import { useState, useEffect, useCallback } from "react";
import Hero from "@/components/Hero";
import ProgressBar from "@/components/ProgressBar";
import GiftList from "@/components/GiftList";
import ContributionForm from "@/components/ContributionForm";
import MessageWall from "@/components/MessageWall";
import { ContributionsResponse } from "@/types";

export default function Home() {
  const [data, setData] = useState<ContributionsResponse>({
    total: 0,
    messages: [],
  });
  const [loading, setLoading] = useState(true);

  const fetchData = useCallback(async () => {
    try {
      const res = await fetch("/api/contributions");
      if (res.ok) {
        const json = await res.json();
        setData(json);
      }
    } catch {
      // silently fail
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchData();
  }, [fetchData]);

  return (
    <main className="min-h-screen">
      <Hero />

      {loading ? (
        <div className="text-center py-10">
          <div
            className="inline-block w-6 h-6 rounded-full border-2 border-t-transparent animate-spin"
            style={{ borderColor: "var(--color-bordo)", borderTopColor: "transparent" }}
          />
        </div>
      ) : (
        <>
          <ProgressBar total={data.total} />
          <GiftList total={data.total} />
        </>
      )}

      <div
        className="w-full h-[1px] max-w-lg mx-auto my-4"
        style={{ background: "var(--color-crema-dark)" }}
      />

      <ContributionForm onSuccess={fetchData} />

      <div
        className="w-full h-[1px] max-w-lg mx-auto my-4"
        style={{ background: "var(--color-crema-dark)" }}
      />

      <MessageWall messages={data.messages} />

      <footer
        className="text-center py-8 text-xs"
        style={{ color: "var(--color-warm-light)" }}
      >
        Hecho con cariño para Lu
      </footer>
    </main>
  );
}
