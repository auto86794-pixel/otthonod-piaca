import type { Metadata } from "next";
import Image from "next/image";
import Brand from "./Brand";
import LeadForm from "./LeadForm";
import ProcessSection from "./ProcessSection";
import FaqSection from "./FaqSection";
import LeadMagnetSection from "./LeadMagnetSection";
import TrackedCta from "./TrackedCta";
export const metadata: Metadata = {
  alternates: { canonical: "https://otthonodpiaca.hu/" },
};

const icons = [
  <svg key="chart" viewBox="0 0 64 64">
    <path d="M9 53V36h10v17zm18 0V23h10v30zm18 0V9h10v44z" />
  </svg>,
  <svg key="camera" viewBox="0 0 64 64">
    <path d="M9 19h12l5-9h14l5 9h10a5 5 0 0 1 5 5v28a5 5 0 0 1-5 5H9a5 5 0 0 1-5-5V24a5 5 0 0 1 5-5Z" />
    <circle cx="32" cy="36" r="13" />
  </svg>,
  <svg key="hands" viewBox="0 0 64 64">
    <path d="m4 26 12-17 10 7-12 18zm56 0L48 9l-10 7 12 18zM23 20l8-5 12 8M16 31l18 17q4 3 7-1l10-14M25 26l6-5 12 8q1 5-4 5l-8-4M21 37l-5 5q-3 5 2 7l5-5m0 0q-2 6 3 7l4-4m0 0q0 6 5 5l4-4" />
  </svg>,
];
export default function Home() {
  const contactName = process.env.NEXT_PUBLIC_CONTACT_NAME?.trim();

  return (
    <>
      <header>
        <div className="header-inner">
          <Brand />
          <nav aria-label="Fő navigáció">
            <a href="#miert">Miért velem?</a>
            <a href="#folyamat">Így dolgozom</a>
            <a href="/lakaseladas-debrecen">Lakáseladás</a>
            <a href="/mennyit-er-egy-panellakas-debrecen">Panellakás ára</a>
            <a href="#kapcsolat">Kapcsolat</a>
          </nav>
          <TrackedCta className="button primary header-cta" href="#kapcsolat" location="header">
            Értékbecslést kérek
          </TrackedCta>
        </div>
      </header>
      <main id="tartalom">
        <section className="hero-section">
        <div className="hero wrap">
          <div className="hero-copy">
            <p className="eyebrow">
              INGATLANELADÁS DEBRECENBEN
              <br />
              ÉS KÖRNYÉKÉN
            </p>
            <div className="rule" />
            <h1>Eladod a lakásod?<br />Tudd meg,<br />mennyit ér.</h1>
            <p className="hero-description">Ingyenes, személyes értékbecslés Debrecenben és környékén. Átbeszéljük, milyen ársávban érdemes meghirdetned a lakásod, és mi indokolja ezt az árat. Az első egyeztetéstől a kulcsátadásig támogatlak.</p>
            <div className="hero-actions">
              <TrackedCta className="button primary" href="#kapcsolat" location="hero" aria-describedby="hero-callback-note">
                Kérem az értékbecslést <span aria-hidden="true">→</span>
              </TrackedCta>
              <p className="hero-callback-note" id="hero-callback-note">
                <strong>Ingyenes és kötelezettségmentes.</strong> Add meg a telefonszámod, és visszahívlak, hogy időpontot egyeztessünk.
                {contactName && <span className="hero-contact-name">{contactName} · ingatlanközvetítő</span>}
              </p>
              <a className="button secondary" href="#folyamat">
                Megismerem a folyamatot
              </a>
            </div>
          </div>
          <div className="hero-image">
            <Image
              src="/otthon-nappali.webp"
              alt="Világos, otthonos nappali zsályazöld párnákkal és kertre néző ablakokkal"
              fill
              priority
              sizes="(max-width: 760px) 100vw, 55vw"
            />
          </div>
        </div>
        <div
          id="miert"
          className="benefits wrap"
          aria-label="Amiben segítek"
        >
          {[
            {
              title: "Reális piaci ár",
              text: "Helyi összehasonlítások alapján olyan induló árat javaslok, amely illik az ingatlanodhoz és a piachoz.",
            },
            {
              title: "Átgondolt megjelenés",
              text: "Segítek úgy bemutatni az ingatlanodat, hogy a vevők rögtön lássák az erősségeit.",
            },
            {
              title: "Személyes támogatás",
              text: "Az első egyeztetéstől a kulcsátadásig tudni fogod, hol tartunk, és mi következik.",
            },
          ].map((item, i) => (
            <article key={item.title}>
              <div className="line-icon">{icons[i]}</div>
              <h2>{item.title}</h2>
              <p>{item.text}</p>
            </article>
          ))}
        </div>
        </section>
        <section
          className="section valuation-section"
          id="ertekbecsles"
          aria-labelledby="valuation-title"
        >
          <div className="section-inner wrap">
            <p className="eyebrow">SZEMÉLYES ÉRTÉKBECSLÉS</p>
            <h2 className="section-title" id="valuation-title">
              Miből állapítom meg a lakásod reális árát?
            </h2>
            <p className="section-lead">
              Két ugyanolyan méretű lakás ára is eltérhet. Megnézem, mi teszi
              egyedivé az otthonodat, és összevetem a hasonló környékbeli ingatlanokkal.
            </p>
            <ul className="valuation-grid">
              {[
                ["Hely és adottságok", "Számít a városrész, az épülettípus, az emelet, az elrendezés, az állapot és az olyan plusz, mint egy erkély vagy garázs."],
                ["Hasonló ingatlanok", "Környékbeli, összevethető ingatlanokat nézek. A hirdetési árat külön kezelem a tényleges eladási ártól, ha az utóbbi is ismert."],
                ["Javasolt ársáv", "Átbeszéljük, mely tulajdonságok befolyásolják az árat, és milyen induló ársáv illik az eladási célodhoz."],
              ].map(([title, detail], i) => (
                <li key={title}>
                  <span className="valuation-number" aria-hidden="true">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
            <div className="valuation-actions">
              <TrackedCta className="button primary" href="#kapcsolat" location="valuation">Kérek egy visszahívást</TrackedCta>
              <p>Az egyeztetés nem jár megbízási kötelezettséggel.</p>
            </div>
          </div>
        </section>
        <ProcessSection />
        <FaqSection />
        <section id="kapcsolat" className="contact-section">
          <div className="contact-inner wrap">
            <div className="contact-copy">
              <h2>
                Mennyit ér most
                <br />
                az ingatlanod?
              </h2>
              <div className="rule" />
              <p>
                Add meg a telefonszámod és az ingatlan helyét. Visszahívlak,
                hogy átbeszéljük a lakás főbb adatait és egyeztessünk a
                személyes értékbecslésről. Az egyeztetés ingyenes,
                és nem jár megbízási kötelezettséggel.
              </p>
            </div>
            <LeadForm />
          </div>
        </section>
        <LeadMagnetSection />
      </main>
      <footer className="wrap">
        <div>
          <Brand />
          <p>Az otthonod érték. Hozzuk ki belőle a legtöbbet.</p>
        </div>
        <div className="footer-contact">
          {process.env.NEXT_PUBLIC_CONTACT_NAME && (
            <span>{process.env.NEXT_PUBLIC_CONTACT_NAME}</span>
          )}
          {process.env.NEXT_PUBLIC_CONTACT_PHONE && (
            <a
              href={
                "tel:" +
                process.env.NEXT_PUBLIC_CONTACT_PHONE.replace(/[^+0-9]/g, "")
              }
            >
              {process.env.NEXT_PUBLIC_CONTACT_PHONE}
            </a>
          )}
          {process.env.NEXT_PUBLIC_CONTACT_EMAIL && (
            <a href={"mailto:" + process.env.NEXT_PUBLIC_CONTACT_EMAIL}>
              {process.env.NEXT_PUBLIC_CONTACT_EMAIL}
            </a>
          )}
          <a href="/adatkezeles">Adatkezelési tájékoztató</a>
          <small>© {new Date().getFullYear()} Otthonod Piaca</small>
        </div>
      </footer>
    </>
  );
}
