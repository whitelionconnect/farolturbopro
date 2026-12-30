
import { createFileRoute, Link } from "@tanstack/react-router";
import { useState } from "react";
import { Button } from "@/components/ui/button";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { ProductPreview } from "@/components/product-preview/ProductPreview";
import {
  ArrowRight,
  BadgeDollarSign,
  BookOpen,
  Check,
  CreditCard,
  Download,
  FolderDown,
  Gift,
  Lock,
  Mail,
  Megaphone,
  Package,
  PenTool,
  Rocket,
  Search,
  ShieldCheck,
  Sparkles,
  TriangleAlert,
  Wrench,
  Zap,
} from "lucide-react";

import hero from "@/assets/hero.jpg";
import pro from "@/assets/pro.jpg";
import polish from "@/assets/polish.jpg";
import pricing from "@/assets/pricing.jpg";
import ebook from "@/assets/ebook.png";
import glow from "@/assets/glow.jpg";
import restored from "@/assets/restored.jpg";
import bonusChecklist from "@/assets/bonus-checklist.jpg";
import bonusPlanilha from "@/assets/bonus-planilha.jpg";
import bonusWhatsapp from "@/assets/bonus-whatsapp.jpg";

const CHECKOUT_URL = "https://pay.cakto.com.br/3br6uum_1309312";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Farol Turbo Pro — Treinamento completo de restauração de faróis" },
      {
        name: "description",
        content:
          "Guia prático de restauração de faróis: diagnóstico, lixamento, polimento, proteção UV, precificação e primeiros clientes.",
      },
      {
        property: "og:title",
        content: "Farol Turbo Pro — Restauração de faróis do zero",
      },
      {
        property: "og:description",
        content:
          "Aprenda restauração de faróis com 22 videoaulas, ebook e cinco bônus práticos por R$ 19,90.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:image", content: hero },
      { name: "twitter:image", content: hero },
    ],
  }),
  component: Index,
});

function Cta({
  children = "QUERO APRENDER AGORA!",
  href = CHECKOUT_URL,
  className = "",
}: {
  children?: React.ReactNode;
  href?: string;
  className?: string;
}) {
  const external = href.startsWith("http");

  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className={`btn-cta px-7 py-4 text-base ${className}`} style={className.includes("first-fold-compact") ? { padding: "0.65rem 1.1rem", fontSize: "0.875rem" } : undefined}
    >
      {children} <ArrowRight className={className.includes("first-fold-compact") ? "h-4 w-4" : "h-5 w-5"} />
    </a>
  );
}

function SectionTitle({
  eyebrow,
  title,
  children,
}: {
  eyebrow?: string;
  title: string;
  children?: React.ReactNode;
}) {
  return (
    <div className="mx-auto max-w-3xl text-center">
      {eyebrow && <span className="eyebrow">{eyebrow}</span>}
      <h2 className="mt-4 text-2xl font-extrabold uppercase leading-tight sm:text-4xl">
        {title}
      </h2>
      {children && (
        <div className="mt-5 space-y-4 text-muted-foreground sm:text-lg">
          {children}
        </div>
      )}
    </div>
  );
}

function Index() {
  const [weeklyServices, setWeeklyServices] = useState(2);
  const [servicePrice, setServicePrice] = useState(150);
  const [serviceCost, setServiceCost] = useState(50);

  const monthlyRevenue = weeklyServices * 4 * servicePrice;
  const monthlyCosts = weeklyServices * 4 * serviceCost;
  const monthlyResult = monthlyRevenue - monthlyCosts;

  const formatCurrency = (value: number) =>
    new Intl.NumberFormat("pt-BR", {
      style: "currency",
      currency: "BRL",
      maximumFractionDigits: 0,
    }).format(value);

  const steps = [
    {
      n: "01",
      t: "Recuperar",
      d: "Aprenda a avaliar a lente, identificar os tipos de desgaste e executar as etapas de lixamento e polimento.",
      img: pro,
    },
    {
      n: "02",
      t: "Proteger",
      d: "Entenda a importância da proteção final, dos produtos adequados e do respeito às instruções e ao tempo de cura do fabricante.",
      img: restored,
    },
    {
      n: "03",
      t: "Monetizar",
      d: "Aprenda a calcular os custos, definir preços e apresentar seu trabalho para potenciais clientes.",
      img: pricing,
    },
  ];

  const bonuses = [
    {
      n: "01",
      t: "Checklist de Restauração em 12 Etapas",
      highlight: "Mais organização. Menos etapas esquecidas.",
      d: "Um material de consulta rápida para acompanhar as etapas de cada restauração, desde a avaliação inicial da lente até a conferência do acabamento final.",
      items: [
        "Sequência de trabalho organizada.",
        "Conferência dos materiais necessários.",
        "Acompanhamento das etapas de lixamento e polimento.",
        "Verificação da proteção final e do acabamento.",
      ],
      closing:
        "Tenha um roteiro visual para consultar durante a execução dos serviços.",
      img: bonusChecklist,
    },
    {
      n: "02",
      t: "Planilha de Custo por Serviço",
      highlight: "Saiba quanto custa cada restauração.",
      d: "Uma planilha editável para registrar seus gastos e entender melhor os custos envolvidos em cada serviço.",
      items: [
        "Registro dos materiais utilizados.",
        "Cálculo do custo dos produtos.",
        "Controle de custos adicionais.",
        "Registro do tempo de trabalho.",
        "Comparação entre custo e preço cobrado.",
        "Estimativa do resultado por serviço.",
      ],
      closing:
        "Tenha mais clareza para definir seus preços e acompanhar seus custos.",
      img: bonusPlanilha,
    },
    {
      n: "03",
      t: "Mensagens Prontas para WhatsApp",
      highlight: "Saiba o que responder ao seu cliente.",
      d: "Uma coleção de modelos editáveis de mensagens para ajudar você a apresentar seu serviço, conversar com interessados e enviar orçamentos.",
      items: [
        "Primeira resposta ao interessado.",
        "Solicitação de fotos do veículo.",
        "Apresentação do serviço.",
        "Envio de orçamento.",
        "Respostas a objeções de preço.",
        "Acompanhamento de interessados.",
        "Confirmação de agendamento.",
      ],
      closing:
        "Tenha modelos de comunicação para atender com mais clareza e profissionalismo.",
      img: bonusWhatsapp,
    },
  ];

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* HEADER */}
      <header className="sticky top-0 z-50 border-b border-success/30 bg-success text-primary-foreground shadow-soft">
        <div className="mx-auto flex min-h-16 max-w-6xl items-center justify-center px-4 py-3 text-center">
          <p className="font-display text-sm font-extrabold uppercase leading-snug tracking-wide sm:text-base">
            TREINAMENTO COMPLETO COM 22 VIDEO AULAS + 6 MATERIAIS EXCLUSIVOS PARA APLICAR
          </p>
        </div>
      </header>

      {/* HERO */}
      <section className="relative overflow-hidden">
        <div className="mx-auto max-w-5xl px-4 py-6 sm:py-14 lg:py-20">
          <div className="animate-rise">
            <h1 className="mt-0 text-center text-2xl font-extrabold uppercase leading-[1.1] sm:mt-5 sm:text-left sm:text-5xl">
              Domine a restauração de faróis e transforme essa habilidade em
              uma{" "}
              <span className="text-primary">oportunidade de renda!</span>
            </h1>

            <p className="mt-5 text-center text-muted-foreground sm:text-lg">
              Aprenda a avaliar a lente e siga a sequência de lixamento,
              polimento e proteção UV. Depois, calcule o custo de cada serviço
              e saiba como apresentar seu trabalho a potenciais clientes,
              mesmo começando do zero.
            </p>

            <div className="relative left-1/2 mt-5 w-screen max-w-none -translate-x-1/2 animate-rise [animation-delay:150ms] sm:static sm:mt-7 sm:w-full sm:translate-x-0">
              <div className="overflow-hidden border-y border-border shadow-soft sm:rounded-2xl sm:border">
                <img
                  src="/hero-antes-depois.png"
                  alt="Comparação de farol amarelado e farol restaurado"
                  className="block h-auto w-full object-contain"
                />
              </div>

            </div>

            <ul className="mt-6 space-y-3 text-sm">
              {[
                "Aprenda as etapas de restauração.",
                "Conheça os materiais necessários.",
                "Descubra como precificar e divulgar o serviço.",
              ].map((b) => (
                <li key={b} className="flex items-center gap-3">
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                    <Check className="h-4 w-4" />
                  </span>
                  {b}
                </li>
              ))}
            </ul>

            <div className="mt-4 flex flex-col items-start gap-3">
              <Cta href="#product-preview" className="first-fold-compact w-full sm:w-auto" />
              <div className="flex w-full flex-wrap items-center justify-center gap-x-5 gap-y-2 text-center text-sm font-medium text-muted-foreground">
                <span className="inline-flex items-center gap-2">🛡️ 7 dias de garantia</span>
                <span className="inline-flex items-center gap-2">⚡ Acesso imediato</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CARROSSEL DE PRODUTOS */}
      <ProductPreview />

      {/* VOCÊ SE IDENTIFICA? */}
      <section className="border-y border-border bg-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            eyebrow="Você se identifica?"
            title="Quer aprender a restaurar faróis, mas não sabe por onde começar?"
          >
            <p>
              Isso acontece porque aprender por vídeos soltos deixa o processo
              sem sequência. Fica difícil saber qual material usar, quanto gastar
              e como se preparar para atender o primeiro cliente.
            </p>
          </SectionTitle>

          <ul className="mx-auto mt-10 max-w-3xl space-y-4">
            {[
              "Conteúdo espalhado em várias fontes",
              "Nenhuma sequência clara de aprendizado",
              "Dúvidas sobre materiais, ferramentas e etapas",
              "Pouco apoio para calcular custos e divulgar o serviço",
            ].map((item) => (
              <li key={item} className="flex items-start gap-3 rounded-xl border border-border bg-card p-4">
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-destructive/10 text-destructive font-bold">
                  ×
                </span>
                <span className="font-medium">{item}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* OPORTUNIDADE */}
      <section className="bg-secondary/50 py-16 sm:py-24">
        <div className="mx-auto grid max-w-6xl items-center gap-10 px-4 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <div className="order-1 lg:order-2">
            <span className="eyebrow">O treinamento</span>

            <h2 className="mt-3 text-2xl font-extrabold leading-tight sm:text-4xl">
              Cada etapa importa. Aprenda o processo completo.
            </h2>

            <p className="mt-4 max-w-xl text-muted-foreground">
              Conheça as etapas da restauração de faróis, da avaliação inicial
              aos cuidados finais.
            </p>

            <div className="mt-7 grid gap-3 sm:grid-cols-2">
              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <img src="/images/diagnostico-certo.png" alt="Avaliação das condições do farol automotivo" className="h-40 w-full object-cover" />
                <div className="p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-extrabold text-primary">01</div>
                <h3 className="font-bold">Diagnóstico certo</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Aprenda a avaliar as condições do farol e identificar o procedimento adequado para cada situação.
                </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <img src="/images/tecnica-lixamento.png" alt="Técnica de lixamento da lente do farol" className="h-40 w-full object-cover" />
                <div className="p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-extrabold text-primary">02</div>
                <h3 className="font-bold">Técnica de lixamento</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Conheça o processo de lixamento e sua importância na preparação da superfície para a restauração.
                </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <img src="/images/polimero.png" alt="Aplicação de polímero na restauração do farol" className="h-40 w-full object-cover" />
                <div className="p-5">
                <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-extrabold text-primary">03</div>
                <h3 className="font-bold">Vaporização com polímero</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  Aprenda sobre a aplicação do polímero e como ela participa da recuperação da transparência.
                </p>
                </div>
              </div>

              <div className="overflow-hidden rounded-xl border border-border bg-card shadow-sm">
                <img src={polish} alt="Polimento de farol" className="h-40 w-full object-cover" />
                <div className="p-5">
                  <div className="mb-3 flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-lg font-extrabold text-primary">04</div>
                  <h3 className="font-bold">Acabamento profissional</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                    Conheça os cuidados finais para buscar um resultado visual bem executado.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CALCULADORA DE FATURAMENTO */}
      <section className="border-y border-border bg-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            eyebrow="Faça sua simulação"
            title="Descubra o potencial financeiro de oferecer restauração de faróis."
          >
            <p>
              Ajuste os valores e veja uma simulação de faturamento e custos
              com a prestação desse serviço.
            </p>
          </SectionTitle>

          <div className="mx-auto mt-12 grid max-w-5xl gap-8 lg:grid-cols-[1fr_0.9fr]">
            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <div className="space-y-8">
                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="weekly-services" className="font-semibold">
                      Faróis restaurados por semana
                    </label>
                    <span className="font-display text-xl font-bold text-primary">
                      <output id="weekly-services-value">{weeklyServices}</output>
                    </span>
                  </div>
                  <input
                    id="weekly-services"
                    type="range"
                    min="1"
                    max="30"
                    step="1"
                    value={weeklyServices}
                    onChange={(event) => setWeeklyServices(Number(event.target.value))}
                    className="mt-4 w-full accent-primary"
                  />
                  <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                    <span>1 farol</span>
                    <span>30 faróis</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="service-price" className="font-semibold">
                      Preço cobrado por farol
                    </label>
                    <span className="font-display text-xl font-bold text-primary">
                      <output id="service-price-value">{formatCurrency(servicePrice)}</output>
                    </span>
                  </div>
                  <input
                    id="service-price"
                    type="range"
                    min="100"
                    max="500"
                    step="10"
                    value={servicePrice}
                    onChange={(event) => setServicePrice(Number(event.target.value))}
                    className="mt-4 w-full accent-primary"
                  />
                  <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                    <span>R$ 100</span>
                    <span>R$ 500</span>
                  </div>
                </div>

                <div>
                  <div className="flex items-center justify-between gap-4">
                    <label htmlFor="service-cost" className="font-semibold">
                      Custo estimado por farol
                    </label>
                    <span className="font-display text-xl font-bold text-primary">
                      <output id="service-cost-value">{formatCurrency(serviceCost)}</output>
                    </span>
                  </div>
                  <input
                    id="service-cost"
                    type="range"
                    min="0"
                    max="200"
                    step="5"
                    value={serviceCost}
                    onChange={(event) => setServiceCost(Number(event.target.value))}
                    className="mt-4 w-full accent-primary"
                  />
                  <div className="mt-1 flex justify-between text-xs text-muted-foreground">
                    <span>R$ 0</span>
                    <span>R$ 200</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-border bg-card p-6 sm:p-8">
              <span className="eyebrow">Sua simulação mensal</span>
              <div className="mt-6 space-y-5">
                <div>
                  <p className="text-sm text-muted-foreground">
                    Faturamento bruto estimado
                  </p>
                  <p id="monthly-revenue" className="mt-1 font-display text-3xl font-extrabold text-primary">
                    {formatCurrency(monthlyRevenue)}
                  </p>
                </div>
                <div className="border-t border-border pt-5">
                  <p className="text-sm text-muted-foreground">
                    Custos estimados
                  </p>
                  <p id="monthly-costs" className="mt-1 font-display text-2xl font-bold">
                    {formatCurrency(monthlyCosts)}
                  </p>
                </div>
                <div className="border-t border-border pt-5">
                  <p className="text-sm text-muted-foreground">
                    Resultado após custos estimados
                  </p>
                  <p id="monthly-result" className="mt-1 font-display text-3xl font-extrabold text-primary">
                    {formatCurrency(monthlyResult)}
                  </p>
                </div>
              </div>
              <p className="mt-6 text-xs leading-relaxed text-muted-foreground">
                Simulação ilustrativa considerando quatro semanas por mês.
                Os valores não representam garantia de faturamento ou lucro.
                Começando do zero, o mais comum é fechar os primeiros serviços
                aos poucos, conforme você pratica e divulga. Os resultados reais
                dependem da demanda, dos preços praticados, dos materiais,
                impostos e demais despesas.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* CONTEÚDO DO TREINAMENTO */}
      <section className="py-12 sm:py-16">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            eyebrow="O conteúdo do treinamento por dentro"
            title="Tudo organizado para você aprender e aplicar."
          />

          <div className="mt-8 grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                icon: BookOpen,
                label: "Aulas",
                title: "22 videoaulas",
                description: "O passo a passo da restauração, do diagnóstico à proteção final.",
                image: "/images/Aulas — 22 videoaulas.jpeg",
              },
              {
                icon: FolderDown,
                label: "Consulta",
                title: "Ebook Farol Turbo Pro",
                description: "Para revisar o processo e consultar quando precisar.",
                image: "/images/Consulta — Ebook Farol Turbo Pro.jpeg",
              },
              {
                icon: Check,
                label: "Na bancada",
                title: "Checklist de 12 etapas",
                description: "Para não esquecer nada durante o serviço.",
                image: "/images/Na bancada — Checklist de 12 etapas.jpeg",
              },
              {
                icon: BadgeDollarSign,
                label: "Dinheiro",
                title: "Planilha de custo por serviço",
                description: "Calcule o que cada restauração custa antes de cobrar.",
                image: "/images/Dinheiro — Planilha de custo por serviço.jpeg",
              },
              {
                icon: Search,
                label: "Clientes",
                title: "Planilha de prospecção",
                description: "Organize contatos e acompanhe cada oportunidade.",
                image: "/images/Clientes — Planilha de prospecção.jpeg",
              },
              {
                icon: ShieldCheck,
                label: "Acesso",
                title: "Vitalício",
                description: "Estude no seu ritmo, pelo celular ou computador.",
                image: "/images/Acesso — Vitalício.jpeg",
              },
            ].map(({ icon: I, label, title, description, image }) => (
              <div
                key={title}
                className="overflow-hidden rounded-xl border border-border bg-card transition-colors hover:border-primary/40"
              >
                <div className="flex aspect-[4/3] items-center justify-center bg-background p-3">
                  <img
                    src={image}
                    alt={`${label} — ${title}`}
                    className="h-full w-full object-contain"
                    loading="lazy"
                  />
                </div>
                <div className="p-4 sm:p-5">
                <div className="flex items-center gap-3">
                  <span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-primary/10 text-primary">
                    <I className="h-4 w-4" />
                  </span>
                  <span className="text-xs font-bold uppercase tracking-wider text-primary">
                    {label}
                  </span>
                </div>
                <h3 className="mt-3 font-bold">{title}</h3>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* PARA COMEÇAR A DIVULGAR */}
      <section className="border-t border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-5xl px-4">
          <div className="mx-auto max-w-2xl text-center">
            <h2 className="font-display text-3xl font-extrabold sm:text-4xl">
              Para começar a divulgar
            </h2>
          </div>
          <div className="mt-10 grid gap-6 sm:grid-cols-2 sm:gap-8">
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <img
                src="https://raw.githubusercontent.com/deazevedowork-cmyk/farol-turbo-pro/main/public/imagens/Mockup%20-%20Bo%CC%82nus%20WhatsApp%20que%20Vende.png"
                alt="Mockup do bônus WhatsApp que Vende"
                className="h-56 w-full rounded-xl object-contain sm:h-64"
              />
              <h3 className="mt-5 text-xl font-bold">WhatsApp que Vende</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                33 mensagens prontas para abordar clientes, responder dúvidas e fechar serviços pelo WhatsApp.
              </p>
              <p className="mt-3 text-sm font-extrabold uppercase tracking-wide text-success">
                GRÁTIS HOJE
              </p>
            </div>
            <div className="overflow-hidden rounded-2xl border border-border bg-card p-5 shadow-sm sm:p-6">
              <img
                src="https://raw.githubusercontent.com/deazevedowork-cmyk/farol-turbo-pro/main/public/imagens/Mockup%20-%20Kit%20Primeiros%2010%20Clientes.png"
                alt="Mockup do Kit Primeiros 10 Clientes"
                className="h-56 w-full rounded-xl object-contain sm:h-64"
              />
              <h3 className="mt-5 text-xl font-bold">Kit Primeiros 10 Clientes</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Um roteiro de ações para buscar os primeiros atendimentos.
              </p>
              <p className="mt-3 text-sm font-extrabold uppercase tracking-wide text-success">
                GRÁTIS HOJE
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* OFERTA ÚNICA */}
      <section
        id="oferta"
        className="scroll-mt-16 border-y border-border bg-secondary py-16 sm:py-24"
      >
        <div className="mx-auto max-w-4xl px-4">
          <div className="mx-auto mt-12 max-w-3xl rounded-2xl border border-primary/50 bg-card p-7 shadow-glow sm:p-9">
            <div className="text-center">
              <h3 className="mt-3 text-2xl font-extrabold uppercase sm:text-3xl">
                Treinamento completo + materiais
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                Um único serviço de restauração costuma custar mais do que o valor deste treinamento — ou seja, <strong className="text-success">o primeiro cliente já pode pagar seu investimento</strong>, dependendo do preço que você praticar na sua região.
              </p>
            </div>
            <img
              src="/images/Mockup 3D Farol Turbo Pro.png"
              alt="Farol Turbo Pro — Restauração que Lucra"
              className="mt-7 h-auto w-full rounded-xl object-contain"
            />
            <div className="mt-7 text-center">
              <p className="text-sm text-muted-foreground">
                Valor total: <s className="text-red-500">R$ 197</s>
              </p>
              <p className="mt-1 font-display text-5xl font-extrabold text-primary">
                R$ 19,90
              </p>
              <p className="mt-2 text-sm text-muted-foreground">
                ou 4x de R$ 5,63
              </p>
              <p className="mx-auto mt-2 max-w-md text-xs leading-relaxed text-muted-foreground">
                Pagamento único. A plataforma de pagamento pode adicionar uma
                pequena taxa de serviço, exibida no resumo do checkout antes de
                você confirmar.
              </p>
            </div>

            <div className="mt-8">
              <p className="text-center font-bold">Você recebe:</p>
              <ul className="mt-4 flex flex-col gap-3">
                {[
                  "Treinamento completo com 22 videoaulas",
                  "Ebook completo Farol Turbo Pro",
                  "BÔNUS 1 — Checklist de Restauração em 12 Etapas",
                  "BÔNUS 2 — Planilha de Custo por Serviço",
                  "BÔNUS 3 — WhatsApp que Vende: 33 mensagens prontas",
                  "BÔNUS 4 — Kit Primeiros 10 Clientes",
                  "BÔNUS 5 — Planilha de Prospecção de Clientes",
                  "BÔNUS 6 — Comunidade + Grupo Exclusivo no WhatsApp: dúvidas e network com outros alunos",
                  "BÔNUS DE CONTINUIDADE — Kit Crescimento (liberado no 8º dia)",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3 text-base sm:text-lg">
                    <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                      <Check className="h-3.5 w-3.5" />
                    </span>
                    <span>
                      {item.startsWith("BÔNUS ") ? (
                        <>
                          <strong className="text-yellow-500">{item.split(" — ")[0]}</strong>
                          {" — " + item.split(" — ").slice(1).join(" — ")}
                        </>
                      ) : item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>



            <Cta href={CHECKOUT_URL} className="mt-6 w-full">
              QUERO MEU ACESSO
            </Cta>

            <div className="mt-4 flex flex-wrap items-center justify-center gap-x-5 gap-y-2 text-xs font-semibold text-muted-foreground">
              <span className="inline-flex items-center gap-1.5">
                <ShieldCheck className="h-4 w-4 text-primary" />
                7 dias de garantia
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Lock className="h-4 w-4 text-primary" />
                Pagamento seguro
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Zap className="h-4 w-4 text-primary" />
                Acesso imediato
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ENTREGA DIGITAL */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-6xl px-4">
          <SectionTitle
            eyebrow="Acesso fácil e sem espera"
            title="📦 ENTREGA DIGITAL SIMPLES E RÁPIDA"
          >
            <p>Você não precisa esperar nenhum produto chegar à sua casa!</p>
          </SectionTitle>

          <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {[
              {
                icon: CreditCard,
                n: "01",
                title: "Faça sua compra",
                description: "Conclua o pagamento com segurança.",
              },
              {
                icon: Mail,
                n: "02",
                title: "Receba seu acesso",
                description:
                  "Logo após a confirmação do pagamento, você recebe por e-mail as instruções de acesso. Confira também a caixa de spam/promoções.",
              },
              {
                icon: Download,
                n: "03",
                title: "Assista e baixe",
                description:
                  "As 22 videoaulas ficam na área de membros (Cakto Members), para assistir pelo celular ou computador. Os arquivos (ebook, checklist e planilhas) ficam disponíveis para baixar no Google Drive.",
              },
              {
                icon: Rocket,
                n: "04",
                title: "Comece a aplicar",
                description:
                  "Siga o checklist de 12 etapas e use os bônus para buscar seus primeiros clientes.",
              },
            ].map(({ icon: I, n, title, description }) => (
              <div
                key={n}
                className="rounded-2xl border border-border bg-card p-6 shadow-soft"
              >
                <div className="flex items-center justify-between">
                  <span className="grid h-12 w-12 place-items-center rounded-xl bg-primary/10 text-primary">
                    <I className="h-6 w-6" />
                  </span>

                  <span className="font-display text-sm font-extrabold tracking-widest text-primary">
                    ETAPA {n}
                  </span>
                </div>

                <h3 className="mt-5 text-lg font-extrabold uppercase">
                  {title}
                </h3>

                <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                  {description}
                </p>
              </div>
            ))}
          </div>

          <div className="mx-auto mt-8 flex max-w-4xl items-start gap-4 rounded-2xl border border-primary/40 bg-secondary/70 p-6 sm:p-7">
            <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-primary/10 text-primary">
              <FolderDown className="h-6 w-6" />
            </span>

            <div>
              <h3 className="font-extrabold uppercase">
                Importante: produto 100% digital
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                A entrega é digital: videoaulas na área de membros e materiais
                em arquivo no Google Drive. Não há envio de produtos físicos e
                não acompanham ferramentas ou materiais de restauração — o
                treinamento ensina quais itens você precisa e como organizar
                seu investimento inicial.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* BÔNUS DE CONTINUIDADE — DIA 8 */}
      <section className="border-b border-border bg-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4">
          <SectionTitle
            eyebrow="Bônus de continuidade"
            title="NO 8º DIA, UM BÔNUS EXTRA É LIBERADO PARA VOCÊ"
          >
            <p>
              Quem continua com o treinamento recebe, automaticamente no 8º
              dia após a compra, o <strong>Kit Crescimento</strong> — sem
              pagar nada a mais.
            </p>
          </SectionTitle>
          <div className="mt-10 rounded-2xl border border-primary/40 bg-card p-6 shadow-soft sm:p-8">
            <h3 className="text-lg font-extrabold uppercase">
              Kit Crescimento
            </h3>
            <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
              Para quem já fez o primeiro serviço e quer ir além: como se
              posicionar no mercado, vender mais com parcerias locais e
              divulgar com material pronto.
            </p>
            <ul className="mt-5 flex flex-col gap-3">
              {[
                "Como se posicionar como especialista e cobrar melhor",
                "Roteiro para fechar parcerias com oficinas e lava-rápidos",
                "Materiais de divulgação prontos: status, legendas e panfleto",
                "Mensagens de indicação, follow-up e reativação de clientes",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
            <p className="mt-5 text-sm leading-relaxed text-muted-foreground">
              O bônus é liberado na sua área de membros no 8º dia após a
              compra. Todo o treinamento principal — as 22 videoaulas, o
              ebook e os bônus — você recebe imediatamente, sem espera.
            </p>
          </div>
        </div>
      </section>


      {/* COMUNIDADE WHATSAPP */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4">
          <SectionTitle
            eyebrow="Bônus exclusivo para alunos"
            title="VOCÊ NÃO VAI ESTUDAR SOZINHO"
          >
            <p>
              Ao entrar no Farol Turbo Pro, você também ganha acesso à{" "}
              <strong>comunidade e ao grupo exclusivo de alunos no WhatsApp</strong>{" "}
              — só para quem comprou o treinamento.
            </p>
          </SectionTitle>
          <div className="mt-10 rounded-2xl border border-primary/40 bg-card p-6 shadow-soft sm:p-8">
            <h3 className="text-lg font-extrabold uppercase">
              Comunidade + Grupo Exclusivo Farol Turbo Pro
            </h3>
            <ul className="mt-5 flex flex-col gap-3">
              {[
                "Grupo aberto para tirar dúvidas durante a prática e os primeiros serviços",
                "Network com outros alunos: troque experiências, preços da sua região e resultados",
                "Comunidade para avisos importantes, novidades e atualizações do treinamento",
                "Acesso liberado logo após a compra — o link de entrada fica na sua área de membros",
              ].map((item) => (
                <li key={item} className="flex items-start gap-3 text-base">
                  <span className="mt-0.5 grid h-5 w-5 shrink-0 place-items-center rounded-full bg-success/15 text-success">
                    <Check className="h-3.5 w-3.5" />
                  </span>
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* ANTES DE COMPRAR, SAIBA */}
      <section className="border-b border-border bg-background py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4">
          <SectionTitle
            eyebrow="Transparência total"
            title="ANTES DE COMPRAR, SAIBA"
          />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {[
              "É um treinamento digital: você recebe aulas e materiais, não um kit físico.",
              "Para praticar e atender, você vai precisar de materiais e ferramentas próprios — o treinamento lista o que é necessário e como começar com o kit mínimo.",
              "O resultado depende de prática e divulgação: o material entrega o passo a passo e os roteiros, mas quem fecha os clientes é você.",
              "Você tem acesso à comunidade e ao grupo exclusivo de alunos no WhatsApp para dúvidas e network, mas não inclui acompanhamento individual nem consultoria particular.",
            ].map((text) => (
              <div
                key={text}
                className="flex items-start gap-3 rounded-2xl border border-border bg-card p-5 shadow-soft"
              >
                <span className="mt-0.5 grid h-6 w-6 shrink-0 place-items-center rounded-full bg-primary/10 text-primary">
                  <Check className="h-4 w-4" />
                </span>
                <p className="text-sm leading-relaxed text-muted-foreground">{text}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FAQ */}
      <section className="border-b border-border bg-secondary py-16 sm:py-24">
        <div className="mx-auto max-w-4xl px-4">
          <SectionTitle
            eyebrow="Tire suas dúvidas"
            title="PERGUNTAS FREQUENTES"
          >
            <p>Confira as principais informações antes de adquirir o seu material.</p>
          </SectionTitle>

          <div className="mt-10 rounded-2xl border border-border bg-card px-5 sm:px-7">
            <Accordion type="single" collapsible className="w-full">
              <AccordionItem value="faq-1">
                <AccordionTrigger className="text-primary hover:text-primary">O que exatamente eu recebo ao comprar?</AccordionTrigger>
                <AccordionContent>
                  Você recebe o treinamento completo com 22 videoaulas, o ebook Farol Turbo Pro e cinco bônus: Checklist de Restauração em 12 Etapas, Planilha de Custo por Serviço, WhatsApp que Vende (33 mensagens), Kit Primeiros 10 Clientes, Planilha de Prospecção de Clientes e acesso à comunidade + grupo exclusivo de alunos no WhatsApp, para dúvidas e network (o link de entrada fica na área de membros). No 8º dia após a compra, um bônus extra de continuidade (Kit Crescimento) é liberado automaticamente na área de membros, sem custo adicional. No checkout podem ser oferecidos itens adicionais opcionais (como o Kit de Divulgação), que não são necessários para usar o treinamento.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2">
                <AccordionTrigger className="text-primary hover:text-primary">Como recebo o acesso depois da compra?</AccordionTrigger>
                <AccordionContent>
                  Após a confirmação do pagamento, você recebe por e-mail as instruções de acesso. As 22 videoaulas ficam na área de membros (Cakto Members) e os arquivos (ebook, checklist e planilhas) ficam no Google Drive para baixar. Se não encontrar o e-mail, confira spam/promoções. Produto 100% digital, sem envio físico.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-3">
                <AccordionTrigger className="text-primary hover:text-primary">O acesso é vitalício mesmo?</AccordionTrigger>
                <AccordionContent>
                  Sim. Você paga uma única vez e pode assistir às aulas e baixar os materiais quando quiser, pelo celular ou computador, no seu ritmo.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-4">
                <AccordionTrigger className="text-primary hover:text-primary">Preciso comprar ferramentas e materiais? Quanto vou investir para começar?</AccordionTrigger>
                <AccordionContent>
                  Sim, para praticar e atender clientes você precisa dos materiais de restauração — eles não acompanham o treinamento. Nas aulas você conhece cada item do processo e aprende a montar o kit mínimo para começar, sem comprar tudo de uma vez. O investimento inicial varia conforme as marcas e a sua região: em geral, dá para começar com um kit básico de entrada em torno de R$ 100 e evoluir o kit com o dinheiro dos primeiros serviços.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-5">
                <AccordionTrigger className="text-primary hover:text-primary">Serve para quem está começando do zero?</AccordionTrigger>
                <AccordionContent>
                  Sim. O conteúdo foi organizado do diagnóstico ao acabamento, com checklist e materiais de consulta para você acompanhar cada etapa. Como qualquer habilidade manual, o resultado melhora com prática — recomendamos treinar primeiro em um farol próprio ou de sucata antes de atender clientes.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-6">
                <AccordionTrigger className="text-primary hover:text-primary">Serve para qualquer carro? E se eu só quiser restaurar o farol do meu carro?</AccordionTrigger>
                <AccordionContent>
                  As técnicas são de restauração de faróis automotivos e o resultado depende do tipo de lente, dos materiais e do estado de cada farol. Você pode usar o treinamento só para o seu carro, mas ele foi pensado principalmente para quem quer prestar o serviço e gerar renda com isso — por isso inclui planilhas de custo, mensagens de venda e roteiro de prospecção.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-7">
                <AccordionTrigger className="text-primary hover:text-primary">Em quanto tempo consigo meu primeiro cliente?</AccordionTrigger>
                <AccordionContent>
                  Não há prazo garantido. O treinamento entrega a técnica, o cálculo de custo/preço e os roteiros de abordagem, mas fechar clientes depende da sua prática, da divulgação e da demanda na sua região. Desconfie de qualquer promessa de renda automática: aqui você aprende uma habilidade e um caminho para oferecê-la.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-8">
                <AccordionTrigger className="text-primary hover:text-primary">O produto inclui suporte ou acompanhamento?</AccordionTrigger>
                <AccordionContent>
                  Inclui acesso à comunidade e ao grupo exclusivo de alunos no WhatsApp, para tirar dúvidas, trocar experiências e fazer network com quem também está restaurando faróis — o link de entrada fica na área de membros, só para alunos. Não inclui consultoria nem acompanhamento individual particular. Para problemas de acesso (não recebeu o e-mail, não consegue entrar na área de membros), fale com a gente pelo e-mail deazevedowork@gmail.com que resolvemos.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-9">
                <AccordionTrigger className="text-primary hover:text-primary">Como funciona a garantia de 7 dias?</AccordionTrigger>
                <AccordionContent>
                  Você tem 7 dias após a compra para avaliar o material. Se não ficar satisfeito, pode solicitar o reembolso dentro desse prazo pelos canais da plataforma de pagamento, sem burocracia.
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-10">
                <AccordionTrigger className="text-primary hover:text-primary">Qual é o valor total que vou pagar?</AccordionTrigger>
                <AccordionContent>
                  O treinamento custa R$ 19,90 em pagamento único (Pix ou cartão). A plataforma de pagamento pode adicionar uma pequena taxa de serviço, exibida no resumo do checkout antes de você confirmar. Itens adicionais oferecidos no checkout são opcionais e só entram se você marcar.
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </div>
        </div>
      </section>

      {/* CTA FINAL */}
      <section className="relative overflow-hidden py-20 sm:py-28">
        <img
          src={glow}
          alt=""
          className="absolute inset-0 h-full w-full object-cover opacity-25"
        />

        <div className="absolute inset-0 bg-gradient-to-t from-background via-background/70 to-background" />

        <div className="relative mx-auto max-w-3xl px-4 text-center">
          <h2 className="text-2xl font-extrabold uppercase leading-tight sm:text-4xl">
            Comece a entender o processo{" "}
            <span className="text-primary">hoje.</span>
          </h2>

          <p className="mt-4 text-muted-foreground">
            Treinamento com 22 videoaulas, ebook, bônus e comunidade exclusiva de alunos por apenas R$ 19,90.
          </p>

          <div className="mx-auto mt-8 flex max-w-xl items-center gap-3 rounded-2xl border border-primary/40 bg-card/80 p-5 text-left">
            <ShieldCheck className="h-8 w-8 shrink-0 text-primary" />
            <div>
              <h3 className="text-sm font-extrabold uppercase">
                Sua compra está protegida
              </h3>
              <p className="mt-1 text-xs leading-relaxed text-muted-foreground">
                Sua compra conta com 7 dias de garantia para você começar sua jornada com mais tranquilidade.
              </p>
            </div>
          </div>

          <Cta href={CHECKOUT_URL} className="mt-8" />
        </div>
      </section>

      {/* FOOTER */}
      <footer className="border-t border-border py-8 text-center text-xs text-muted-foreground">
        <p className="font-display font-extrabold text-foreground">
          FAROL <span className="text-primary">TURBO PRO</span>
        </p>

        <p className="mt-2">
          Imagens ilustrativas. Resultados dependem da condição da lente e da
          aplicação correta do processo.
        </p>

        <p className="mt-1">
          © {new Date().getFullYear()} Farol Turbo Pro. Todos os direitos
          reservados.
        </p>

        <p className="mt-1">
          Suporte para problemas de acesso:{" "}
          <a href="mailto:deazevedowork@gmail.com" className="text-primary underline">
            deazevedowork@gmail.com
          </a>
        </p>

        <div className="mt-3 flex flex-wrap items-center justify-center gap-4">
          <Link to="/privacidade" className="text-primary underline">
            Política de privacidade
          </Link>

          <Button
            variant="link"
            size="sm"
            onClick={() =>
              window.dispatchEvent(new Event("open-cookie-settings"))
            }
          >
            Configurações de cookies
          </Button>
        </div>
      </footer>
    </div>
  );
}
