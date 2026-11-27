import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useRef, useState } from "react";
import { SalesTopSections } from "@/components/sales-page/SalesTopSections";
import {
  SalesOfferSections,
  StickyCheckoutBar,
} from "@/components/sales-page/SalesOfferSections";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Farol Turbo Pro — Curso de Restauração de Faróis do Zero" },
      {
        name: "description",
        content:
          "Aprenda a restaurar faróis amarelados do zero, passo a passo, com 22 videoaulas, guia completo e 3 bônus práticos por R$ 19,90.",
      },
      {
        property: "og:title",
        content: "Farol Turbo Pro — Restauração de Faróis do Zero",
      },
      {
        property: "og:description",
        content:
          "22 videoaulas, Guia Completo Farol Turbo Pro, checklist, guia de compras e planilhas prontas por R$ 19,90.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary" },
    ],
  }),
  component: SalesPage,
});

function SalesPage() {
  const heroRef = useRef<HTMLElement | null>(null);
  const [showStickyBar, setShowStickyBar] = useState(false);

  useEffect(() => {
    const heroElement = heroRef.current;
    if (!heroElement || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (entry) setShowStickyBar(!entry.isIntersecting);
      },
      { threshold: 0 },
    );
    observer.observe(heroElement);
    return () => observer.disconnect();
  }, []);

  return (
    <main className="min-h-screen bg-background text-foreground">
      <SalesTopSections heroRef={heroRef} />
      <SalesOfferSections />
      <StickyCheckoutBar visible={showStickyBar} />
    </main>
  );
}
