import clientsPage from "@/assets/product-preview/clients-page.webp";
import checklistCover from "@/assets/product-preview/checklist-cover.webp";
import costSheet from "@/assets/product-preview/cost-sheet.webp";

export const CHECKOUT_URL = "https://pay.cakto.com.br/3br6uum_1309312";

export type InsidePreviewItem =
  | { kind: "placeholder"; label: string }
  | { kind: "image"; label: string; src: string; alt: string; width: number; height: number };

export const INSIDE_PREVIEW_ITEMS: ReadonlyArray<InsidePreviewItem> = [
  { kind: "placeholder", label: "Área de aulas" },
  {
    kind: "image",
    label: "E-book",
    src: clientsPage,
    alt: "Página interna do Guia Completo Farol Turbo Pro",
    width: 1008,
    height: 1421,
  },
  {
    kind: "image",
    label: "Checklist por dentro",
    src: checklistCover,
    alt: "Capa do Checklist de Restauração de Faróis",
    width: 850,
    height: 1211,
  },
  {
    kind: "image",
    label: "Planilha de custos",
    src: costSheet,
    alt: "Planilha de Custo por Serviço",
    width: 625,
    height: 1041,
  },
];

export const PROBLEM_ITEMS = [
  "Vídeos soltos que mostram só uma etapa",
  "Comprar o produto errado e gastar à toa",
  "Pular o diagnóstico e prometer o que o farol não aguenta",
  "Aprender a técnica e não saber quanto cobrar nem onde achar cliente",
];

export const HEADLIGHT_CASES = [
  "Faróis amarelados",
  "Faróis opacos",
  "Faróis com desgaste",
  "Como avaliar as limitações",
];

export const HOW_IT_WORKS_STEPS = [
  { n: "1", title: "Avalie", text: "diagnostique o estado do farol" },
  { n: "2", title: "Lixe", text: "prepare a superfície na sequência certa" },
  { n: "3", title: "Polimento e vaporização", text: "recupere a transparência" },
  { n: "4", title: "Proteja", text: "os materiais ensinam como finalizar com a proteção UV" },
  { n: "5", title: "Cobre e divulgue", text: "calcule seu preço e busque clientes" },
];

export const RECEIVE_CARDS = [
  {
    eyebrow: "Aprenda a restaurar faróis passo a passo",
    title: "22 videoaulas",
    value: "Valor: R$ 97",
  },
  {
    eyebrow: "Siga o guia completo",
    title: "Guia Completo Farol Turbo Pro: Restaurador de Faróis do Zero",
    value: "Valor: R$ 27",
  },
];

export const BONUS_CARDS = [
  {
    title: "🎁 Bônus 1 · Comece Certo",
    subtitle: "Checklist de Restauração + Guia de Compras Inteligente",
    type: "checklist + guia",
    benefit: "Acaba com o 'não sei o que comprar nem em que ordem fazer'",
    value: "Valor R$ 24",
  },
  {
    title: "🎁 Bônus 2 · Cobre Certo",
    subtitle: "Planilha de Custo por Serviço + WhatsApp que Vende, 33 mensagens",
    type: "ferramenta pronta + template",
    benefit: "Acaba com o 'não sei quanto cobrar nem o que falar'",
    value: "Valor R$ 24",
  },
  {
    title: "🎁 Bônus 3 · Ache Clientes",
    subtitle: "Primeiros 10 Clientes + Planilha de Prospecção",
    type: "plano de 14 dias + ferramenta",
    benefit: "Acaba com o 'não sei onde achar meus primeiros clientes'",
    value: "Valor R$ 25",
  },
];

export const FOR_WHO_YES = [
  "Quer aprender uma habilidade prática do zero",
  "Quer saber o que comprar antes de gastar",
  "Quer entender como cobrar e achar os primeiros clientes",
  "Já trabalha com estética automotiva e quer incluir esse serviço",
];

export const FOR_WHO_NO = [
  "Espera dinheiro fácil ou resultado garantido",
  "Não pretende praticar",
  "Espera que o curso consiga clientes sozinho",
];

export const PRICE_BREAKDOWN = [
  { label: "22 videoaulas", value: "R$ 97" },
  { label: "E-book", value: "R$ 27" },
  { label: "Bônus Comece Certo", value: "R$ 24" },
  { label: "Bônus Cobre Certo", value: "R$ 24" },
  { label: "Bônus Ache Clientes", value: "R$ 25" },
];

export const DELIVERY_STEPS = [
  "1. Faça o pagamento seguro",
  "2. Receba o acesso",
  "3. Comece pelo checklist",
];

export const FAQ_ITEMS = [
  { q: "Preciso ter experiência?", a: "Não. O curso começa do zero." },
  {
    q: "Preciso de oficina ou máquina cara?",
    a: "Não para começar. O Guia de Compras mostra como começar de forma manual e evoluir depois.",
  },
  {
    q: "Como recebo o acesso?",
    a: "Por e-mail, logo após a confirmação do pagamento. Se tiver qualquer dúvida com o acesso, escreva para deazevedowork@gmail.com.",
  },
  { q: "Posso ver pelo celular?", a: "Sim, no celular, tablet ou computador." },
  { q: "Por quanto tempo tenho acesso?", a: "Acesso vitalício." },
  {
    q: "Vou ganhar dinheiro com isso?",
    a: "Não prometemos resultado. O curso ensina a técnica e como buscar clientes. O resultado depende da sua prática, de cada farol e da demanda na sua região.",
  },
  { q: "E se eu não gostar?", a: "Garantia de 7 dias." },
];