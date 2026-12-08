import { createFileRoute } from "@tanstack/react-router";
import {
  CameraIcon,
  ChatTextIcon,
  CreditCardIcon,
  DropIcon,
  FlameIcon,
  ForkKnifeIcon,
  HouseIcon,
  LightbulbIcon,
  ListIcon,
  MapPinIcon,
  ShieldCheckIcon,
  ShowerIcon,
  SparkleIcon,
  StarIcon,
  ToiletIcon,
  WashingMachineIcon,
  XIcon,
} from "@phosphor-icons/react";
import { useEffect, useState, type ReactNode } from "react";

import { WhatsAppIcon, InstagramIcon } from "@/components/site/icons";
import { INSTAGRAM_URL, PHONE_URL } from "@/components/site/links";
import {
  Carousel,
  type CarouselApi,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";
import { FloatingWhatsApp, WhatsAppButton, WhatsAppForm } from "@/components/site/whatsapp";
import heroImg from "@/assets/banheiro_marmore.jpg";
import leandroImg from "@/assets/leandro_original.jpg";
import logoImg from "@/assets/logo-la-reparos.png";
import torneiraImg from "@/assets/misturador_cromado.jpg";
import cubaImg from "@/assets/cuba_esculpida.jpg";
import cubasApoioImg from "@/assets/cubas_apoio.jpg";
import cubaDouradaImg from "@/assets/cuba_dourada_marmore.jpg";
import torneiraBancadaImg from "@/assets/torneira_bancada.jpg";
import vasoAutomaticoImg from "@/assets/vaso_sanitario_automatico.jpg";

const TITLE = "L.A Reparos | Assistência técnica hidráulica em Camboriú";
const DESCRIPTION =
  "Instalação e manutenção de torneiras e louças em Camboriú. Atendimento no local com Leandro, da L.A Reparos Hidráulicos. Peça seu orçamento.";

const SITE_URL = "https://www.leandroalvesrh.com.br/";
const OG_IMAGE = new URL("og-image.png", SITE_URL).href;

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "Plumber",
  "@id": `${SITE_URL}#negocio`,
  name: "L.A Reparos Hidráulicos",
  url: SITE_URL,
  image: [new URL(heroImg, SITE_URL).href],
  logo: new URL(logoImg, SITE_URL).href,
  description: DESCRIPTION,
  telephone: "+5547997618560",
  address: {
    "@type": "PostalAddress",
    addressLocality: "Camboriú",
    addressRegion: "SC",
    postalCode: "88340-000",
    addressCountry: "BR",
  },
  areaServed: "Camboriú, SC",
  sameAs: [INSTAGRAM_URL],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços da L.A Reparos Hidráulicos",
    itemListElement: [
      { name: "Instalação e manutenção de torneiras", description: "Atendimento no local para torneiras de bancada e de piso." },
      { name: "Louças e metais sanitários", description: "Instalação e manutenção de louças sanitárias (caixa acoplada, monobloco e automático) e de metais como papeleira, cabide e toalheiro." },
      { name: "Duchas, chuveiros e banheira de imersão", description: "Instalação de duchas e chuveiros a gás e elétricos e de banheira de imersão." },
      { name: "Purificadores e osmose reversa", description: "Instalação e manutenção de purificadores de água e de osmose reversa." },
      { name: "Triturador de alimentos", description: "Instalação de triturador de alimentos." },
      { name: "Máquinas de lavar", description: "Instalação de máquinas de lavar roupa e louça." },
      { name: "Cooktop e fogão a gás", description: "Instalação de cooktop e fogões a gás." },
    ].map((service) => ({ "@type": "Offer", itemOffered: { "@type": "Service", ...service } })),
  },
};

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: TITLE },
      { name: "description", content: DESCRIPTION },
      { name: "robots", content: "index, follow, max-image-preview:large" },
      { property: "og:title", content: TITLE },
      { property: "og:description", content: DESCRIPTION },
      { property: "og:type", content: "website" },
      { property: "og:url", content: SITE_URL },
      { property: "og:site_name", content: "L.A Reparos Hidráulicos" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: OG_IMAGE },
      { property: "og:image:width", content: "1200" },
      { property: "og:image:height", content: "630" },
      { property: "og:image:alt", content: "Logo da L.A Reparos Hidráulicos" },
      { name: "twitter:card", content: "summary_large_image" },
      { name: "twitter:title", content: TITLE },
      { name: "twitter:description", content: DESCRIPTION },
      { name: "twitter:image", content: OG_IMAGE },
      { name: "twitter:image:alt", content: "Logo da L.A Reparos Hidráulicos" },
    ],
    links: [{ rel: "canonical", href: SITE_URL }],
    scripts: [{ type: "application/ld+json", children: JSON.stringify(jsonLd) }],
  }),
  component: Index,
});

function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-[1180px] px-5 md:px-8 ${className}`}>{children}</div>;
}

function Eyebrow({ children, light = false }: { children: ReactNode; light?: boolean }) {
  return <p className={`mb-3 text-sm font-semibold tracking-wide ${light ? "text-lime" : "text-brand"}`}>{children}</p>;
}

const NAV = [
  { href: "#sobre", label: "Sobre" },
  { href: "#servicos", label: "Serviços" },
  { href: "#trabalhos", label: "Trabalhos" },
  { href: "#como-funciona", label: "Como funciona" },
  { href: "#contato", label: "Contato" },
];

function Header({ heroInView }: { heroInView: boolean }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`fixed inset-x-0 top-0 z-40 ${heroInView ? "bg-transparent" : "bg-navy/85 backdrop-blur-md"}`}>
      <Container className="flex h-16 items-center justify-between gap-3 md:h-20">
        <a href="#inicio" className="flex min-w-0 items-center gap-2 font-display text-base font-extrabold text-primary-foreground md:text-xl">
          <img src="/favicon.png" alt="" width={36} height={36} className="hidden size-8 shrink-0 rounded-md min-[380px]:block md:size-9" />
          <span className="truncate">L.A <span className="font-semibold opacity-80">Reparos Hidráulicos</span></span>
        </a>
        <nav className="hidden items-center gap-8 text-sm font-medium text-primary-foreground/80 lg:flex">
          {NAV.map((n) => (
            <a key={n.href} href={n.href} className="transition-colors hover:text-primary-foreground">{n.label}</a>
          ))}
        </nav>
        <div className="flex shrink-0 items-center gap-2">
          <WhatsAppButton className="h-11 w-11 shrink-0 px-0 sm:w-auto sm:px-5" onClick={() => setOpen(false)}>
            <span className="sr-only sm:not-sr-only">Pedir orçamento</span>
          </WhatsAppButton>
          <button
            type="button"
            onClick={() => setOpen((v) => !v)}
            aria-label={open ? "Fechar menu" : "Abrir menu"}
            aria-expanded={open}
            className="flex size-11 items-center justify-center rounded-full text-primary-foreground transition-colors hover:bg-primary-foreground/10 lg:hidden"
          >
            {open ? <XIcon aria-hidden="true" weight="light" className="size-6" /> : <ListIcon aria-hidden="true" weight="light" className="size-6" />}
          </button>
        </div>
      </Container>
      <div className={`grid transition-[grid-template-rows] duration-300 lg:hidden ${open ? "grid-rows-[1fr]" : "grid-rows-[0fr]"} ${heroInView ? "bg-navy/85 backdrop-blur-md" : ""}`}>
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
        src={heroImg}
        alt="Bancada de mármore com duas cubas pretas e metais cromados em banheiro com luz quente"
        className="absolute inset-0 size-full object-cover object-[50%_60%]"
        fetchPriority="high"
        loading="eager"
        width={1111}
        height={1415}
      />
      <div className="absolute inset-0 bg-navy/70" />
      <Container className="relative pt-16">
        <div className="max-w-2xl">
          <Eyebrow light>Monte Alegre, Camboriú</Eyebrow>
          <h1 className="text-[2.35rem] font-extrabold leading-[1.08] tracking-tight text-primary-foreground md:text-[3.4rem]">
            Assistência técnica hidráulica em Camboriú, com cuidado em cada detalhe
          </h1>
          <p className="mt-5 max-w-xl text-base text-primary-foreground/85 md:text-lg">
            Sou Leandro, da L.A Reparos Hidráulicos, em Monte Alegre, Camboriú. Faço instalação e manutenção de torneiras e louças, além dos serviços de instalação para os equipamentos da sua casa.
          </p>
          <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:items-center">
            <WhatsAppButton size="lg">Pedir orçamento</WhatsAppButton>
            <p className="flex items-center gap-2 text-sm text-primary-foreground/80">
              <StarIcon aria-hidden="true" weight="duotone" className="size-4 text-lime" /> 5,0 no Google com 14 avaliações
            </p>
          </div>
        </div>
      </Container>
    </section>
  );
}

function CredBar() {
  const items = [
    { icon: StarIcon, text: "5,0 no Google, 14 avaliações" },
    { icon: HouseIcon, text: "Atendimento no local" },
    { icon: ChatTextIcon, text: "Estimativa online" },
    { icon: CreditCardIcon, text: "Cartão, Pix e dinheiro" },
  ];
  return (
    <div className="bg-lime text-lime-foreground">
      <Container className="grid grid-cols-2 gap-x-4 gap-y-3 py-5 md:flex md:justify-between">
        {items.map(({ icon: Icon, text }) => (
          <div key={text} className="flex items-center gap-2 text-[13px] font-semibold md:text-sm">
            <Icon aria-hidden="true" weight="light" className="size-4 shrink-0" /> <span className="min-w-0">{text}</span>
          </div>
        ))}
      </Container>
    </div>
  );
}

const reviews = [
  {
    name: "Silvia Dias",
    localGuide: true,
    text: "Atendimento excelente. Estava com dificuldade pra achar assistência técnica autorizada na minha cidade para consertar meu triturador de alimentos. Em uma pesquisa no Google encontrei a L A Reparos e fiquei muito satisfeita com o serviço.",
  },
  {
    name: "Gabriela Bueno",
    localGuide: true,
    text: "Leandro é muito profissional, educado, eficiente, explica tudo direitinho e cobra um preço justo. Sempre recomendo!",
  },
  {
    name: "Alan Leal",
    localGuide: true,
    text: "Grande profissional, zeloso com os matérias organizado com suas ferramentas, e soube tirar todas as dúvidas técnicas que tive\nAlém de aplicar valores dentro do mercado\nIndico como um excelente profissional",
  },
  {
    name: "Carmen Megier",
    localGuide: false,
    text: "Excelente profissional! Trabalho muito bem feito, com cuidado e capricho! Além de ser muito simpático, gentil e educado! Nota 10, recomendo com certeza!",
  },
  {
    name: "Lídia Roberto",
    localGuide: false,
    text: "Gostei muito do atendimento. Excelente profissional, desde o primeiro contato foi muito atencioso. Executou a manutenção nas caixas acopladas dos vasos sanitários perfeitamente.",
  },
  {
    name: "Sidney Scheinkman",
    localGuide: false,
    text: "Leandro, um excelente profissional e também uma excelente pessoa. Parabéns",
  },
  {
    name: "André Moreira Cesar",
    localGuide: true,
    text: "Ótimos serviços, pontual, extremamente profissional. Recomendo",
  },
  {
    name: "Adriana Anacles",
    localGuide: true,
    text: "Excelente profissional, competente e pontual",
  },
  {
    name: "João Ribeiro",
    localGuide: false,
    text: "Excelente trabalho!",
  },
];

function Reviews() {
  const [api, setApi] = useState<CarouselApi>();
  const [selected, setSelected] = useState(0);

  useEffect(() => {
    if (!api) return;
    const updateSelected = () => setSelected(api.selectedScrollSnap());
    updateSelected();
    api.on("select", updateSelected);
    api.on("reInit", updateSelected);
    return () => {
      api.off("select", updateSelected);
      api.off("reInit", updateSelected);
    };
  }, [api]);

  return (
    <section className="bg-surface py-14 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Avaliações no Google</Eyebrow>
          <h2 id="titulo-avaliacoes" className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">
            Quem já chamou conta como foi
          </h2>
          <p className="mt-4 text-muted-foreground">Nota 5,0 com 14 avaliações. Muito obrigado a cada cliente que tirou um tempo para escrever.</p>
        </div>
        <Carousel
          aria-labelledby="titulo-avaliacoes"
          aria-roledescription="carrossel"
          className="mx-auto mt-12 max-w-2xl"
          opts={{ loop: true }}
          setApi={setApi}
        >
          <CarouselContent className="touch-pan-y">
            {reviews.map((review, index) => (
              <CarouselItem
                key={review.name}
                aria-hidden={index !== selected}
                aria-label={`${index + 1} de ${reviews.length}`}
                aria-roledescription="avaliação"
              >
                <figure className="flex h-full flex-col rounded-xl border border-border bg-card p-6 shadow-[0_1px_2px_rgb(0_0_0/0.04)]">
                  <div className="flex gap-1" role="img" aria-label="5 estrelas">
                    {[0, 1, 2, 3, 4].map((i) => (
                      <StarIcon key={i} aria-hidden="true" weight="duotone" className="size-4 text-brand" />
                    ))}
                  </div>
                  <blockquote className="mt-4 grow whitespace-pre-line text-base leading-relaxed text-foreground">
                    “{review.text}”
                  </blockquote>
                  <figcaption className="mt-6 border-t border-border pt-4">
                    <p className="font-display font-bold">{review.name}</p>
                    <p className="text-xs text-muted-foreground">
                      {review.localGuide ? "Local Guide no Google" : "avaliação no Google"}
                    </p>
                  </figcaption>
                </figure>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="mt-5 flex justify-center gap-3">
            <CarouselPrevious aria-label="Avaliação anterior" className="static size-11 translate-y-0" />
            <CarouselNext aria-label="Próxima avaliação" className="static size-11 translate-y-0" />
          </div>
          <p className="sr-only" role="status">
            Avaliação {selected + 1} de {reviews.length}
          </p>
        </Carousel>
      </Container>
    </section>
  );
}

function About() {
  const points = [
    { icon: LightbulbIcon, title: "Explico o problema", text: "Antes de mexer, mostro o que está acontecendo e respondo todas as dúvidas." },
    { icon: ShieldCheckIcon, title: "Cuido do seu material", text: "Mármore, metal dourado, cuba esculpida. Trabalho com proteção e atenção a cada peça." },
    { icon: SparkleIcon, title: "Deixo tudo em ordem", text: "Ferramenta organizada e ambiente limpo quando eu vou embora." },
  ];
  return (
    <section id="sobre" className="scroll-mt-20 bg-background py-14 md:py-24">
      <Container className="grid items-center gap-10 md:grid-cols-[5fr_7fr] md:gap-16">
        <div className="mx-auto w-full max-w-sm md:max-w-none">
          <img
            src={leandroImg}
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
          <p className="mt-3 inline-flex rounded-full bg-surface px-3 py-1 text-sm font-semibold text-brand">
            Parceiro técnico autorizado DOKA Bath Works
          </p>
          <div className="mt-5 space-y-4 text-muted-foreground">
            <p>
              Trabalho com assistência técnica hidráulica aqui em Camboriú. Sei que, quando você me chama, está deixando eu mexer em um equipamento que custou caro e que faz parte da sua casa.
            </p>
            <p>Por isso o meu jeito de trabalhar é simples: chego no horário combinado, converso com você e só depois coloco a mão na peça.</p>
          </div>
          <div className="mt-8 grid gap-5 sm:grid-cols-3">
            {points.map(({ icon: Icon, title, text }) => (
              <div key={title}>
                <Icon aria-hidden="true" weight="light" className="size-5 text-brand" />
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
            Instalação e manutenção de torneiras
          </h2>
          <p className="mt-5 text-base text-primary-foreground/85">
            Faço o atendimento no local, com instalação e manutenção de torneiras de bancada e de piso.
          </p>
          <WhatsAppButton className="mt-9">Pedir orçamento para torneiras</WhatsAppButton>
        </div>
        <div className="order-1 mx-auto w-full max-w-xs md:order-2 md:max-w-sm">
          <img
            src={torneiraBancadaImg}
            alt="Torneira cromada instalada em bancada de quartzo"
            width={845}
            height={1862}
            loading="lazy"
            className="aspect-[3/5] w-full rounded-xl object-cover object-[50%_25%]"
          />
        </div>
      </Container>
    </section>
  );
}

function Services() {
  const list = [
    {
      icon: ToiletIcon,
      title: "Louças e metais sanitários",
      text: "Instalação e manutenção de louças sanitárias (caixa acoplada, monobloco e automático) e de metais como papeleira, cabide e toalheiro.",
    },
    {
      icon: ShowerIcon,
      title: "Duchas, chuveiros e banheira de imersão",
      text: "Instalação de duchas e chuveiros a gás e elétricos e de banheira de imersão.",
    },
    {
      icon: DropIcon,
      title: "Purificadores e osmose reversa",
      text: "Instalação e manutenção de purificadores de água e de osmose reversa.",
    },
    {
      icon: ForkKnifeIcon,
      title: "Triturador de alimentos",
      text: "Instalação de triturador de alimentos.",
    },
    {
      icon: WashingMachineIcon,
      title: "Máquinas de lavar",
      text: "Instalação de máquinas de lavar roupa e louça.",
    },
    {
      icon: FlameIcon,
      title: "Cooktop e fogão a gás",
      text: "Instalação de cooktop e fogões a gás.",
    },
  ];
  return (
    <section className="bg-background py-14 md:py-24">
      <Container>
        <div className="max-w-2xl">
          <Eyebrow>Outros serviços</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">O cuidado vai além das torneiras</h2>
        </div>
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {list.map((s) => (
            <article key={s.title} className="rounded-xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
              <span className="flex size-11 items-center justify-center rounded-full bg-surface text-brand">
                <s.icon aria-hidden="true" weight="light" className="size-5" />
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
    { img: cubaImg, w: 592, h: 592, alt: "Cuba esculpida em mármore com metais em tom dourado" },
    { img: torneiraBancadaImg, w: 845, h: 1862, alt: "Misturador cromado de alavanca em bancada de quartzo" },
    { img: heroImg, w: 1111, h: 1415, alt: "Banheiro com duas cubas pretas e espelhos ovais em parede de mármore" },
    { img: cubasApoioImg, w: 1425, h: 1104, alt: "Duas cubas de apoio com torneiras cromadas e luz quente" },
    { img: torneiraImg, w: 1061, h: 1483, alt: "Detalhe de misturador cromado e ducha em bancada de mármore" },
    { img: vasoAutomaticoImg, w: 1254, h: 1254, alt: "Vaso sanitário automático branco com iluminação azul e controle remoto na parede" },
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
                src={p.img}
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
    { icon: <WhatsAppIcon className="size-5" />, title: "Chama no WhatsApp", text: "Me conta qual equipamento está com problema." },
    { icon: <CameraIcon aria-hidden="true" weight="light" className="size-5" />, title: "Manda foto ou descrição", text: "Com isso eu já passo a estimativa online." },
    { icon: <HouseIcon aria-hidden="true" weight="light" className="size-5" />, title: "Atendimento no local", text: "Vou até a sua casa e resolvo com calma e cuidado." },
    { icon: <CreditCardIcon aria-hidden="true" weight="light" className="size-5" />, title: "Pagamento fácil", text: "No cartão, Pix ou dinheiro." },
  ];
  return (
    <section id="como-funciona" className="scroll-mt-20 bg-background py-14 md:py-24">
      <Container>
        <div className="mx-auto max-w-2xl text-center">
          <Eyebrow>Como funciona</Eyebrow>
          <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">Do primeiro oi ao problema resolvido</h2>
        </div>
        <ol className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map(({ icon, title, text }, i) => (
            <li key={title} className="rounded-xl border border-border bg-card p-6 transition-transform duration-300 hover:-translate-y-1">
              <div className="flex items-center justify-between">
                <span className="flex size-11 items-center justify-center rounded-full bg-brand text-primary-foreground">
                  {icon}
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
  useEffect(() => {
    const section = document.getElementById("contato");
    const nameInput = section?.querySelector<HTMLInputElement>('input[name="name"]');
    if (!section || !nameInput) return;

    let focusTimer: number | undefined;

    const stopWaiting = () => {
      window.clearTimeout(focusTimer);
      document.removeEventListener("scroll", scheduleFocus);
      document.removeEventListener("scrollend", handleScrollEnd);
    };

    const focusName = () => {
      stopWaiting();
      if (window.location.hash !== "#contato") return;

      const { top, bottom } = section.getBoundingClientRect();
      if (top >= window.innerHeight || bottom <= 0) return;

      nameInput.scrollIntoView({ block: "nearest", behavior: "instant" });
      nameInput.focus({ preventScroll: true });
    };

    const scheduleFocus = () => {
      window.clearTimeout(focusTimer);
      // Also covers browsers without scrollend and clicks that need no scrolling.
      focusTimer = window.setTimeout(focusName, 150);
    };

    const handleScrollEnd = () => {
      const anchorOffset = Number.parseFloat(window.getComputedStyle(section).scrollMarginTop);
      // A previous scroll may finish before the anchor has started moving into view.
      if (Math.abs(section.getBoundingClientRect().top - anchorOffset) < 2) focusName();
    };

    function handleContactClick(event: MouseEvent) {
      if (event.defaultPrevented || event.button !== 0 || event.altKey || event.ctrlKey || event.metaKey || event.shiftKey) return;
      if (!(event.target instanceof Element) || !event.target.closest('a[href="#contato"]')) return;

      stopWaiting();
      document.addEventListener("scroll", scheduleFocus, { passive: true });
      document.addEventListener("scrollend", handleScrollEnd);
      scheduleFocus();
    }

    document.addEventListener("click", handleContactClick);
    return () => {
      document.removeEventListener("click", handleContactClick);
      stopWaiting();
    };
  }, []);

  return (
    <section id="contato" className="scroll-mt-20 bg-surface py-14 md:py-24">
      <Container>
        <div className="grid items-center gap-8 rounded-2xl bg-brand p-6 text-primary-foreground sm:p-8 md:grid-cols-2 md:p-10 lg:grid-cols-[3fr_2fr] lg:p-14">
          <div>
            <h2 className="text-3xl font-extrabold leading-tight tracking-tight md:text-[2.25rem]">Vamos resolver isso juntos?</h2>
            <p className="mt-4 max-w-lg text-primary-foreground/85">
              Me chama no WhatsApp, conta o que está acontecendo e eu respondo com a estimativa. Obrigado pela confiança.
            </p>
            <p className="mt-6 flex items-center gap-2 text-sm font-medium">
              <MapPinIcon aria-hidden="true" weight="light" className="size-4 text-lime" /> Monte Alegre, Camboriú, SC
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-3">
              <WhatsAppButton size="lg">Pedir orçamento</WhatsAppButton>
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram do Leandro"
                className="flex size-12 shrink-0 items-center justify-center rounded-full border border-primary-foreground/30 transition-colors hover:bg-primary-foreground/10"
              >
                <InstagramIcon className="size-5" />
              </a>
            </div>
          </div>
          <div className="min-w-0 rounded-xl bg-card p-4 text-card-foreground sm:p-6">
            <WhatsAppForm />
          </div>
        </div>
      </Container>
    </section>
  );
}

function Footer() {
  return (
    <footer className="bg-navy pt-10 pb-[calc(7rem_+_env(safe-area-inset-bottom))] text-primary-foreground md:pb-10">
      <Container className="grid grid-cols-2 gap-x-6 gap-y-8 md:grid-cols-[2fr_1fr_1fr]">
        <div className="col-span-2 md:col-span-1">
          <p className="font-display text-lg font-extrabold">L.A Reparos Hidráulicos</p>
          <address className="mt-1 text-sm not-italic text-primary-foreground/60">
            Monte Alegre, Camboriú, SC
            <a href={PHONE_URL} className="mt-2 block transition-colors hover:text-primary-foreground">+55 (47) 99761-8560</a>
          </address>
        </div>
        <nav aria-labelledby="footer-navigation">
          <h2 id="footer-navigation" className="font-display text-sm font-bold">Navegação</h2>
          <ul className="mt-4 space-y-3 text-sm text-primary-foreground/80">
            {NAV.map(({ href, label }) => (
              <li key={href}>
                <a href={href} className="transition-colors hover:text-primary-foreground">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div>
          <h2 className="font-display text-sm font-bold">Contato</h2>
          <div className="mt-4 flex gap-3">
            <a href="#contato" aria-label="Pedir orçamento pelo WhatsApp" className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20">
              <WhatsAppIcon className="size-5" />
            </a>
            <a href={INSTAGRAM_URL} target="_blank" rel="noopener noreferrer" aria-label="Instagram" className="flex size-10 items-center justify-center rounded-full bg-primary-foreground/10 transition-colors hover:bg-primary-foreground/20">
              <InstagramIcon className="size-5" />
            </a>
          </div>
        </div>
      </Container>
      <Container>
        <p className="mt-8 border-t border-primary-foreground/10 pt-6 text-xs text-primary-foreground/50">© {new Date().getFullYear()} L.A Reparos Hidráulicos</p>
      </Container>
    </footer>
  );
}

function Index() {
  const [heroInView, setHeroInView] = useState(true);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero || typeof IntersectionObserver === "undefined") return;

    const observer = new IntersectionObserver(([entry]) => setHeroInView(entry?.isIntersecting ?? true), {
      threshold: 0,
    });
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <>
      <Header heroInView={heroInView} />
      <main>
        <Hero />
        <Reviews />
        <CredBar />
        <About />
        <Disposer />
        <Services />
        <Gallery />
        <Steps />
        <Contact />
      </main>
      <Footer />
      <FloatingWhatsApp visible={!heroInView} />
    </>
  );
}
