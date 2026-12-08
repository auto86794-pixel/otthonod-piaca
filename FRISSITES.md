# Frissítés – 1.10 / Útmutató utáni ügyfélút

## Mi változott?

- Sikeres PDF-igénylés után a letöltőgomb mellett jól látható, külön blokk ajánlja fel az ingyenes személyes értékbecslést.
- A blokk röviden elmagyarázza, miért számítanak az ingatlan egyedi jellemzői az ár meghatározásánál.
- A még tájékozódó látogató közvetlen linket kap a debreceni lakáseladás menetét bemutató oldalhoz.
- Az űrlap adatkezelése és küldési folyamata nem változott; nincs új automatikus e-mail vagy hírlevél.

## Telepítés

1. A ZIP tartalmát másold az `F:\otthonod-piaca` projektmappába felülírással. A `.env.local` és a `.git` mappa maradjon meg.
2. A projektmappában futtasd:

```cmd
npm ci
npm run build
```

3. Hibamentes build után töltsd fel a módosítást GitHubra; a Vercel ezután elkészíti az új deployt.
4. Az éles oldalon próbáld ki az útmutató igénylését: sikeres visszaigazolás után jelenjen meg a PDF-letöltés, az értékbecslési gomb és a lakáseladási útmutató linkje.

Ehhez a módosításhoz nem kell új környezeti változót beállítani. A meglévő Formspree-beállításokat és egyéb projektadatokat őrizd meg.
