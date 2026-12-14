import Image from "next/image";
import Link from "next/link";
import { ArrowDown, ArrowDownRight, ArrowUpRight, MessagesSquare, UsersRound, Workflow } from "lucide-react";
import heroImage from "@/assets/hero-robot-cutout.webp";
import problemImage from "@/assets/problem.webp";
import processImage from "@/assets/process.webp";
import solutionImage from "@/assets/solution.webp";
import talosLogo from "@/assets/talos-ai-logo-primary-black-cropped.png";
import { dictionaries, type Dictionary } from "@/i18n/content";
import { localeHtmlLang, localeLabels, localeNames, localePath, locales, type Locale } from "@/i18n/locales";
import { BookingCta } from "./booking-cta";
import { BookingViewBeacon } from "./booking-view-beacon";
import { BookingPanel } from "./booking-panel";
import { LegalFooter } from "./legal-footer";
import { ScrollMotion } from "./scroll-motion";

const services = [
  { id: "leads", Icon: UsersRound },
  { id: "support", Icon: MessagesSquare },
  { id: "workflows", Icon: Workflow },
] as const;

export function LocalizedHome({ locale }: { locale: Locale }) {
  const t = dictionaries[locale];

  return (
    <>
      <a className="sr-only focus-visible:not-sr-only focus-visible:fixed focus-visible:top-4 focus-visible:left-4 focus-visible:z-40 focus-visible:bg-surface focus-visible:p-3" href="#main-content">
        {t.a11y.skipToContent}
      </a>
      <ScrollMotion />
      <Header locale={locale} t={t} />
      <main id="main-content" className="overflow-x-clip">
        <section id="top" className="hero">
          <div className="hero-copy">
            <p className="kicker">{t.hero.kicker}</p>
            <h1>
              {t.hero.lines[0]}<br />
              {t.hero.lines[1]}<br />
              <span className="text-accent">{t.hero.lines[2]}</span>
            </h1>
            <p className="max-w-[46ch] text-lead text-ink-soft">{t.hero.subtitle}</p>
            <div className="hero-actions">
              <BookingCta className="button" event="booking_cta_click" href="#booking-request" locale={locale} placement="hero">
                {t.nav.bookAudit} <ArrowUpRight size={19} aria-hidden />
              </BookingCta>
              <a className="button button-outline" href="#solution">
                {t.nav.inspect} <ArrowDown size={18} aria-hidden />
              </a>
            </div>
          </div>
          <Portrait alt={t.hero.imageAlt} />
        </section>

        <ul className="service-index">
          {services.map(({ id, Icon }, i) => (
            <li key={id}>
              <a href={`#${id}`}>
                <Icon className="text-accent" size={28} strokeWidth={1.6} aria-hidden />
                {t.solution.blocks[i][0]}
                <ArrowDownRight className="ml-auto text-ink-soft" size={20} aria-hidden />
              </a>
            </li>
          ))}
        </ul>

        <section id="problem" className="section split">
          <div className="problem-visual" data-reveal>
            <Image data-stretch src={problemImage} alt={t.problem.imageAlt} sizes="(min-width: 900px) 36vw, 75vw" />
          </div>
          <div data-reveal>
            <SectionHeading section={t.problem} />
            <ul className="mt-9">
              {t.problem.points.map((point, index) => (
                <li key={point} className="numbered-row text-lead">
                  <span className="step-number" aria-hidden>0{index + 1}</span>
                  {point}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="solution" className="section solutions">
          <div className="solution-heading" data-reveal>
            <SectionHeading section={t.solution} />
            <Image data-stretch src={solutionImage} alt={t.solution.imageAlt} sizes="(min-width: 900px) 40vw, 65vw" />
          </div>
          <ul className="grid gap-4 md:grid-cols-3">
            {services.map(({ id, Icon }, i) => {
              const [title, body] = t.solution.blocks[i];
              return (
                <li key={id} id={id} className="service-card" data-reveal>
                  <Icon className="text-accent" size={34} strokeWidth={1.5} aria-hidden />
                  <h3 className="mt-10 text-h3 font-medium">{title}</h3>
                  <p className="mt-4 leading-relaxed text-ink-soft">{body}</p>
                </li>
              );
            })}
          </ul>
        </section>

        <section id="process" className="section split">
          <div data-reveal>
            <SectionHeading section={t.process} />
            <div className="process-visual">
              <Image data-stretch src={processImage} alt={t.process.imageAlt} sizes="(min-width: 900px) 35vw, 75vw" />
            </div>
          </div>
          <ol>
            {t.process.cards.map(([step, title, text]) => (
              <li key={step} className="numbered-row" data-reveal>
                <span className="step-number">{step}</span>
                <div>
                  <h3 className="text-h3 font-medium">{title}</h3>
                  <p className="mt-2 leading-relaxed text-ink-soft">{text}</p>
                </div>
              </li>
            ))}
          </ol>
        </section>

        <section id="booking-request" className="section surface-invert bg-invert text-on-invert">
          <BookingViewBeacon locale={locale} />
          <BookingPanel copy={t.cta} locale={locale} />
        </section>
      </main>
      <LegalFooter locale={locale} />
    </>
  );
}

function Portrait({ alt }: { alt: string }) {
  return (
    <div className="portrait">
      <svg className="dial" viewBox="0 0 600 600" fill="none" stroke="currentColor" aria-hidden>
        <circle cx="300" cy="300" r="250" fill="currentColor" stroke="none" />
        <circle cx="300" cy="300" r="266" opacity=".32" />
        <circle cx="300" cy="300" r="285" strokeWidth="6" strokeDasharray="1 8.95" opacity=".55" />
        <path d="M300 4v25M300 571v25M4 300h25M571 300h25M70 70h16m-8-8v16M514 70h16m-8-8v16M70 530h16m-8-8v16M514 530h16m-8-8v16" />
        <g className="orbit">
          <path d="M34 300a266 266 0 0 1 78-188M566 300a266 266 0 0 1-78 188" strokeWidth="2" />
          <circle cx="112" cy="112" r="5" fill="currentColor" />
          <circle cx="488" cy="488" r="5" fill="currentColor" />
        </g>
      </svg>
      <Image data-stretch src={heroImage} alt={alt} preload sizes="(min-width: 1600px) 700px, (min-width: 900px) 46vw, 95vw" />
    </div>
  );
}

function SectionHeading({ section }: { section: { kicker: string; title: string } }) {
  return (
    <div>
      <p className="kicker">{section.kicker}</p>
      <h2 className="section-title">{section.title}</h2>
    </div>
  );
}

function Header({ locale, t }: { locale: Locale; t: Dictionary }) {
  return (
    <header className="site-header">
      <a href="#top" className="shrink-0">
        <Image src={talosLogo} alt="Talos AI" className="wordmark" loading="eager" sizes="104px" />
      </a>
      <nav className="primary-nav" aria-label={t.a11y.primaryNav}>
        <a href="#problem">{t.nav.problem}</a>
        <a href="#solution">{t.nav.solution}</a>
        <a href="#process">{t.nav.process}</a>
      </nav>
      <div className="header-actions">
        <LocaleSwitcher current={locale} label={t.a11y.languageNav} />
        <BookingCta className="button" event="booking_cta_click" href="#booking-request" locale={locale} placement="header">
          {t.nav.book} <ArrowUpRight size={17} aria-hidden />
        </BookingCta>
      </div>
    </header>
  );
}

export function LocaleSwitcher({ current, label, path = "" }: { current: Locale; label?: string; path?: string }) {
  const Wrapper = label ? "nav" : "div";

  return (
    <Wrapper className="languages" aria-label={label}>
      {locales.map((item) => (
        <Link
          key={item}
          aria-current={item === current ? "page" : undefined}
          aria-label={localeNames[item]}
          href={localePath(item, path)}
          hrefLang={localeHtmlLang[item]}
          lang={localeHtmlLang[item]}
          prefetch={false}
        >
          {localeLabels[item]}
        </Link>
      ))}
    </Wrapper>
  );
}
