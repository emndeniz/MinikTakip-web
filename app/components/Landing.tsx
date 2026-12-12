import Image from "next/image";
import type { LandingContent } from "@/lib/landing-content";
import Icon from "./Icons";
import ThemeToggle from "./ThemeToggle";

function AppleMark() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="currentColor" aria-hidden="true">
      <path d="M16.4 12.6c0-2.3 1.9-3.4 2-3.5-1.1-1.6-2.8-1.8-3.4-1.8-1.4-.1-2.8.9-3.5.9-.7 0-1.8-.8-3-.8-1.5 0-3 .9-3.8 2.3-1.6 2.8-.4 7 1.2 9.3.8 1.1 1.700 2.400 2.900 2.300 1.100 0 1.600-.7 3-.7s1.800.7 3 .7c1.200 0 2-1.100 2.800-2.200.9-1.300 1.200-2.500 1.300-2.600-.1 0-2.500-1-2.500-3.900zM14.200 5.800c.6-.8 1.100-1.800.9-2.800-.9 0-2 .6-2.600 1.400-.6.700-1.100 1.700-.9 2.700 1 .1 2-.5 2.600-1.300z" />
    </svg>
  );
}

export default function Landing({ c }: { c: LandingContent }) {
  return (
    <div lang={c.lang} className="lp">
      <header className="lp-header">
        <a className="lp-brand" href={c.homeHref}>
          <Image src="/app-icon.png" alt="" width={36} height={36} className="lp-brand-icon" />
          <span>{c.appName}</span>
        </a>
        <div className="lp-header-actions">
          <ThemeToggle label={c.themeLabel} />
          <a className="lp-switch" href={c.switchHref} aria-label={c.switchAria} hrefLang={c.lang === "tr" ? "en" : "tr"}>
            {c.switchLabel}
          </a>
        </div>
      </header>

      <main>
        <section className="lp-hero">
          <div className="lp-hero-text">
            <p className="lp-badge">{c.hero.badge}</p>
            <h1>{c.hero.title}</h1>
            <p className="lp-lead">{c.hero.lead}</p>
            <div className="lp-actions">
              <a className="lp-store" href={c.storeHref} rel="noopener">
                <AppleMark />
                <span>{c.hero.storeButton}</span>
              </a>
              <span className="lp-note">{c.hero.androidNote}</span>
            </div>
            <div className="lp-qr">
              <Image src="/qr-get.svg" alt={c.hero.qrAlt} width={104} height={104} unoptimized className="lp-qr-img" />
              <p>{c.hero.qrText}</p>
            </div>
          </div>
          <div className="lp-hero-art" aria-hidden="true">
            <div className="lp-art-card">
              <Image src="/app-icon.png" alt="" width={168} height={168} priority className="lp-art-icon" />
            </div>
            {c.features.items.slice(0, 3).map((f, i) => (
              <span key={f.title} className={`lp-chip lp-chip-${i + 1}`}>
                {f.title}
              </span>
            ))}
          </div>
        </section>

        <section className="lp-section" aria-labelledby="stages">
          <h2 id="stages">{c.stages.title}</h2>
          <p className="lp-sub">{c.stages.lead}</p>
          <div className="lp-stages">
            <div className="lp-stage">
              <h3>{c.stages.pregnancy.title}</h3>
              <ul>
                {c.stages.pregnancy.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
            <div className="lp-stage">
              <h3>{c.stages.postpartum.title}</h3>
              <ul>
                {c.stages.postpartum.items.map((t) => (
                  <li key={t}>{t}</li>
                ))}
              </ul>
            </div>
          </div>
        </section>

        <section className="lp-section" aria-labelledby="features">
          <h2 id="features">{c.features.title}</h2>
          <div className="lp-grid">
            {c.features.items.map((f) => (
              <article key={f.title} className="lp-card">
                <div className="lp-card-icon">
                  <Icon name={f.icon} />
                </div>
                <h3>{f.title}</h3>
                <p>{f.text}</p>
              </article>
            ))}
          </div>
        </section>

        <section className="lp-section" aria-labelledby="trust">
          <h2 id="trust">{c.trust.title}</h2>
          <div className="lp-trust">
            {c.trust.items.map((t) => (
              <div key={t.title} className="lp-trust-item">
                <h3>{t.title}</h3>
                <p>{t.text}</p>
              </div>
            ))}
          </div>
          <p className="lp-disclaimer">{c.trust.disclaimer}</p>
        </section>

        <section className="lp-section" aria-labelledby="faq">
          <h2 id="faq">{c.faq.title}</h2>
          <div className="lp-faq">
            {c.faq.items.map((f) => (
              <details key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </section>

        <section className="lp-cta">
          <h2>{c.cta.title}</h2>
          <p>
            {c.cta.text} <a href={`mailto:${c.cta.contact}`}>{c.cta.contact}</a>
          </p>
          <a className="lp-store" href={c.storeHref} rel="noopener">
            <AppleMark />
            <span>{c.hero.storeButton}</span>
          </a>
        </section>
      </main>

      <footer className="lp-footer">
        <a href="/privacy/latest">{c.footer.privacy}</a>
        <a href="/terms/latest">{c.footer.terms}</a>
        <a href="/kvkk/latest">{c.footer.kvkk}</a>
        <a href="/delete-account">{c.footer.deleteAccount}</a>
      </footer>
    </div>
  );
}
