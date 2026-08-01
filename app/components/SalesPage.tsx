"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import { salesConfig, trackedQueryParams } from "../../lib/sales-config";

type IconName =
  | "arrow"
  | "book"
  | "briefcase"
  | "check"
  | "clock"
  | "file"
  | "lock"
  | "play"
  | "search"
  | "shield"
  | "spark"
  | "target";

function Icon({ name }: { name: IconName }) {
  const labels: Record<IconName, string> = {
    arrow: "→",
    book: "▤",
    briefcase: "▣",
    check: "✓",
    clock: "◷",
    file: "CV",
    lock: "⌑",
    play: "▶",
    search: "◎",
    shield: "◇",
    spark: "✦",
    target: "⊙",
  };

  return (
    <span className={`icon icon--${name}`} aria-hidden="true">
      {labels[name]}
    </span>
  );
}

function Section({
  children,
  className = "",
  id,
  labelledBy,
}: {
  children: React.ReactNode;
  className?: string;
  id?: string;
  labelledBy?: string;
}) {
  return (
    <section className={`section ${className}`} id={id} aria-labelledby={labelledBy}>
      {children}
    </section>
  );
}

function CheckoutButton({
  children,
  className = "",
  location,
}: {
  children: React.ReactNode;
  className?: string;
  location: string;
}) {
  function trackCheckout(event: React.MouseEvent<HTMLAnchorElement>) {
    const checkout = new URL(salesConfig.product.checkoutUrl, window.location.origin);
    const current = new URLSearchParams(window.location.search);
    trackedQueryParams.forEach((param) => {
      const value = current.get(param);
      if (value) checkout.searchParams.set(param, value);
    });
    event.currentTarget.href = checkout.toString();
    const payload = {
      event: "begin_checkout",
      product: salesConfig.product.name,
      value: salesConfig.product.price,
      currency: "BRL",
      location,
    };
    window.dataLayer?.push(payload);
    window.gtag?.("event", "begin_checkout", payload);
    window.fbq?.("track", "InitiateCheckout", {
      content_name: salesConfig.product.name,
      value: salesConfig.product.price,
      currency: "BRL",
    });
  }

  return (
    <a
      className={`button ${className}`}
      href={salesConfig.product.checkoutUrl}
      onClick={trackCheckout}
      data-checkout-location={location}
    >
      <span>{children}</span>
      <Icon name="arrow" />
    </a>
  );
}

function ProductMockup({ priority = false }: { priority?: boolean }) {
  return (
    <div className="product-mockup">
      <div className="mockup-glow" aria-hidden="true" />
      <div className="book">
        <span className="book-spine" aria-hidden="true" />
        <Image
          src="/capa.png"
          alt="Capa do Método Emprego Rápido, de Carolina Moura"
          width={628}
          height={842}
          priority={priority}
          unoptimized
          sizes="(max-width: 767px) 62vw, 390px"
        />
      </div>
      <div className="phone" aria-hidden="true">
        <span />
        <Image src="/assets/metodo-summary.webp" alt="" fill unoptimized sizes="145px" />
      </div>
    </div>
  );
}

function PromoBar() {
  const date = useMemo(
    () =>
      new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        day: "2-digit",
        month: "long",
      }).format(new Date()),
    [],
  );

  return (
    <div className="promo-bar" role="status">
      <span>Condição especial disponível hoje</span>
      <span aria-hidden="true">—</span>
      <strong>{date}</strong>
    </div>
  );
}

function HeroSection() {
  const benefits = [
    ["file", "Currículo mais profissional"],
    ["target", "Candidaturas mais estratégicas"],
    ["briefcase", "Orientações práticas e organizadas"],
    ["check", "Acesso digital e imediato"],
  ] as const;

  return (
    <section className="hero" id="inicio" aria-labelledby="hero-title">
      <div className="hero-shape hero-shape--one" aria-hidden="true" />
      <div className="hero-shape hero-shape--two" aria-hidden="true" />
      <div className="shell hero-grid">
        <div className="hero-copy">
          <p className="hero-badge">
            <Icon name="spark" /> Método prático para acelerar sua busca profissional
          </p>
          <h1 id="hero-title">
            Pare de enviar currículos no escuro e comece a{" "}
            <span>buscar emprego</span> <mark>com estratégia</mark>
          </h1>
          <p className="hero-lead">{salesConfig.product.promise}</p>
          <div className="hero-mobile-product">
            <ProductMockup priority />
          </div>
          <ul className="hero-benefits" aria-label="Benefícios do material">
            {benefits.map(([icon, text]) => (
              <li key={text}>
                <Icon name={icon} />
                {text}
              </li>
            ))}
          </ul>
          <CheckoutButton className="button--primary button--hero" location="hero">
            Quero acelerar minha busca por emprego
          </CheckoutButton>
          <p className="security-line">
            <Icon name="lock" /> Compra segura <span>•</span> Produto digital <span>•</span>{" "}
            Acesso após a confirmação
          </p>
        </div>
        <div className="hero-desktop-product">
          <ProductMockup priority />
        </div>
      </div>
    </section>
  );
}

function ProductVideo() {
  return (
    <Section className="video-section" id="demonstracao" labelledBy="video-title">
      <div className="shell compact-shell">
        <div className="section-heading centered reveal">
          <p className="eyebrow">Conheça o material</p>
          <h2 id="video-title">Veja como o Emprego Rápido pode ajudar você</h2>
          <p>
            Uma visão clara do conteúdo criado para tornar sua busca mais organizada e
            profissional.
          </p>
        </div>
        {/* Substitua este card por um <video> quando houver um arquivo real da demonstração. */}
        <div className="video-placeholder reveal" aria-label="Prévia visual do Emprego Rápido">
          <Image
            src="/og.png"
            alt="Prévia do Método Emprego Rápido em diferentes dispositivos"
            width={1731}
            height={909}
            loading="lazy"
            unoptimized
            sizes="(max-width: 767px) 92vw, 900px"
          />
          <span className="play-button" aria-hidden="true">
            <Icon name="play" />
          </span>
          <span className="video-note">Prévia do material</span>
        </div>
      </div>
    </Section>
  );
}

function WhatYouReceive() {
  return (
    <Section className="receive-section" id="conteudo-do-produto" labelledBy="receive-title">
      <div className="shell">
        <div className="section-heading centered reveal">
          <p className="eyebrow">Conteúdo prático</p>
          <h2 id="receive-title">O que você vai receber</h2>
          <p>Recursos práticos para tornar sua busca por emprego mais organizada e profissional.</p>
        </div>
        <div className="receive-grid">
          <article className="receive-card receive-card--primary reveal">
            <div className="receive-visual">
              <Image
                src="/assets/metodo-cover.webp"
                alt="Capa interna do guia Emprego Rápido"
                width={800}
                height={1000}
                loading="lazy"
                unoptimized
                sizes="(max-width: 767px) 78vw, 390px"
              />
            </div>
            <div className="receive-copy">
              <span className="card-number">01</span>
              <p className="eyebrow">Conteúdo principal</p>
              <h3>Método Emprego Rápido</h3>
              <p>
                Um guia de {salesConfig.product.pages} páginas para orientar sua jornada da
                definição do objetivo profissional à preparação para entrevistas.
              </p>
              <ul className="check-list">
                {salesConfig.contents.map((item) => (
                  <li key={item}>
                    <Icon name="check" />
                    {item}
                  </li>
                ))}
              </ul>
              <div className="format-row">
                <span>
                  <Icon name="book" /> {salesConfig.product.format}
                </span>
                <span>
                  <Icon name="check" /> {salesConfig.product.devices}
                </span>
              </div>
            </div>
          </article>

          <article className="receive-card receive-card--tools reveal">
            <div>
              <span className="card-number">02</span>
              <p className="eyebrow">Ferramentas e materiais práticos</p>
              <h3>Orientação para aplicar em cada etapa</h3>
              <p>
                O conteúdo reúne os recursos complementares já incluídos no Método, sem
                complicar sua rotina.
              </p>
            </div>
            <div className="tools-list">
              {salesConfig.practicalResources.map((item, index) => (
                <article key={item.title}>
                  <span>{String(index + 1).padStart(2, "0")}</span>
                  <div>
                    <h4>{item.title}</h4>
                    <p>{item.description}</p>
                  </div>
                </article>
              ))}
            </div>
            <p className="access-note">
              <Icon name="check" /> {salesConfig.product.access}.
            </p>
          </article>
        </div>
      </div>
    </Section>
  );
}

function BonusSection() {
  if (!salesConfig.bonuses.length) return null;

  return (
    <Section className="bonus-section" id="bonus" labelledBy="bonus-title">
      <div className="shell">
        <div className="section-heading centered section-heading--light">
          <p className="eyebrow eyebrow--light">Incluídos na oferta</p>
          <h2 id="bonus-title">Receba bônus especiais sem pagar a mais</h2>
          <p>Recursos complementares para fortalecer ainda mais sua preparação profissional.</p>
        </div>
      </div>
    </Section>
  );
}

function Countdown() {
  const endAt = salesConfig.campaignEndAt;
  const [remaining, setRemaining] = useState<number | null>(null);

  useEffect(() => {
    if (!endAt) return;
    const update = () => setRemaining(Math.max(0, new Date(endAt).getTime() - Date.now()));
    update();
    const timer = window.setInterval(update, 1000);
    return () => window.clearInterval(timer);
  }, [endAt]);

  if (!endAt || remaining === null) return null;
  if (remaining <= 0) {
    return <div className="countdown countdown--ended">Esta condição especial foi encerrada.</div>;
  }

  const hours = Math.floor(remaining / 3_600_000);
  const minutes = Math.floor((remaining % 3_600_000) / 60_000);
  const seconds = Math.floor((remaining % 60_000) / 1000);

  return (
    <div className="countdown" role="timer" aria-live="off">
      <strong>Condição especial termina em:</strong>
      <div>
        <span>{String(hours).padStart(2, "0")}<small>horas</small></span>
        <b>:</b>
        <span>{String(minutes).padStart(2, "0")}<small>min</small></span>
        <b>:</b>
        <span>{String(seconds).padStart(2, "0")}<small>seg</small></span>
      </div>
    </div>
  );
}

function SocialProofBadge() {
  const count = salesConfig.customersCount;
  return (
    <div className="social-proof reveal">
      <Icon name="target" />
      <p>
        {count
          ? `Mais de ${count.toLocaleString("pt-BR")} pessoas já acessaram o método.`
          : "Desenvolvido para quem precisa voltar ao mercado de trabalho com mais clareza."}
      </p>
    </div>
  );
}

function PricingCard() {
  const included = [
    `Método Emprego Rápido com ${salesConfig.product.pages} páginas`,
    "Estratégias para currículo e ATS",
    "LinkedIn e plataformas de emprego",
    "Preparação para entrevistas",
    "Exercícios práticos",
    salesConfig.product.access,
  ];

  return (
    <article className="pricing-card reveal">
      <div className="pricing-head">
        <div>
          <span className="pricing-kicker">Oferta única</span>
          <h3>{salesConfig.product.name}</h3>
          <p>Seu guia prático de recolocação profissional.</p>
        </div>
        <span className="pricing-tag">Acesso imediato</span>
      </div>
      <div className="pricing-body">
        <div className="pricing-included">
          <h4>Você recebe:</h4>
          {included.map((item) => (
            <span key={item}>
              <Icon name="check" /> {item}
            </span>
          ))}
        </div>
        <div className="pricing-buy">
          <span className="old-price">De {salesConfig.product.originalPriceLabel}</span>
          <span className="price-label">por apenas</span>
          <strong className="offer-price">{salesConfig.product.priceLabel}</strong>
          <p>{salesConfig.product.installments}.</p>
          <CheckoutButton className="button--primary" location="offer">
            Quero começar agora
          </CheckoutButton>
          <small>
            <Icon name="lock" /> Produto digital • Compra segura • Garantia de{" "}
            {salesConfig.guarantee.days} dias
          </small>
          <div className="payment-row" aria-label="Formas de pagamento">
            {salesConfig.product.paymentMethods.map((method) => (
              <span key={method}>{method}</span>
            ))}
          </div>
        </div>
      </div>
    </article>
  );
}

function OfferSection() {
  return (
    <Section className="offer-section" id="oferta" labelledBy="offer-title">
      <div className="shell">
        <SocialProofBadge />
        <div className="section-heading centered reveal">
          <p className="eyebrow">Um próximo passo possível</p>
          <h2 id="offer-title">Escolha a melhor opção para você</h2>
          <p>Comece agora a construir uma busca profissional mais estratégica.</p>
        </div>
        <PricingCard />
      </div>
    </Section>
  );
}

function Testimonials() {
  if (!salesConfig.testimonials.length) return null;

  return (
    <Section className="testimonials-section" id="depoimentos">
      <div className="shell">
        <h2>Histórias de quem decidiu mudar sua busca profissional</h2>
      </div>
    </Section>
  );
}

function GuaranteeSection() {
  return (
    <Section className="guarantee-section" id="garantia" labelledBy="guarantee-title">
      <div className="shell guarantee-card reveal">
        <div className="guarantee-icon">
          <Icon name="shield" />
          <span>{salesConfig.guarantee.days} dias</span>
        </div>
        <div>
          <p className="eyebrow">Garantia da oferta</p>
          <h2 id="guarantee-title">{salesConfig.guarantee.title}</h2>
          <p>{salesConfig.guarantee.description}</p>
          <CheckoutButton className="button--primary button--inline" location="guarantee">
            Quero acessar com segurança
          </CheckoutButton>
        </div>
      </div>
    </Section>
  );
}

function CreatorSection() {
  const creator = salesConfig.creator;
  if (!creator.name || !creator.bio) return null;

  return (
    <Section className="creator-section" id="criadora" labelledBy="creator-title">
      <div className="shell creator-grid">
        <div className="creator-photo reveal">
          <Image
            src={creator.photo}
            alt={`${creator.name}, ${creator.role} e criadora do Emprego Rápido`}
            fill
            loading="lazy"
            unoptimized
            sizes="(max-width: 767px) 88vw, 430px"
          />
          <span>{creator.name}</span>
        </div>
        <div className="creator-copy reveal">
          <p className="eyebrow eyebrow--light">Quem criou o material</p>
          <h2 id="creator-title">Experiência de quem conhece os dois lados da seleção</h2>
          <div className="creator-credentials">
            <strong>{creator.name}</strong>
            <span>{creator.role}</span>
            {creator.credentials.map((item) => (
              <span key={item}>{item}</span>
            ))}
          </div>
          <p>{creator.bio}</p>
          <blockquote>“{creator.quote}”</blockquote>
          <CheckoutButton className="button--light button--inline" location="creator">
            Quero começar minha mudança
          </CheckoutButton>
        </div>
      </div>
    </Section>
  );
}

function FAQAccordion() {
  const [open, setOpen] = useState(0);

  return (
    <div className="faq-list">
      {salesConfig.faq.map((item, index) => {
        const expanded = open === index;
        const answerId = `faq-answer-${index}`;
        return (
          <article className={`faq-item ${expanded ? "is-open" : ""}`} key={item.question}>
            <h3>
              <button
                type="button"
                aria-expanded={expanded}
                aria-controls={answerId}
                onClick={() => setOpen(expanded ? -1 : index)}
              >
                <span>{item.question}</span>
                <span className="faq-plus" aria-hidden="true">
                  {expanded ? "−" : "+"}
                </span>
              </button>
            </h3>
            <div id={answerId} className="faq-answer" role="region" hidden={!expanded}>
              <p>{item.answer}</p>
            </div>
          </article>
        );
      })}
    </div>
  );
}

function FAQSection() {
  return (
    <Section className="faq-section" id="faq" labelledBy="faq-title">
      <div className="shell faq-grid">
        <div className="section-heading reveal">
          <p className="eyebrow">Perguntas frequentes</p>
          <h2 id="faq-title">Tudo o que você precisa saber antes de começar</h2>
          <p>Respostas diretas para você fazer uma escolha tranquila.</p>
        </div>
        <div className="reveal">
          <FAQAccordion />
        </div>
      </div>
    </Section>
  );
}

function FinalCTA() {
  return (
    <section className="final-cta" id="final" aria-labelledby="final-title">
      <div className="shell final-grid">
        <div>
          <p className="eyebrow eyebrow--gold">Seu próximo passo</p>
          <h2 id="final-title">
            Sua próxima oportunidade pode começar com uma busca mais estratégica
          </h2>
          <p>
            Organize sua apresentação profissional, melhore suas candidaturas e dê o
            próximo passo com mais clareza.
          </p>
        </div>
        <div className="final-action">
          <span>{salesConfig.product.name}</span>
          <strong>{salesConfig.product.priceLabel}</strong>
          <CheckoutButton className="button--light" location="final">
            Quero acessar o Emprego Rápido
          </CheckoutButton>
          <small>Produto digital • Compra segura • Acesso após a confirmação</small>
        </div>
      </div>
    </section>
  );
}

function Footer() {
  const year = useMemo(() => new Date().getFullYear(), []);
  const legalLinks = [
    ["Termos de uso", salesConfig.legal.termsUrl],
    ["Política de privacidade", salesConfig.legal.privacyUrl],
    ["Política de reembolso", salesConfig.legal.refundUrl],
  ].filter((item): item is [string, string] => Boolean(item[1]));

  return (
    <footer className="footer">
      <div className="shell footer-grid">
        <div>
          <strong className="footer-brand">{salesConfig.product.name}</strong>
          <p>por {salesConfig.creator.name}</p>
        </div>
        {legalLinks.length > 0 && (
          <nav aria-label="Links legais">
            {legalLinks.map(([label, href]) => (
              <a href={href} key={label}>{label}</a>
            ))}
          </nav>
        )}
        <div className="footer-notes">
          <p>© {year}. Produto digital de orientação profissional.</p>
          <p>Nenhuma contratação ou resultado profissional é garantido.</p>
          {salesConfig.legal.support && <p>Suporte: {salesConfig.legal.support}</p>}
          {salesConfig.legal.businessInfo && <p>{salesConfig.legal.businessInfo}</p>}
        </div>
      </div>
    </footer>
  );
}

function StickyMobileCTA() {
  const [visible, setVisible] = useState(false);
  const [dismissed, setDismissed] = useState(false);

  useEffect(() => {
    const hero = document.getElementById("inicio");
    if (!hero) return;
    const observer = new IntersectionObserver(
      ([entry]) => setVisible(!entry.isIntersecting),
      { threshold: 0.04 },
    );
    observer.observe(hero);
    return () => observer.disconnect();
  }, []);

  return (
    <aside
      className={`sticky-cta ${visible && !dismissed ? "is-visible" : ""}`}
      aria-hidden={!visible || dismissed}
    >
      <button
        className="sticky-close"
        type="button"
        onClick={() => setDismissed(true)}
        aria-label="Fechar oferta fixa"
      >
        ×
      </button>
      <CheckoutButton className="button--primary button--small" location="sticky_mobile">
        Quero começar agora
      </CheckoutButton>
    </aside>
  );
}

function RevealInitializer() {
  useEffect(() => {
    const nodes = Array.from(document.querySelectorAll<HTMLElement>(".reveal"));
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      nodes.forEach((node) => node.classList.add("is-visible"));
      return;
    }
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add("is-visible");
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.12 },
    );
    nodes.forEach((node) => observer.observe(node));
    return () => observer.disconnect();
  }, []);
  return null;
}

export function SalesPage() {
  useEffect(() => {
    const payload = { event: "page_view", page_title: salesConfig.product.name };
    window.dataLayer?.push(payload);
    window.gtag?.("event", "page_view", payload);
  }, []);

  return (
    <>
      <RevealInitializer />
      <a className="skip-link" href="#conteudo">Pular para o conteúdo</a>
      <PromoBar />
      <main id="conteudo">
        <HeroSection />
        <ProductVideo />
        <WhatYouReceive />
        <BonusSection />
        <Countdown />
        <OfferSection />
        <Testimonials />
        <GuaranteeSection />
        <CreatorSection />
        <FAQSection />
        <FinalCTA />
      </main>
      <Footer />
      <StickyMobileCTA />
    </>
  );
}
