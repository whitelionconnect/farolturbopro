import type { RefObject } from "react";
import ebook from "@/assets/ebook.webp";
import { trackInitiateCheckout } from "@/lib/meta-pixel";
import {
  CHECKOUT_URL,
  HEADLIGHT_CASES,
  HOW_IT_WORKS_STEPS,
  INSIDE_PREVIEW_ITEMS,
  PROBLEM_ITEMS,
} from "./sales-data";

export function CheckoutCta({
  label,
  className = "",
}: {
  label: string;
  className?: string;
}) {
  return (
    <a
      href={CHECKOUT_URL}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => {
        void trackInitiateCheckout();
      }}
      className={`btn-cta w-full text-center text-sm uppercase sm:text-base ${className}`}
    >
      {label}
    </a>
  );
}

export function SalesTopSections({
  heroRef,
}: {
  heroRef: RefObject<HTMLElement | null>;
}) {
  return (
    <>
      {/* 1) TOPO */}
      <section ref={heroRef} className="px-4 pb-12 pt-8 sm:pb-16 sm:pt-12">
        <div className="mx-auto max-w-xl text-center">
          <p className="eyebrow">🔥 NOVO · 22 VIDEOAULAS + 6 MATERIAIS PRONTOS</p>

          <h1 className="mt-5 text-[1.65rem] font-extrabold leading-[1.18] tracking-tight text-foreground sm:text-4xl">
            Aprenda a restaurar faróis amarelados do zero, passo a passo, mesmo sem nunca ter trabalhado com estética automotiva
          </h1>

          <p className="mt-4 text-base leading-relaxed text-muted-foreground sm:text-lg">
            Siga 22 videoaulas, um checklist de etapas e um guia do que comprar. Do diagnóstico à proteção, tudo pronto para praticar no seu ritmo, sem oficina e sem equipamento caro.
          </p>

          <div className="mt-6">
            <CheckoutCta label="QUERO COMEÇAR AGORA · R$ 19,90" />
            <p className="mt-3 text-xs font-medium text-muted-foreground sm:text-sm">
              Acesso imediato · 7 dias de garantia · Pagamento seguro
            </p>
          </div>

          <div className="mt-8 grid gap-4 sm:grid-cols-2 sm:items-stretch">
            <div className="overflow-hidden rounded-xl border border-border bg-card p-3">
              <img
                src={ebook}
                alt="Mockup do produto Farol Turbo Pro"
                width={749}
                height={853}
                loading="eager"
                fetchPriority="high"
                decoding="async"
                className="mx-auto h-auto max-h-80 w-full rounded-lg object-contain"
              />
            </div>

            <div
              aria-label="Espaço opcional para trocar por uma foto real"
              className="flex min-h-40 flex-col items-center justify-center rounded-xl border border-dashed border-border bg-card/80 p-5 text-center"
            >
              <span className="rounded-md bg-muted px-3 py-1.5 text-xs font-bold tracking-wider text-muted-foreground">
                TROCAR IMAGEM
              </span>
              <p className="mt-2.5 text-xs text-muted-foreground">
                Espaço opcional para incluir uma foto real quando tiver
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 2) POR DENTRO */}
      <section className="border-t border-border bg-secondary px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-center text-2xl font-extrabold leading-tight sm:text-3xl">
            Veja por dentro o que você recebe
          </h2>
          <p className="mt-3 text-center text-base text-muted-foreground">
            Aulas, e-book e materiais prontos, tudo no mesmo acesso.
          </p>

          <div className="mt-7 grid grid-cols-2 gap-3 sm:gap-4">
            {INSIDE_PREVIEW_ITEMS.map((item) => (
              <figure key={item.label} className="flex flex-col overflow-hidden rounded-xl border border-border bg-card">
                {item.kind === "placeholder" ? (
                  <div className="flex aspect-[3/4] items-center justify-center bg-muted p-4 text-center">
                    <span className="text-xs font-bold tracking-wider text-muted-foreground">
                      TROCAR IMAGEM
                    </span>
                  </div>
                ) : (
                  <img
                    src={item.src}
                    alt={item.alt}
                    width={item.width}
                    height={item.height}
                    loading="lazy"
                    decoding="async"
                    className="aspect-[3/4] w-full object-cover object-top"
                  />
                )}
                <figcaption className="px-3 py-2.5 text-center text-xs font-bold text-foreground sm:text-sm">
                  {item.label}
                </figcaption>
              </figure>
            ))}
          </div>

          <p className="mt-4 text-center text-xs text-muted-foreground">
            Imagens ilustrativas da área de aulas e dos materiais.
          </p>
        </div>
      </section>

      {/* 3) PROBLEMA */}
      <section className="border-t border-border px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            Quer aprender a restaurar faróis, mas não sabe por onde começar, o que comprar nem quanto cobrar?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Isso acontece porque quase tudo que existe por aí ensina só um pedaço do processo: um vídeo solto de polimento, uma dica de pasta, uma lixa sem sequência. Mas restaurar um farol é um processo completo: avaliar, lixar na ordem certa, polir e proteger. Quando falta uma etapa, o resultado decepciona. E a culpa não é sua.
          </p>

          <ul className="mt-6 space-y-3">
            {PROBLEM_ITEMS.map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4 text-sm sm:text-base">
                <span aria-hidden="true" className="shrink-0 text-base leading-6 text-destructive">❌</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4) O NOVO JEITO */}
      <section className="border-t border-border bg-secondary px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight text-primary sm:text-3xl">
            Método Farol Turbo Pro: o processo completo, na ordem certa
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            É só seguir as etapas: avaliar o farol, lixar, polir e proteger. Depois, calcular seu preço e ir atrás dos primeiros clientes. Cada etapa tem aula, checklist e material pronto.
          </p>
        </div>
      </section>

      {/* 5) FUNCIONA PARA QUALQUER FAROL */}
      <section className="border-t border-border px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            Para qualquer farol que chegar até você
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted-foreground">
            Você aprende a avaliar antes de começar: quando a restauração é indicada e quando o farol tem limitações, como trincas ou danos internos. Ser transparente com o cliente também faz parte do método.
          </p>

          <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2">
            {HEADLIGHT_CASES.map((item) => (
              <div key={item} className="rounded-xl border border-border bg-card p-4 text-base font-bold text-foreground">
                {item}
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 6) COMO FUNCIONA */}
      <section className="border-t border-border bg-secondary px-4 py-12 sm:py-16">
        <div className="mx-auto max-w-xl">
          <h2 className="text-2xl font-extrabold leading-tight sm:text-3xl">
            5 passos para sair do zero
          </h2>

          <ol className="mt-6 space-y-4 border-l-2 border-primary/40 pl-5">
            {HOW_IT_WORKS_STEPS.map((step) => (
              <li key={step.n} className="relative rounded-xl border border-border bg-card p-4">
                <span className="absolute -left-[2.15rem] top-4 grid h-7 w-7 place-items-center rounded-full bg-primary text-xs font-extrabold text-primary-foreground">
                  {step.n}
                </span>
                <p className="text-sm leading-relaxed sm:text-base">
                  <strong className="font-bold text-foreground">{step.title}:</strong>{" "}
                  <span className="text-muted-foreground">{step.text}</span>
                </p>
              </li>
            ))}
          </ol>

          <p className="mt-6 text-sm font-medium text-muted-foreground sm:text-base">
            Acesso imediato, no seu ritmo. Comece hoje pelo checklist e pelo guia do que comprar.
          </p>
        </div>
      </section>
    </>
  );
}