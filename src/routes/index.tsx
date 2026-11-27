import { createFileRoute } from "@tanstack/react-router";
import { Star, MapPin, MessageSquareText, CreditCard, Camera, Home, ShieldCheck, Lightbulb, Sparkles, ShowerHead, Bath, Toilet } from "lucide-react";
import { useEffect, useState, type ReactNode } from "react";
import { Menu, X } from "lucide-react";

import { WhatsAppIcon, InstagramIcon } from "@/components/site/icons";
import { WHATSAPP_URL, INSTAGRAM_URL } from "@/components/site/links";
import heroImg from "@/assets/banheiro_marmore.jpg.asset.json";
import leandroImg from "@/assets/leandro_original.jpg.asset.json";
import trituradorImg from "@/assets/triturador.jpg.asset.json";
import torneiraImg from "@/assets/misturador_cromado.jpg.asset.json";
import cubaImg from "@/assets/cuba_esculpida.jpg.asset.json";
import cubasApoioImg from "@/assets/cubas_apoio.jpg.asset.json";
import cubaDouradaImg from "@/assets/cuba_dourada_marmore.jpg.asset.json";
import gourmetDouradaImg from "@/assets/cuba_gourmet_dourada.jpg.asset.json";
import torneiraBancadaImg from "@/assets/torneira_bancada.jpg.asset.json";
import torneiraGourmetImg from "@/assets/torneira_gourmet.jpg.asset.json";

const TITLE = "L.A Reparos Hidráulicos | Assistência técnica hidráulica em Camboriú";
const DESCRIPTION =
  "Assistência técnica e instalação de trituradores de alimentos, torneiras, misturadores, cubas e caixas acopladas em Camboriú, SC. Estimativa online pelo WhatsApp.";

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  name: "L.A Reparos Hidráulicos",
  telephone: "+5547997618560",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Camboriú",
    addressRegion: "SC",
    postalCode: "88340-000",
    addressCountry: "BR",
  },
  areaServed: "Camboriú, SC",
  sameAs: ["https://instagram.com/leandroalves.rhoficial"],
  aggregateRating: { "@type": "AggregateRating", ratingValue: "5.0", reviewCount: "14" },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: "/" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
    links: [{ rel: "canonical", href: "/" }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 md:px-8 ${className}`}>{children}</div>;
}

function WhatsAppButton({ children, size = "md", className = "" }: { children: ReactNode; size?: "md" | "lg"; className?: string }) {
  const sizes = size === "lg" ? "h-14 px-8 text-base" : "h-12 px-6 text-sm";
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      className={`inline-flex items-center justify-center gap-2.5 rounded-full bg-lime font-bold text-lime-foreground shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:brightness-105 ${sizes} ${className}`}
    >
      <WhatsAppIcon className="size-5 shrink-0" />
      {children}
    </a>
  );
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-3 text-sm font-semibold tracking-wide ${light ? "text-lime" : "text-brand"}`}>{children}</p>;
}

const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#como-funciona", label: "Como funciona" },
];

function Header() {
  const [open, setOpen] = useState(false);
  return (
    <header className="fixed inset-x-0 top-0 z-40 bg-navy/85 backdrop-blur-md">
      <Container className="flex h-16 items-center justify-between gap-3 md:h-20">
        <a href="#inicio" className="min-w-0 truncate whitespace-nowrap font-display text-base font-extrabold text-primary-foreground md:text-xl">
          L.A <span className="font-semibold opacity-80">Reparos Hidráulicos</span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-primary-foreground/80 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-primary-foreground">{n.label}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppButton className="h-11 w-11 shrink-0 px-0 sm:w-auto sm:px-5">
            <span className="sr-only sm:not-sr-only">Chamar no WhatsApp</span>
          </WhatsAppButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="flex size-11 items-center justify-center rounded-full text-primary-foreground transition-colors hover:bg-primary-foreground/10 lg:hidden"
          >
            {open ? <X className="size-6" /> : <Menu className="size-6" />}
          </button>
        </div>
      </Container>
      <div className={`grid transition-[grid-template-rows] duration-300 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"}`}>
        <nav className="overflow-hidden">
          <Container className="flex flex-col pb-4">
            {NAV.map((n) => (
              <a
                key={n.href}
                href={n.href}
                onClick={() => setOpen(false)}
                className="flex min-h-12 items-center border-t border-primary-foreground/10 text-base font-medium text-primary-foreground/90"
              >
                {n.label}
              </a>
            ))}
          </Container>
        </nav>
      </div>
    </header>
  );
}

function Hero() {
  return (
    <section id="inicio" className="relative flex h-svh min-h-[520px] items-center overflow-hidden bg-navy">
      <img
        src={heroImg.url}
        alt="Bancada de mármore com duas cubas pretas e metais cromados em banheiro com luz quente"
        className="absolute inset-0 size-full object-cover object-[50%_60%]"
        fetchPriority="high"
        loading="eager"
      />
      <div className="absolute inset-0 bg-navy/70" />
      <Container className="relative pt-16">
        <div className="max-w-2xl">
          <Eyebrow light>Monte Alegre, Camboriú</Eyebrow>
          <h1 className="text-[2.35rem] font-extrabold leading-[1.08] tracking-tight text-primary-foreground md:text-[3.4rem]">
            Assistência técnica hidráulica para quem cuida bem da própria casa
          </h1>
          <p className="mt-5 max-w-xl text-base text-primary-foreground/85 md:text-lg">
            Triturador, torneira, misturador, cuba ou caixa acoplada. Eu vou até você, explico o que aconteceu e deixo tudo funcionando, com todo o cuidado que o seu acabamento merece.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton size="lg">Pedir estimativa</WhatsAppButton>
            <p className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <Star className="size-4 fill-lime text-lime" /> 5,0 no Google com 14 avaliações
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CredBar() {
  const items = [
    { icon: Star, text: "5,0 no Google, 14 avaliações" },
    { icon: Home, text: "Atendimento no local" },
    { icon: MessageSquareText, text: "Estimativa online" },
    { icon: CreditCard, text: "Cartão e aproximação" },
  ];
  return (
    <div className="bg-lime text-lime-foreground">
      <Container className="grid grid-cols-2 gap-x-4 gap-y-3 py-5 md:flex md:justify-between">
        {items.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-[13px] font-semibold md:text-sm">
            <Icon className="size-4 shrink-0" /> <span className="min-w-0">{text}</span>
          </div>
        ))}
      </Container>
    </div>
  );
}

const reviews = [
  {
    name: "Silvia Dias",
    text: "Atendimento excelente. Estava com dificuldade pra achar assistência técnica autorizada na minha cidade para consertar meu triturador de alimentos. Em uma pesquisa no Google encontrei a L A Reparos e fiquei muito satisfeita com o serviço.",
  },
  {
    name: "Gabriela Bueno",
    text: "Leandro é muito profissional, educado, eficiente, explica tudo direitinho e cobra um preço justo. Sempre recomendo!",
  },
  {
    name: "Alan Leal",
    text: "Grande profissional, zeloso com os matérias organizado com suas ferramentas, e soube tirar todas as dúvidas técnicas que tive\nAlém de aplicar valores dentro do mercado\nIndico como um excelente profissional",
  },
];

function Reviews() {
  return (
    <section className="bg-surface py-14 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Avaliações no Google</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">
            Quem já chamou conta como foi
          </h2>
          <p className="mt-4 text-muted-foreground">Nota 5,0 com 14 avaliações. Muito obrigado a cada cliente que tirou um tempo para escrever.</p>
        </div>
        <div className="mt-12 grid gap-6 md:grid-cols-3">
          {reviews.map((r) => (
            <figure key={r.name} className="flex flex-col rounded-xl border border-border bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)] transition-transform duration-300 hover:-translate-y-1">
              <div className="flex gap-1" aria-label="5 estrelas">
                {[0, 1, 2, 3, 4].map((i) => (
                  <Star key={i} className="size-4 fill-brand text-brand" />
                ))}
              </div>
              <blockquote className="mt-4 grow whitespace-pre-line text-base leading-relaxed md:text-[15px] text-foreground">
                “{r.text}”
              </blockquote>
              <figcaption className="mt-6 border-t border-border pt-4">
                <p className="font-display font-bold">{r.name}</p>
                <p className="text-xs text-muted-foreground">Local Guide no Google</p>
              </figcaption>
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

function About() {
  const points = [
    { icon: Lightbulb, title: "Explico o problema", text: "Antes de mexer, mostro o que está acontecendo e respondo todas as dúvidas." },
    { icon: ShieldCheck, title: "Cuido do seu material", text: "Mármore, metal dourado, cuba esculpida. Trabalho com proteção e atenção a cada peça." },
    { icon: Sparkles, title: "Deixo tudo em ordem", text: "Ferramenta organizada e ambiente limpo quando eu vou embora." },
  ];
  return (
    <section id="sobre" className="scroll-mt-20 bg-background py-14 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
        <div className="mx-auto w-full max-w-sm md:max-w-none">
          <img
            src={leandroImg.url}
            alt="Leandro Alves, técnico responsável pela L.A Reparos Hidráulicos"
            width={1244}
            height={1265}
            loading="lazy"
            className="h-auto w-full rounded-xl"
          />
        </div>
        <div>
          <Eyebrow>Sobre mim</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">Prazer, eu sou o Leandro</h2>
          <div className="mt-5 space-y-4 text-muted-foreground">
            <p>
              Trabalho com assistência técnica hidráulica aqui em Camboriú. Sei que, quando você me chama, está deixando eu mexer em um equipamento que custou caro e que faz parte da sua casa.
            </p>
            <p>Por isso o meu jeito de trabalhar é simples: chego no horário combinado, converso com você e só depois coloco a mão na peça.</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {points.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon className="size-5 text-brand" />
                <h3 className="mt-3 text-base font-bold">{title}</h3>
                <p className="mt-1 text-base text-muted-foreground md:text-sm">{text}</p>
              </div>
            ))}
          </div>
          <WhatsAppButton className="mt-9">Falar com o Leandro</WhatsAppButton>
        </div>
      </Container>
    </section>
  );
}

function Disposer() {
  return (
    <section id="servicos" className="scroll-mt-20 bg-brand py-14 text-primary-foreground md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-2 md:gap-16">
        <div className="order-2 md:order-1">
          <Eyebrow light>O serviço mais procurado</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">
            Assistência técnica de triturador de alimentos
          </h2>
          <p className="mt-5 text-base text-primary-foreground/85">
            Faço assistência técnica de trituradores de alimentos no local. Também faço a instalação do seu triturador novo.
          </p>
          <WhatsAppButton className="mt-9">Pedir estimativa do triturador</WhatsAppButton>
        </div>
        <div className="order-1 mx-auto w-full max-w-xs md:order-2 md:max-w-sm">
          <img
            src={trituradorImg.url}
            alt="Triturador de alimentos instalado sob cuba de cozinha"
            width={894}
            height={1785}
            loading="lazy"
            className="aspect-[3/5] w-full rounded-xl object-cover object-[50%_40%]"
          />
        </div>
      </Container>
    </section>
  );
}

function Services() {
  const list = [
    { icon: ShowerHead, title: "Torneiras e misturadores", text: "Manutenção e instalação de torneiras e misturadores." },
    { icon: Bath, title: "Cubas e metais sanitários", text: "Manutenção e instalação de cubas e metais sanitários." },
    { icon: Toilet, title: "Caixas acopladas", text: "Manutenção de caixas acopladas de vasos sanitários." },
  ];
  return (
    <section className="bg-background py-14 md:py-24">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Outros serviços</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">O cuidado vai além do triturador</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {list.map((s) => (
            <article key={s.title} className="rounded-xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
              <span className="flex size-11 items-center justify-center rounded-full bg-surface text-brand">
                <s.icon className="size-5" />
              </span>
              <div className="mt-5">
                <h3 className="text-lg font-bold">{s.title}</h3>
                <p className="mt-2 text-base text-muted-foreground md:text-sm">{s.text}</p>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Gallery() {
  const photos = [
    { img: cubaDouradaImg, w: 720, h: 1400, alt: "Cuba branca dupla com torneira gourmet dourada e bancada de mármore" },
    { img: torneiraGourmetImg, w: 1117, h: 1408, alt: "Torneira gourmet cromada sobre cuba de inox e granito preto" },
    { img: cubaImg, w: 592, h: 592, alt: "Cuba esculpida em mármore com metais em tom dourado" },
    { img: torneiraBancadaImg, w: 845, h: 1862, alt: "Misturador cromado de alavanca em bancada de quartzo" },
    { img: heroImg, w: 1111, h: 1415, alt: "Banheiro com duas cubas pretas e espelhos ovais em parede de mármore" },
    { img: gourmetDouradaImg, w: 480, h: 854, alt: "Cuba gourmet dourada com torneira de ducha em bancada clara" },
    { img: cubasApoioImg, w: 1425, h: 1104, alt: "Duas cubas de apoio com torneiras cromadas e luz quente" },
    { img: torneiraImg, w: 1061, h: 1483, alt: "Detalhe de misturador cromado e ducha em bancada de mármore" },
  ];
  return (
    <section id="trabalhos" className="scroll-mt-20 bg-surface py-14 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
                    <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">Trabalhos realizados</h2>
          <p className="mt-4 text-muted-foreground">Fotos de serviços do Leandro.</p>
        </div>
        <div className="mt-10 columns-2 gap-3 md:columns-3 md:gap-5 [&>*]:mb-3 md:[&>*]:mb-5">
          {photos.map((p) => (
            <figure key={p.alt} className="group break-inside-avoid overflow-hidden rounded-xl">
              <img
                src={p.img.url}
                alt={p.alt}
                width={p.w}
                height={p.h}
                loading="lazy"
                style={{ aspectRatio: `${p.w} / ${p.h}` }}
                className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
              />
            </figure>
          ))}
        </div>
      </Container>
    </section>
  );
}

function Steps() {
  const steps = [
    { icon: WhatsAppIcon, title: "Chama no WhatsApp", text: "Me conta qual equipamento está com problema." },
    { icon: Camera, title: "Manda foto ou descrição", text: "Com isso eu já passo a estimativa online." },
    { icon: Home, title: "Atendimento no local", text: "Vou até a sua casa e resolvo com calma e cuidado." },
    { icon: CreditCard, title: "Pagamento fácil", text: "No cartão de crédito ou por aproximação." },
  ];
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-background py-14 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">Do primeiro oi ao problema resolvido</h2>
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon: Icon, title, text }, i) => (
            <li key={title} className="rounded-xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-full bg-brand text-primary-foreground">
                  <Icon className="size-5" />
                </span>
                <span className="font-display text-sm font-bold text-muted-foreground">0{i + 1}</span>
              </div>
              <h3 className="mt-5 text-lg font-bold">{title}</h3>
              <p className="mt-2 text-base text-muted-foreground md:text-sm">{text}</p>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}

function Contact() {
  return (
    <section id="contato" className="bg-surface py-14 md:py-24">
      <Container>
        <div className="grid items-center gap-8 overflow-hidden rounded-2xl bg-brand p-8 text-primary-foreground md:grid-cols-[3fr_2fr] md:p-14">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">Vamos resolver isso juntos?</h2>
            <p className="mt-4 max-w-lg text-primary-foreground/85">
              Me chama no WhatsApp, conta o que está acontecendo e eu respondo com a estimativa. Obrigado pela confiança.
            </p>
            <p className="mt-6 flex items-center gap-2 text-sm font-medium">
              <MapPin className="size-4 text-lime" /> Monte Alegre, Camboriú, SC
            </p>
          </div>
          <div className="flex flex-col items-start gap-5 md:items-end">
            <WhatsAppButton size="lg" className="w-full sm:w-auto">Chamar no WhatsApp</WhatsAppButton>
            <a
              href={INSTAGRAM_URL}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Instagram do Leandro"
              className="flex size-12 items-center justify-center rounded-full border border-primary-foreground/30 transition-colors hover:bg-primary-foreground/10"
            >
              <InstagramIcon className="size-5" />
            </a>
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer style={{ paddingBottom: "calc(7rem + env(safe-area-inset-bottom))" }} className="bg-navy pt-10 md:!pb-10 text-primary-foreground md:pb-10">
      <Container className="flex flex-col gap-6 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-display text-lg font-extrabold">L.A Reparos Hidráulicos</p>
          <p className="mt-1 text-sm text-primary-foreground/60">Camboriú, SC</p>
        </div>
        <div className="flex gap-3">
          <a href={WHATSAPP_URL} target="_blank" rel="noopener noreferrer" aria-label="WhatsApp" className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20">
            <WhatsAppIcon className="size-5" />
          </a>
          <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20">
            <InstagramIcon className="size-5" />
          </a>
        </div>
      </Container>
      <Container>
        <p className="mt-8 border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/50">© {new Date().getFullYear()} L.A Reparos Hidráulicos</p>
      </Container>
    </footer>
  );
}

function FloatingWhatsApp() {
  const [visible, setVisible] = useState(false);
  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const io = new IntersectionObserver(([entry]) => setVisible(!(entry?.isIntersecting ?? true)), { threshold: 0 });
    io.observe(hero);
    return () => io.disconnect();
  }, []);
  return (
    <a
      href={WHATSAPP_URL}
      target="_blank"
      rel="noopener noreferrer"
      aria-label="Pedir estimativa no WhatsApp"
      aria-hidden={!visible}
      tabIndex={visible ? 0 : -1}
      style={{ bottom: "max(1.25rem, env(safe-area-inset-bottom))" }}
      className={`fixed right-5 z-50 flex h-14 items-center gap-2 rounded-full bg-lime px-5 font-bold text-lime-foreground shadow-lg transition-all duration-300 md:w-14 md:justify-center md:px-0 ${visible ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-4 opacity-0"}`}
    >
      <WhatsAppIcon className="size-6 shrink-0" />
      <span className="md:hidden">Pedir estimativa</span>
    </a>
  );
}

function Index() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <CredBar />
        <Reviews />
        <About />
        <Disposer />
        <Services />
        <Gallery />
        <Steps />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </>
  );
}
