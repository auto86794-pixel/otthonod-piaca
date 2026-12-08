import type { Metadata } from "next";
import Image from "next/image";
import Brand from "../Brand";
import LeadForm from "../LeadForm";
import TrackedCta from "../TrackedCta";

export const metadata: Metadata = {
  title: "Mennyit ér egy panellakás Debrecenben?",
  description:
    "A debreceni panellakások értékét a városrész, az épület, az emelet, az állapot és az erkély is befolyásolja. Kérj ingyenes személyes értékbecslést.",
  alternates: { canonical: "https://otthonodpiaca.hu/mennyit-er-egy-panellakas-debrecen" },
  openGraph: {
    title: "Mennyit ér egy panellakás Debrecenben? | Otthonod Piaca",
    description:
      "Ismerd meg, milyen tényezők alakítják egy debreceni panellakás árát, és hogyan készül a személyes értékbecslés.",
    url: "https://otthonodpiaca.hu/mennyit-er-egy-panellakas-debrecen",
    siteName: "Otthonod Piaca",
    locale: "hu_HU",
    type: "website",
  },
  robots: { index: true, follow: true },
};

const factors = [
  ["Városrész és épület", "Debrecen különböző részein más lehet a kereslet és az összehasonlítható kínálat. Az épület állapota, a lépcsőház, a lift és a társasházi felújítások is számítanak."],
  ["Emelet, elrendezés, erkély", "Az emelet, a lift megléte, a tájolás, a szobák elosztása és az erkély befolyásolhatja, hogy kiknek lehet vonzó a lakás."],
  ["Állapot és fenntartás", "A műszaki és esztétikai állapot, a nyílászárók, a fűtés, a rezsi és a tervezett felújítások együtt adnak képet a lakásról."],
];

const questions = [
  {
    q: "Mennyi most egy panellakás négyzetméterára Debrecenben?",
    a: "Egyetlen négyzetméterár nem írja le pontosan a debreceni panellakásokat. Az árszint városrészenként, épületenként és lakásonként is eltérhet. A reális induló ársávhoz hasonló méretű, állapotú és elhelyezkedésű lakásokat kell összevetni.",
  },
  {
    q: "A felújított panellakás mindig többet ér?",
    a: "A felújítás állapota és minősége számít, de önmagában nem határoz meg egy biztos felárat. Az is fontos, hogy milyen munkák készültek el, mikor, és hogyan illeszkednek a lakás egészéhez és a környék kínálatához.",
  },
  {
    q: "Számít az emelet és a lift?",
    a: "Igen, befolyásolhatják a lakás használhatóságát és a vevők érdeklődését. A hatás az épület adottságaitól, az emeletek számától és a célcsoporttól is függ.",
  },
  {
    q: "Milyen adatokat készítsek elő az értékbecsléshez?",
    a: "Hasznos az alapterület, a szobák száma, az emelet, az erkély, a fűtés, a felújítások és a lakás állapotának ismerete. Ha valamit nem tudsz pontosan, a telefonos egyeztetésen azt is átbeszéljük.",
  },
];

export default function PanellakasDebrecen() {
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
            <a href="/#ertekbecsles">Személyes értékbecslés</a>
            <a href="/lakaseladas-debrecen">Lakáseladás</a>
            <a href="/#gyik">Gyakori kérdések</a>
          </nav>
          <TrackedCta className="button primary header-cta" href="#kapcsolat" location="panel-seo-page-header">
            Visszahívást kérek
          </TrackedCta>
        </div>
      </header>
      <main id="tartalom">
        <section className="hero-section">
          <div className="hero wrap">
            <div className="hero-copy">
              <p className="eyebrow">DEBRECENI PANELLAKÁSOK ÁRA</p>
              <div className="rule" />
              <h1>Mennyit ér egy panellakás Debrecenben?</h1>
              <p className="hero-description">
                Nincs minden lakásra érvényes egységes ár. A városrész, az épület, az emelet, az állapot és az erkély is alakíthatja az értéket. Személyes értékbecslésen összevetjük ezeket a szempontokat a hasonló helyi ingatlanokkal.
              </p>
              <div className="hero-actions">
                <TrackedCta className="button primary" href="#kapcsolat" location="panel-seo-page-hero">
                  Kérek ingyenes értékbecslést <span aria-hidden="true">→</span>
                </TrackedCta>
                <p className="hero-callback-note"><strong>Az egyeztetés ingyenes és kötelezettségmentes.</strong> Add meg a telefonszámod, és visszahívlak, hogy időpontot egyeztessünk.</p>
              </div>
            </div>
            <div className="hero-image">
              <Image src="/otthon-nappali.webp" alt="Világos nappali – egy lakás adottságait személyes értékbecslésen beszéljük át" fill priority sizes="(max-width: 760px) 100vw, 55vw" />
            </div>
          </div>
        </section>

        <section className="section valuation-section" aria-labelledby="panel-factors-title">
          <div className="section-inner wrap">
            <p className="eyebrow">NEM CSAK AZ ALAPTERÜLET SZÁMÍT</p>
            <h2 className="section-title" id="panel-factors-title">Mitől függ egy debreceni panellakás értéke?</h2>
            <p className="section-lead">
              Két hasonló méretű lakás ára is eltérhet. Az értékbecslésnél az ingatlan jellemzőit és a környék összehasonlítható kínálatát együtt érdemes nézni.
            </p>
            <ul className="valuation-grid">
              {factors.map(([title, detail], i) => (
                <li key={title}>
                  <span className="valuation-number" aria-hidden="true">0{i + 1}</span>
                  <h3>{title}</h3>
                  <p>{detail}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="section process-section" aria-labelledby="panel-method-title">
          <div className="section-inner wrap">
            <p className="eyebrow">HELYI ÖSSZEHASONLÍTÁS</p>
            <h2 className="section-title" id="panel-method-title">Hogyan állapítható meg a reális induló ársáv?</h2>
            <p className="section-lead">
              Olyan debreceni lakásokat érdemes összehasonlítani, amelyek méretben, állapotban, elhelyezkedésben és adottságokban közel állnak egymáshoz. A hirdetési ár a tulajdonos által kért összeg; nem feltétlenül azonos a tényleges eladási árral. Ha az utóbbi nem ismert, ezt a különbséget az értékelésnél figyelembe kell venni.
            </p>
            <p className="section-lead">
              Tócóskertben, Újkertben vagy Vénkertben sem elég csak a városrészt nézni: az épület és a konkrét lakás adottságai is számítanak.
            </p>
            <ol className="process-timeline">
              <li className="process-step"><span className="process-emoji" aria-hidden="true">01</span><div><h3>Megnézzük a lakás jellemzőit</h3><p>Alapterület, elrendezés, emelet, lift, erkély, állapot és felújítások.</p></div></li>
              <li className="process-step"><span className="process-emoji" aria-hidden="true">02</span><div><h3>Helyi összehasonlítást készítünk</h3><p>A hasonló környékbeli ingatlanok adnak támpontot; a különbségeket nem érdemes figyelmen kívül hagyni.</p></div></li>
              <li className="process-step"><span className="process-emoji" aria-hidden="true">03</span><div><h3>Átbeszéljük az induló ársávot</h3><p>Megnézzük, milyen árszint illik a lakás adottságaihoz és az eladási célodhoz.</p></div></li>
            </ol>
            <div className="process-cta">
              <TrackedCta className="button primary" href="#kapcsolat" location="panel-seo-page-method">Átbeszélem veled a lakásom árát</TrackedCta>
            </div>
          </div>
        </section>

        <section className="section faq-section" aria-labelledby="panel-faq-title">
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
          <div className="section-inner wrap">
            <p className="eyebrow">GYAKORI KÉRDÉSEK</p>
            <h2 className="section-title" id="panel-faq-title">Panellakás értékbecslés – válaszok</h2>
            <div className="faq-list">
              {questions.map(({ q, a }) => (
                <article className="faq-item open" key={q}>
                  <h3 className="seller-faq-q">{q}</h3>
                  <div className="faq-a"><p>{a}</p></div>
                </article>
              ))}
            </div>
            <p className="faq-more">Lakáseladásra készülsz? Olvasd el a <a href="/lakaseladas-debrecen">debreceni lakáseladás menetét</a> is.</p>
          </div>
        </section>

        <section id="kapcsolat" className="contact-section">
          <div className="contact-inner wrap">
            <div className="contact-copy">
              <h2>Kérj személyes értékbecslést</h2>
              <div className="rule" />
              <p>Add meg a telefonszámod és a lakás helyét. Visszahívlak, hogy időpontot egyeztessünk. A személyes értékbecslés ingyenes, és nem jár megbízási kötelezettséggel.</p>
              <p className="faq-more"><a href="/#ertekbecsles">Így készül a személyes értékbecslés</a></p>
            </div>
            <LeadForm />
          </div>
        </section>
      </main>
      <footer className="wrap">
        <div><a href="/" aria-label="Otthonod Piaca – főoldal"><Brand /></a><p>Az otthonod érték. Hozzuk ki belőle a legtöbbet.</p><a className="text-link" href="/lakaseladas-debrecen">Lakáseladás Debrecenben</a></div>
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
