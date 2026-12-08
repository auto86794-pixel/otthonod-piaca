import type { Metadata } from "next";
import Image from "next/image";
import Brand from "../Brand";
import LeadForm from "../LeadForm";
import TrackedCta from "../TrackedCta";

export const metadata: Metadata = {
  title: "Lakáseladás Debrecenben – segítség az értékesítéshez",
  description:
    "Lakáseladást tervezel Debrecenben? Indulj ingyenes, személyes értékbecsléssel, helyi összehasonlítással és előre átbeszélt értékesítési feltételekkel.",
  alternates: { canonical: "https://otthonodpiaca.hu/lakaseladas-debrecen" },
  openGraph: {
    title: "Lakáseladás Debrecenben | Otthonod Piaca",
    description:
      "Átlátható segítség az árazástól a hirdetésen át a kulcsátadásig. Kérj ingyenes, személyes értékbecslést Debrecenben.",
    url: "https://otthonodpiaca.hu/lakaseladas-debrecen",
    siteName: "Otthonod Piaca",
    locale: "hu_HU",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const steps = [
  ["01", "Személyes értékbecslés", "Helyi ismeret és összehasonlítható ingatlanok alapján átbeszéljük az ingatlanod adottságait és a reális induló ársávot."],
  ["02", "Felkészítés és árazás", "Közösen végiggondoljuk, milyen előkészület segítheti a bemutatást, és milyen ár illik az eladási célodhoz."],
  ["03", "Hirdetés és érdeklődők", "Igényes fotókkal és átgondolt hirdetésszöveggel mutatom be az ingatlant; egyeztetem az érdeklődőket és a megtekintéseket."],
  ["04", "Ajánlat és egyeztetés", "Segítek az ajánlatok és a vevői visszajelzések átbeszélésében, hogy a következő lépésről megalapozottan dönthess."],
  ["05", "Szerződés és átadás", "Összehangolom az egyeztetéseket és az átadási teendőket. Az adásvételi szerződést ügyvéd készíti és ellenjegyzi."],
];

const questions = [
  {
    q: "Mennyibe kerül a személyes értékbecslés?",
    a: "Az első személyes értékbecslés ingyenes és nem jár megbízási kötelezettséggel. Az egyeztetés után eldöntheted, szeretnél-e együtt dolgozni velem.",
  },
  {
    q: "Mikor kell közvetítői jutalékot fizetni?",
    a: "A közvetítői jutalék sikeres eladás esetén jár. Az összegét és a pontos feltételeket előre átbeszéljük, majd a megbízási szerződésben rögzítjük.",
  },
  {
    q: "Milyen ingatlan értékesítésében kérhetek segítséget?",
    a: "Debreceni lakások és más helyi ingatlanok értékesítéséről is egyeztethetünk. A telefonos beszélgetésen tisztázzuk az ingatlan típusát, helyét és az eladási tervedet.",
  },
];

export default function LakáseladásDebrecenben() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: questions.map(({ q, a }) => ({
      "@type": "Question",
      name: q,
      acceptedAnswer: { "@type": "Answer", text: a },
    })),
  };

  return (
    <>
      <header>
        <div className="header-inner">
          <a href="/" aria-label="Otthonod Piaca – főoldal"><Brand /></a>
          <nav aria-label="Fő navigáció">
            <a href="/#ertekbecsles">Értékbecslés</a>
            <a href="/#folyamat">Az értékesítés menete</a>
            <a href="/#gyik">Gyakori kérdések</a>
          </nav>
          <TrackedCta className="button primary header-cta" href="#kapcsolat" location="seller-seo-page-header">
            Visszahívást kérek
          </TrackedCta>
        </div>
      </header>
      <main id="tartalom">
        <section className="hero-section">
          <div className="hero wrap">
            <div className="hero-copy">
              <p className="eyebrow">LAKÁSELADÁS DEBRECENBEN</p>
              <div className="rule" />
              <h1>Lakáseladás Debrecenben, átlátható lépésekkel</h1>
              <p className="hero-description">
                Eladnád a lakásod? Induljunk egy ingyenes, személyes értékbecsléssel. Helyi összehasonlítás alapján átbeszéljük, milyen ársávban érdemes meghirdetned, és mi indokolja ezt az árat.
              </p>
              <div className="hero-actions">
                <TrackedCta className="button primary" href="#kapcsolat" location="seller-seo-page-hero">
                  Kérek egy visszahívást <span aria-hidden="true">→</span>
                </TrackedCta>
                <p className="hero-callback-note"><strong>Az értékbecslés ingyenes és kötelezettségmentes.</strong> Add meg a telefonszámod, és visszahívlak, hogy időpontot egyeztessünk.</p>
              </div>
            </div>
            <div className="hero-image">
              <Image src="/otthon-nappali.webp" alt="Világos, otthonos nappali – egy eladásra kínált lakás bemutatásának hangulata" fill priority sizes="(max-width: 760px) 100vw, 55vw" />
            </div>
          </div>
        </section>

        <section className="section valuation-section" aria-labelledby="seller-valuation-title">
          <div className="section-inner wrap">
            <p className="eyebrow">HELYI ISMERET, ÉRTHETŐ DÖNTÉSEK</p>
            <h2 className="section-title" id="seller-valuation-title">Mit kapsz az első egyeztetésen?</h2>
            <p className="section-lead">
              Nem csak egy számot: átbeszéljük a lakásod jellemzőit, a környék összehasonlítható kínálatát és azt, hogyan kapcsolódik az induló ár az eladási tervedhez.
            </p>
            <ul className="valuation-grid">
              <li><span className="valuation-number">01</span><h3>Az ingatlan adottságai</h3><p>Elhelyezkedés, épülettípus, emelet, elrendezés, állapot és olyan részletek, mint az erkély vagy a garázs.</p></li>
              <li><span className="valuation-number">02</span><h3>Helyi összehasonlítás</h3><p>Megnézzük a hasonló környékbeli ingatlanokat. A hirdetési árakat külön kezeljük a tényleges eladási áraktól, ha utóbbiak ismertek.</p></li>
              <li><span className="valuation-number">03</span><h3>Induló ársáv</h3><p>Átbeszéljük, mely tulajdonságok befolyásolják az árat, és milyen induló ársáv illik az eladási célodhoz.</p></li>
            </ul>
            <div className="valuation-actions">
              <a className="button secondary" href="/#ertekbecsles">Az értékbecslés módszere</a>
              <p>Az értékbecslés személyes egyeztetés, nem automatikus online kalkuláció.</p>
            </div>
            <p className="faq-more">Panellakást adnál el? Olvasd el, <a href="/mennyit-er-egy-panellakas-debrecen">milyen tényezők alakítják egy debreceni panellakás árát</a>.</p>
          </div>
        </section>

        <section className="section process-section" aria-labelledby="seller-process-title">
          <div className="section-inner wrap">
            <p className="eyebrow">AZ ELSŐ BESZÉLGETÉSTŐL A KULCSÁTADÁSIG</p>
            <h2 className="section-title" id="seller-process-title">Így épül fel a lakáseladás</h2>
            <p className="section-lead">A folyamatot az ingatlanodhoz és az eladási tervedhez igazítjuk. Minden lépés előtt átbeszéljük, mi következik.</p>
            <ol className="process-timeline">
              {steps.map(([number, title, text]) => (
                <li className="process-step" key={number}>
                  <span className="process-emoji" aria-hidden="true">{number}</span>
                  <div><h3>{title}</h3><p>{text}</p></div>
                </li>
              ))}
            </ol>
            <div className="process-cta">
              <TrackedCta className="button primary" href="#kapcsolat" location="seller-seo-page-process">Kezdjük egy ingyenes értékbecsléssel</TrackedCta>
            </div>
          </div>
        </section>

        <section className="section valuation-section" aria-labelledby="seller-fees-title">
          <div className="section-inner wrap">
            <p className="eyebrow">ELŐRE ÁTBESZÉLT FELTÉTELEK</p>
            <h2 className="section-title" id="seller-fees-title">Tudd, milyen feltételekkel dolgozunk</h2>
            <p className="section-lead">
              Az első értékbecslés ingyenes, és nem kötelez megbízásra. A közvetítői jutalék sikeres eladás esetén jár; az összegét és a pontos feltételeket előre átbeszéljük, majd a megbízási szerződésben rögzítjük. Nincs előleg vagy előzetes hozzájárulás a fotózáshoz és a hirdetéshez.
            </p>
            <p className="section-lead">
              A jogi feladatokat ügyvéd végzi. Az ügyvédi megbízásról, képviseletről és díjazásról külön szükséges megállapodni.
            </p>
          </div>
        </section>

        <section className="section faq-section" aria-labelledby="seller-faq-title">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
          <div className="section-inner wrap">
            <p className="eyebrow">GYAKORI KÉRDÉSEK</p>
            <h2 className="section-title" id="seller-faq-title">Lakáseladás előtt gyakran felmerül</h2>
            <div className="faq-list">
              {questions.map(({ q, a }) => (
                <article className="faq-item open" key={q}>
                  <h3 className="seller-faq-q">{q}</h3>
                  <div className="faq-a"><p>{a}</p></div>
                </article>
              ))}
            </div>
            <p className="faq-more">További válaszokért nézd meg a <a href="/#gyik">főoldal gyakori kérdéseit</a>.</p>
          </div>
        </section>

        <section id="kapcsolat" className="contact-section">
          <div className="contact-inner wrap">
            <div className="contact-copy">
              <h2>Kezdjük az ingyenes értékbecsléssel</h2>
              <div className="rule" />
              <p>Add meg a telefonszámod és az ingatlan helyét. Visszahívlak, hogy időpontot egyeztessünk a személyes értékbecslésre. A beszélgetés ingyenes, és nem jár megbízási kötelezettséggel.</p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>
      <footer className="wrap">
        <div><a href="/" aria-label="Otthonod Piaca – főoldal"><Brand /></a><p>Az otthonod érték. Hozzuk ki belőle a legtöbbet.</p><a className="text-link" href="/">Ingyenes ingatlan-értékbecslés Debrecenben</a></div>
        <div className="footer-contact">
          {process.env.NEXT_PUBLIC_CONTACT_NAME && <span>{process.env.NEXT_PUBLIC_CONTACT_NAME}</span>}
          {process.env.NEXT_PUBLIC_CONTACT_PHONE && <a href={"tel:" + process.env.NEXT_PUBLIC_CONTACT_PHONE.replace(/[^+0-9]/g, "")}>{process.env.NEXT_PUBLIC_CONTACT_PHONE}</a>}
          {process.env.NEXT_PUBLIC_CONTACT_EMAIL && <a href={"mailto:" + process.env.NEXT_PUBLIC_CONTACT_EMAIL}>{process.env.NEXT_PUBLIC_CONTACT_EMAIL}</a>}
          <a href="/adatkezeles">Adatkezelési tájékoztató</a>
          <small>© {new Date().getFullYear()} Otthonod Piaca</small>
        </div>
      </footer>
    </>
  );
}
