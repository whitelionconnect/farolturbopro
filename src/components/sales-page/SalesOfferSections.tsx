import { Link } from "@tanstack/react-router";
import { CheckoutCta } from "./SalesTopSections";
import {
  BONUS_CARDS,
  DELIVERY_STEPS,
  FAQ_ITEMS,
  FOR_WHO_NO,
  FOR_WHO_YES,
  PRICE_BREAKDOWN,
  RECEIVE_CARDS,
} from "./sales-data";

export function SalesOfferSections() {
  return (
    <>
      {/* 7) O QUE VOCÊ RECEBE */}
      <section className="border-t border-border px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            O que você recebe
          </h2>

          <div className="mt-6 space-y-4">
            {RECEIVE_CARDS.map((card) => (
              <div key={card.title} className="rounded-xl border border-border bg-card p-5">
                <p className="text-xs font-bold uppercase tracking-wide text-primary">
                  {card.eyebrow}
                </p>
                <h3 className="mt-1.5 text-lg font-extrabold text-foreground sm:text-xl">
                  {card.title}
                </h3>
                <p className="mt-2 text-sm font-bold text-muted-foreground">{card.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 8) BÔNUS */}
      <section className="border-t border-border bg-secondary px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            Bônus inclusos no seu acesso
          </h2>

          <div className="mt-6 space-y-4">
            {BONUS_CARDS.map((bonus) => (
              <div key={bonus.title} className="rounded-xl border border-border bg-card p-5">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="rounded-full border border-primary/35 bg-primary/10 px-2.5 py-0.5 text-xs font-bold text-primary">
                    {bonus.type}
                  </span>
                  <span className="text-xs font-bold text-muted-foreground">{bonus.value}</span>
                </div>
                <h3 className="mt-3 text-lg font-extrabold text-foreground">{bonus.title}</h3>
                <p className="mt-1 text-sm font-medium text-foreground/90">{bonus.subtitle}</p>
                <p className="mt-2 text-sm text-muted-foreground">{bonus.benefit}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 10) PARA QUEM É (Bloco 9 removido conforme solicitado) */}
      <section className="border-t border-border px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">Para quem é</h2>

          <div className="mt-6 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-success/30 bg-card p-5">
              <h3 className="text-base font-extrabold text-success">✅ É para você que:</h3>
              <ul className="mt-4 space-y-3 text-sm text-foreground">
                {FOR_WHO_YES.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-success">✓</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="rounded-xl border border-destructive/30 bg-card p-5">
              <h3 className="text-base font-extrabold text-destructive">❌ Não é para quem:</h3>
              <ul className="mt-4 space-y-3 text-sm text-muted-foreground">
                {FOR_WHO_NO.map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <span aria-hidden="true" className="text-destructive">✕</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 11) PREÇO */}
      <section id="oferta" className="border-t border-border bg-secondary px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl rounded-2xl border border-primary/40 bg-card p-6 sm:p-8">
          <h2 className="text-center text-2xl font-extrabold leading-tight sm:text-3xl">
            Tudo isso por menos que um lanche
          </h2>

          <dl className="mt-6 divide-y divide-border text-sm sm:text-base">
            {PRICE_BREAKDOWN.map((row) => (
              <div key={row.label} className="flex items-center justify-between py-2.5">
                <dt className="text-foreground">{row.label}</dt>
                <dd className="font-bold text-muted-foreground">{row.value}</dd>
              </div>
            ))}
          </dl>

          <div className="mt-6 border-t border-border pt-6 text-center">
            <p className="text-sm text-muted-foreground">
              Valor total:{" "}
              <span className="font-bold text-destructive line-through">R$ 197</span>
            </p>
            <p className="mt-2 text-5xl font-extrabold tracking-tight text-primary sm:text-6xl">
              R$ 19,90
            </p>
            <p className="mt-1 text-sm font-medium text-muted-foreground">ou 4x de R$ 5,63</p>

            <div className="mt-6">
              <CheckoutCta label="QUERO GARANTIR MEU ACESSO" />
            </div>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-4 gap-y-1.5 text-xs font-medium text-muted-foreground sm:text-sm">
              <span>🛡️ 7 dias de garantia</span>
              <span>🔒 Pagamento seguro</span>
              <span>⚡ Acesso imediato</span>
            </div>
          </div>
        </div>
      </section>

      {/* 12) COMO RECEBE + DUAS ESCOLHAS */}
      <section className="border-t border-border px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            Como você recebe o acesso
          </h2>

          <ol className="mt-6 grid gap-3 sm:grid-cols-3">
            {DELIVERY_STEPS.map((step) => (
              <li key={step} className="rounded-xl border border-border bg-card p-4 text-sm font-bold text-foreground">
                {step}
              </li>
            ))}
          </ol>

          <div className="mt-8 grid gap-4 sm:grid-cols-2">
            <div className="rounded-xl border border-destructive/30 bg-card p-5">
              <p className="text-sm font-extrabold text-destructive">❌ Escolha 1</p>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Seguir com vídeos soltos, comprando material sem saber, adiando começar.
              </p>
            </div>
            <div className="rounded-xl border border-success/30 bg-card p-5">
              <p className="text-sm font-extrabold text-success">✅ Escolha 2</p>
              <p className="mt-2 text-sm leading-relaxed text-foreground">
                Seguir um processo completo, com aulas, checklist e guia, e começar a praticar hoje.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 13) AUTORIDADE (apenas uma linha de texto, sem foto) */}
      <section className="border-t border-border bg-secondary px-4 py-8">
        <p className="mx-auto max-w-xl text-center text-sm font-medium text-muted-foreground sm:text-base">
          Farol Turbo Pro: conteúdo prático, organizado em etapas, para quem está começando.
        </p>
      </section>

      {/* 14) FAQ + CTA FINAL + RODAPÉ */}
      <section className="border-t border-border px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            Perguntas frequentes
          </h2>

          <div className="mt-6 space-y-3">
            {FAQ_ITEMS.map((item) => (
              <details
                key={item.q}
                className="group rounded-xl border border-border bg-card px-4 py-3.5"
              >
                <summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-foreground sm:text-base [&::-webkit-details-marker]:hidden">
                  <span>{item.q}</span>
                  <span aria-hidden="true" className="shrink-0 text-primary transition-transform group-open:rotate-45">
                    +
                  </span>
                </summary>
                <p className="mt-3 text-sm leading-relaxed text-muted-foreground">{item.a}</p>
              </details>
            ))}
          </div>

          <div className="mt-8">
            <CheckoutCta label="QUERO COMEÇAR AGORA · R$ 19,90" />
          </div>
        </div>
      </section>

      <footer className="border-t border-border bg-secondary px-4 pb-24 pt-8 text-center text-xs text-muted-foreground">
        <div className="mx-auto max-w-xl space-y-3">
          <p>
            Conteúdo educativo. Resultados dependem da prática, de cada farol e da demanda local. Não há garantia de ganhos. © 2026 Farol Turbo Pro.
          </p>
          <div className="flex items-center justify-center gap-4">
            <Link to="/privacidade" className="underline hover:text-foreground">
              Privacidade e cookies
            </Link>
            <button
              type="button"
              onClick={() => window.dispatchEvent(new Event("open-cookie-settings"))}
              className="underline hover:text-foreground"
            >
              Configurações de cookies
            </button>
          </div>
        </div>
      </footer>
    </>
  );
}

export function StickyCheckoutBar({ visible }: { visible: boolean }) {
  if (!visible) return null;
  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-border bg-background/95 px-4 py-3 backdrop-blur-sm">
      <div className="mx-auto max-w-xl">
        <CheckoutCta label="QUERO COMEÇAR AGORA · R$ 19,90" />
      </div>
    </div>
  );
}