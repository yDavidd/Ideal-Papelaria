import { createFileRoute } from "@tanstack/react-router";
import {
  ArrowUpRight,
  BookOpenCheck,
  Clock,
  Gift,
  Layers,
  ListChecks,
  MapPin,
  MessageCircle,
  Printer,
  ScanLine,
} from "lucide-react";
import type { MouseEvent } from "react";

import logoAsset from "@/assets/logo-ideal-papelaria.jpg.asset.json";
import heroImage from "@/assets/hero-papelaria.jpg";
import cadernosImage from "@/assets/categoria-cadernos.jpg";
import canetasImage from "@/assets/categoria-canetas.jpg";
import lapisImage from "@/assets/categoria-lapis.jpg";
import materialImage from "@/assets/categoria-material.jpg";
import { Marquee } from "@/components/Marquee";
import { Reveal } from "@/components/Reveal";
import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { ADDRESS, HOURS, PHONE_DISPLAY, whatsappLink } from "@/lib/contact";

const DESCRIPTION =
  "Cadernos, canetas, lápis, material escolar e de escritório, além de impressão, xerox e encadernação. Peça pelo WhatsApp.";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Ideal Papelaria — Cadernos, canetas e material escolar" },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: "Ideal Papelaria — Cadernos, canetas e material escolar" },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

const marqueeItems = [
  "Cadernos",
  "Canetas",
  "Lápis de cor",
  "Marca-texto",
  "Agendas",
  "Estojos",
  "Papel sulfite",
  "Blocos adesivos",
  "Lapiseiras",
  "Pastas",
  "Tintas e pincéis",
  "Impressão",
];

const categories = [
  {
    name: "Cadernos",
    detail: "Universitários, brochura, capa dura, agendas e blocos.",
    image: cadernosImage,
  },
  {
    name: "Canetas",
    detail: "Esferográficas, gel, marca-texto e canetinhas.",
    image: canetasImage,
  },
  {
    name: "Lápis",
    detail: "Grafite, lápis de cor, lapiseiras, borrachas e apontadores.",
    image: lapisImage,
  },
  {
    name: "Escolar e escritório",
    detail: "Estojos, tesouras, colas, pastas, papéis e grampeadores.",
    image: materialImage,
  },
];

const steps = [
  {
    title: "Mande uma mensagem",
    detail: "Diga o que precisa ou envie a foto da sua lista pelo WhatsApp.",
  },
  {
    title: "Receba preço e disponibilidade",
    detail: "Conferimos o estoque e respondemos com os valores.",
  },
  {
    title: "Retire na loja ou receba em casa",
    detail: "Deixamos tudo separado, é só passar e buscar ou deixamos na porta da sua casa.",
  },
];

const services = [
  { icon: Printer, name: "Impressão e xerox", detail: "Colorida ou preto e branco, na hora." },
  { icon: Layers, name: "Encadernação", detail: "Espiral e capa dura para trabalhos e apostilas." },
  {
    icon: ScanLine,
    name: "Plastificação e digitalização",
    detail: "Documentos protegidos e enviados por e-mail.",
  },
  {
    icon: ListChecks,
    name: "Lista de material escolar",
    detail: "Envie a lista e separamos tudo para você.",
  },
  {
    icon: Gift,
    name: "Embalagem para presente",
    detail: "Papéis, laços e sacolas para qualquer ocasião.",
  },
  { icon: BookOpenCheck, name: "Encomendas", detail: "Não achou? Buscamos o item para você." },
];

const reasons = [
  {
    title: "Tudo em um só lugar",
    detail: "Do lápis à impressão do trabalho, você resolve em uma única parada.",
  },
  {
    title: "Atendimento de verdade",
    detail: "Gente que conhece os produtos e ajuda você a escolher o certo.",
  },
  {
    title: "Variedade para todo bolso",
    detail: "Opções do básico ao especial, para escola, casa e escritório.",
  },
  {
    title: "Rápido pelo WhatsApp",
    detail: "Consulte, reserve e só passe para retirar, sem perder tempo.",
  },
];

const faqs = [
  {
    question: "Como faço um pedido?",
    answer:
      "Toque em qualquer botão de WhatsApp desta página e diga o que precisa. Respondemos com preço e disponibilidade.",
  },
  {
    question: "Vocês montam orçamento de material escolar ou outros itens?",
    answer:
      "Sim. Envie a lista do que precisa pelo WhatsApp e separamos todos os itens para você retirar ou entregarmos.",
  },
  {
    question: "Fazem impressão e encadernação na hora?",
    answer:
      "Sim. Você pode trazer o arquivo ou enviar antes pelo WhatsApp para adiantar o serviço.",
  },
  {
    question: "E se eu não encontrar o produto que procuro?",
    answer: "Fale com a gente: fazemos encomendas e avisamos assim que o item chegar.",
  },
];

function Logo() {
  return (
    <a href="#inicio" className="flex items-center gap-2.5">
      <img
        src={logoAsset.url}
        alt=""
        width={473}
        height={473}
        className="size-11 shrink-0 rounded-md object-cover"
      />
      <span className="font-display text-lg font-bold tracking-tight">
        Ideal <span className="text-primary">Papelaria</span>
      </span>
    </a>
  );
}

function SectionHeading({ label, title }: { label: string; title: string }) {
  return (
    <Reveal>
      <p className="flex items-center gap-3 text-sm font-semibold tracking-widest text-primary uppercase">
        <span className="h-px w-8 bg-primary" />
        {label}
      </p>
      <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-balance sm:text-5xl">
        {title}
      </h2>
    </Reveal>
  );
}

function trackPointer(event: MouseEvent<HTMLElement>) {
  const box = event.currentTarget.getBoundingClientRect();
  event.currentTarget.style.setProperty("--mx", `${event.clientX - box.left}px`);
  event.currentTarget.style.setProperty("--my", `${event.clientY - box.top}px`);
}

function Index() {
  return (
    <div id="inicio" className="min-h-screen bg-background text-foreground">
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between gap-4 px-5">
          <Logo />
          <nav className="hidden items-center gap-8 text-sm font-medium text-muted-foreground md:flex">
            {[
              ["#produtos", "Produtos"],
              ["#como-pedir", "Como pedir"],
              ["#servicos", "Serviços"],
              ["#duvidas", "Dúvidas"],
              ["#contato", "Contato"],
            ].map(([href, label]) => (
              <a
                key={href}
                href={href}
                className="relative transition-colors after:absolute after:-bottom-1 after:left-0 after:h-0.5 after:w-0 after:bg-primary after:transition-all hover:text-foreground hover:after:w-full"
              >
                {label}
              </a>
            ))}
          </nav>
          <Button asChild size="sm" className="shrink-0">
            <a
              href={whatsappLink("Olá! Vim pelo site da Ideal Papelaria.")}
              target="_blank"
              rel="noreferrer"
            >
              <MessageCircle />
              WhatsApp
            </a>
          </Button>
        </div>
      </header>

      <main>
        <section onMouseMove={trackPointer} className="relative isolate overflow-hidden">
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-grid-faint" />
          <div aria-hidden className="pointer-events-none absolute inset-0 -z-10 bg-spotlight" />
          <div
            aria-hidden
            className="pointer-events-none absolute -top-40 -left-40 -z-10 size-[520px] rounded-full bg-primary/20 blur-3xl motion-safe:animate-blob"
          />
          <div className="relative mx-auto grid max-w-6xl items-center gap-12 px-5 py-16 md:grid-cols-[1.1fr_0.9fr] md:py-28">
            <div>
              <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-border bg-background/60 px-3 py-1 text-xs font-semibold tracking-widest text-muted-foreground uppercase motion-safe:animate-fade-up">
                <span className="relative flex size-1.5">
                  <span className="absolute inset-0 rounded-full bg-primary motion-safe:animate-ring" />
                  <span className="relative size-1.5 rounded-full bg-primary" />
                </span>
                Papelaria completa
              </p>
              <h1 className="font-display text-5xl leading-[0.95] font-extrabold tracking-tight sm:text-6xl lg:text-7xl">
                <span className="block motion-safe:animate-fade-up motion-safe:delay-100">
                  Tudo para escrever,
                </span>
                <span className="block motion-safe:animate-fade-up motion-safe:delay-200">
                  estudar e{" "}
                  <span className="bg-linear-to-r from-primary to-primary-glow bg-clip-text text-transparent">
                    criar.
                  </span>
                </span>
              </h1>
              <p className="mt-6 max-w-md text-lg text-muted-foreground motion-safe:animate-fade-up motion-safe:delay-300">
                Cadernos, canetas, lápis e o material do dia a dia — mais impressão e
                encadernação na hora.
              </p>
              <div className="mt-8 flex flex-wrap gap-3 motion-safe:animate-fade-up motion-safe:delay-500">
                <Button
                  asChild
                  size="lg"
                  className="h-12 px-7 text-base shadow-glow transition-transform hover:-translate-y-0.5"
                >
                  <a
                    href={whatsappLink("Olá! Quero fazer um pedido na Ideal Papelaria.")}
                    target="_blank"
                    rel="noreferrer"
                  >
                    <MessageCircle />
                    Pedir pelo WhatsApp
                  </a>
                </Button>
                <Button
                  asChild
                  size="lg"
                  variant="outline"
                  className="h-12 px-7 text-base transition-transform hover:-translate-y-0.5"
                >
                  <a href="#produtos">Ver produtos</a>
                </Button>
              </div>
            </div>

            <div className="relative mx-auto w-full max-w-md motion-safe:animate-fade-up motion-safe:delay-300 md:max-w-none">
              <div className="relative motion-safe:animate-float">
                <div
                  aria-hidden
                  className="absolute -right-3 -bottom-3 h-full w-full rounded-lg bg-linear-to-br from-primary to-primary-glow"
                />
                <img
                  src={heroImage}
                  alt="Cadernos, canetas e lápis vermelhos e pretos sobre fundo escuro"
                  width={1152}
                  height={1344}
                  fetchPriority="high"
                  className="relative aspect-[6/7] w-full rounded-lg object-cover"
                />
              </div>
            </div>
          </div>
        </section>

        <Marquee items={marqueeItems} />

        <section id="produtos" className="scroll-mt-16">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <div className="flex flex-wrap items-end justify-between gap-4">
              <SectionHeading label="Produtos" title="O essencial, sempre em estoque" />
              <Reveal delay={150}>
                <p className="max-w-xs text-sm text-muted-foreground">
                  Toque em uma categoria para consultar preços e disponibilidade.
                </p>
              </Reveal>
            </div>

            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {categories.map((category, index) => (
                <Reveal key={category.name} delay={index * 100}>
                  <a
                    href={whatsappLink(`Olá! Quero ver opções de ${category.name.toLowerCase()}.`)}
                    target="_blank"
                    rel="noreferrer"
                    className="group relative block overflow-hidden rounded-lg border border-border bg-card transition-all duration-300 hover:-translate-y-2 hover:border-primary/70 hover:shadow-glow"
                  >
                    <img
                      src={category.image}
                      alt={category.name}
                      width={768}
                      height={960}
                      loading="lazy"
                      className="aspect-[4/5] w-full object-cover transition-transform duration-700 group-hover:scale-110"
                    />
                    <div className="absolute inset-x-0 bottom-0 bg-linear-to-t from-background via-background/85 to-transparent p-5 pt-16">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="font-display text-xl font-bold">{category.name}</h3>
                        <span className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-transform duration-300 group-hover:rotate-45">
                          <ArrowUpRight className="size-4" />
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm text-muted-foreground">{category.detail}</p>
                    </div>
                  </a>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section id="como-pedir" className="scroll-mt-16 border-t border-border bg-card">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <SectionHeading label="Como pedir" title="Três passos e está na mão" />
            <ol className="mt-12 grid gap-6 md:grid-cols-3">
              {steps.map((step, index) => (
                <li key={step.title}>
                  <Reveal delay={index * 150} className="h-full">
                    <div className="group relative h-full overflow-hidden rounded-lg border border-border bg-background p-7 transition-colors duration-300 hover:border-primary/70">
                      <span className="font-display text-7xl leading-none font-extrabold text-outline transition-colors duration-300 group-hover:text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <h3 className="mt-6 font-display text-xl font-semibold">{step.title}</h3>
                      <p className="mt-2 text-sm text-muted-foreground">{step.detail}</p>
                      <span className="absolute inset-x-0 bottom-0 h-0.5 origin-left scale-x-0 bg-primary transition-transform duration-500 group-hover:scale-x-100" />
                    </div>
                  </Reveal>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section id="servicos" className="scroll-mt-16 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <SectionHeading label="Serviços" title="Mais do que prateleiras" />
            <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {services.map((service, index) => (
                <Reveal key={service.name} delay={(index % 3) * 100} className="h-full">
                  <div className="group h-full rounded-lg border border-border bg-card p-6 transition-all duration-300 hover:-translate-y-1 hover:border-primary/70">
                    <span className="grid size-12 place-items-center rounded-md bg-primary/10 text-primary transition-all duration-300 group-hover:scale-110 group-hover:bg-primary group-hover:text-primary-foreground">
                      <service.icon className="size-6" />
                    </span>
                    <h3 className="mt-5 font-display text-lg font-semibold">{service.name}</h3>
                    <p className="mt-1 text-sm text-muted-foreground">{service.detail}</p>
                  </div>
                </Reveal>
              ))}
            </div>
          </div>
        </section>

        <section className="border-t border-border bg-card">
          <div className="mx-auto grid max-w-6xl gap-12 px-5 py-20 md:grid-cols-[0.9fr_1.1fr] md:py-28">
            <div className="md:sticky md:top-28 md:self-start">
              <SectionHeading label="Por que a Ideal" title="Papelaria do jeito que deveria ser" />
              <Reveal delay={150}>
                <p className="mt-5 max-w-sm text-muted-foreground">
                  Simples, completa e perto de você — para a volta às aulas, o escritório ou
                  aquele projeto criativo.
                </p>
              </Reveal>
            </div>
            <ul className="divide-y divide-border border-y border-border">
              {reasons.map((reason, index) => (
                <li key={reason.title}>
                  <Reveal delay={index * 100}>
                    <div className="group flex gap-6 py-7 transition-[padding] duration-300 hover:pl-3">
                      <span className="font-display text-sm font-bold text-primary">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-display text-2xl font-semibold transition-colors group-hover:text-primary">
                          {reason.title}
                        </h3>
                        <p className="mt-2 text-muted-foreground">{reason.detail}</p>
                      </div>
                    </div>
                  </Reveal>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="duvidas" className="scroll-mt-16 border-t border-border">
          <div className="mx-auto max-w-3xl px-5 py-20 md:py-28">
            <SectionHeading label="Dúvidas" title="Perguntas frequentes" />
            <Reveal delay={150}>
              <Accordion type="single" collapsible className="mt-10">
                {faqs.map((faq) => (
                  <AccordionItem key={faq.question} value={faq.question} className="border-border">
                    <AccordionTrigger className="py-5 font-display text-lg font-semibold hover:text-primary hover:no-underline">
                      {faq.question}
                    </AccordionTrigger>
                    <AccordionContent className="text-base text-muted-foreground">
                      {faq.answer}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </Reveal>
          </div>
        </section>

        <section id="contato" className="scroll-mt-16 border-t border-border">
          <div className="mx-auto max-w-6xl px-5 py-20 md:py-28">
            <Reveal>
              <div className="relative grid items-center gap-8 overflow-hidden rounded-lg bg-linear-to-br from-primary to-primary-glow p-8 text-primary-foreground shadow-glow md:grid-cols-[1.2fr_1fr] md:p-12">
                <div
                  aria-hidden
                  className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full bg-primary-foreground/15 blur-3xl motion-safe:animate-blob"
                />
                <div className="relative">
                  <h2 className="font-display text-3xl font-extrabold tracking-tight text-balance sm:text-4xl">
                    Precisa de algo? Mande uma mensagem.
                  </h2>
                  <p className="mt-3 max-w-md text-primary-foreground/85">
                    Respondemos com preço e disponibilidade, e você retira na loja.
                  </p>
                  <Button
                    asChild
                    size="lg"
                    variant="secondary"
                    className="mt-6 h-12 px-7 text-base transition-transform hover:-translate-y-0.5"
                  >
                    <a
                      href={whatsappLink("Olá! Quero fazer um pedido na Ideal Papelaria.")}
                      target="_blank"
                      rel="noreferrer"
                    >
                      <MessageCircle />
                      Chamar no WhatsApp
                    </a>
                  </Button>
                </div>
                <ul className="relative space-y-4 text-sm">
                  <li className="flex items-start gap-3">
                    <MapPin className="mt-0.5 size-5 shrink-0" />
                    <span>{ADDRESS}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <Clock className="mt-0.5 size-5 shrink-0" />
                    <span>{HOURS}</span>
                  </li>
                  <li className="flex items-start gap-3">
                    <MessageCircle className="mt-0.5 size-5 shrink-0" />
                    <span>{PHONE_DISPLAY}</span>
                  </li>
                </ul>
              </div>
            </Reveal>
          </div>
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-4 px-5 pt-8 pb-24 text-sm text-muted-foreground sm:pb-8 sm:pr-24">
          <Logo />
          <p>© {new Date().getFullYear()} Ideal Papelaria. Todos os direitos reservados.</p>
        </div>
      </footer>

      <a
        href={whatsappLink("Olá! Vim pelo site da Ideal Papelaria.")}
        target="_blank"
        rel="noreferrer"
        aria-label="Falar no WhatsApp"
        className="fixed right-5 bottom-5 z-50 grid size-14 place-items-center rounded-full bg-primary text-primary-foreground shadow-glow transition-transform hover:scale-110"
      >
        <span
          aria-hidden
          className="absolute inset-0 rounded-full bg-primary motion-safe:animate-ring"
        />
        <MessageCircle className="relative size-6" />
      </a>
    </div>
  );
}
