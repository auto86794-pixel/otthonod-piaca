# Frissítés – 1.11 / Különálló útmutató- és értékbecslési út

## Mi változott?

- Az ingyenes személyes értékbecslés és a PDF-útmutató két külön választható lehetőség marad.
- Sikeres útmutató-igénylés után csak a PDF megnyitása jelenik meg; nem irányít át a rendszer egy második űrlapra.
- A PDF új böngészőlapon nyílik meg, ahonnan a látogató le is töltheti.
- Kikapcsoltam a kilépési felugrót, mert megszakíthatta az útmutató letöltését és az értékbecslési űrlaphoz visszavezető lépést.
- Nincs automatikus PDF-e-mail vagy hírlevél.

## Telepítés

1. A ZIP tartalmát másold az `F:\otthonod-piaca` projektmappába felülírással. A `.env.local` és a `.git` mappa maradjon meg.
2. A projektmappában futtasd:

```cmd
npm ci
npm run build
```

3. Hibamentes build után töltsd fel a módosítást GitHubra; a Vercel ezután elkészíti az új éles deployt.
4. Az éles oldalon próbáld ki az útmutató igénylését: siker után kattints a „Megnyitom az útmutatót” gombra. A PDF új lapon kell megjelenjen, közben az oldal az útmutató részen marad.
5. Az értékbecslést külön, a főoldali értékbecslési gombbal lehet kérni; az útmutató elkérése után nem kötelező újabb űrlapot kitölteni.

A `FORMSPREE_ENDPOINT` production beállítását már hozzáadtam a Vercel projekthez. A meglévő környezeti változókat és projektadatokat őrizd meg.
