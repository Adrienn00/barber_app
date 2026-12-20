# app/ – útvonalak (oldalak)

A Next.js ebből a mappából tudja, milyen címek (URL-ek) léteznek. **Csak vékony oldal-fájlok vannak itt:**
egy oldal lekéri az adatot a `backend/`-ből, és átadja a `frontend/` komponenseinek. Logika és nagy JSX ide nem kerül.

| Fájl | URL | Ki láthatja | Mi ez |
| --- | --- | --- | --- |
| `layout.tsx` | minden oldal | – | közös keret: fejléc (harang, menü), betűtípus, színek, service worker |
| `template.tsx` | minden oldal | – | oldalváltáskor finom beúszás (a layouttal ellentétben minden navigációnál újra létrejön); az app megnyitásakor nincs animáció |
| `manifest.ts` | `/manifest.webmanifest` | – | telepíthető app (PWA): név, színek, ikonok és iPhone indítóképek (`public/icons/`, `scripts/gen-icons.mjs`) |
| `ertesitesek/page.tsx` | `/ertesitesek` | bejelentkezett | értesítések listája; push be-/kikapcsolása ezen az eszközön |
| `api/notifications/dispatch/route.ts` | `/api/notifications/dispatch` | csak az adatbázis (titkos kulccsal) | push-küldő |
| `page.tsx` | `/` | mindenki | kezdőlap: „Barbert keresel?” / „Barber vagy?” |
| `belepes/page.tsx` | `/belepes` | kijelentkezett | belépés |
| `regisztracio/page.tsx` | `/regisztracio` | kijelentkezett | regisztráció |
| `auth/callback/route.ts` | `/auth/callback` | – | Google-belépés / e-mail megerősítés visszatérése |
| `auth/confirm/route.ts` | `/auth/confirm` | – | e-mailes linkek (regisztráció megerősítése, jelszó-visszaállítás) – bármelyik böngészőben |
| `elfelejtett-jelszo/page.tsx` | `/elfelejtett-jelszo` | mindenki | visszaállító link kérése |
| `uj-jelszo/page.tsx` | `/uj-jelszo` | bejelentkezett | új jelszó megadása |
| `auth/tovabb/route.ts` | `/auth/tovabb` | – | belépés után eldönti, hova menjen (profil, naptár, platform, kért oldal) |
| `profil/page.tsx` | `/profil` | bejelentkezett | saját adatok, kötelező telefonszám |
| `barber-leszek/page.tsx` | `/barber-leszek` | mindenki | barberjelentkezés és állapota |
| `(barber)/layout.tsx` | – | jóváhagyott barber | védi a barber oldalakat |
| `(barber)/naptar/page.tsx` | `/naptar` | jóváhagyott barber | naptár: foglalások, programok, gyors szünet, kézi foglalás |
| `(barber)/uj-foglalas/page.tsx` | `/uj-foglalas` | jóváhagyott barber | kézi foglalás / szünet naptár nélkül (gyorsan betölt; indulóoldalnak) |
| `(barber)/beallitasok/page.tsx` | `/beallitasok` | jóváhagyott barber | beállítások: profil (kép, adatok, listában megjelenés), szolgáltatások, munkaidő, foglalási szabályok, vendégeim (megbízható) |
| `(barber)/kezdes/page.tsx` | `/kezdes?lepes=1..5` | jóváhagyott barber | beállító varázsló: profil → szolgáltatások → munkaidő → szabályok → kész |
| `(barber)/keresek/page.tsx` | `/keresek` | jóváhagyott barber | függő kérések: jóváhagyás / elutasítás; áthelyezés utáni döntések; a vendég válaszára váró javaslatok; élőben frissül |
| `(barber)/egysegem/page.tsx` | `/egysegem` | jóváhagyott barber | egység: létrehozás; vezetőként csapat, meghívók, áttekintés; tagként kilépés |
| `meghivas/[token]/page.tsx` | `/meghivas/…` | bejelentkezett | meghívó egy egységbe: elfogadás / elutasítás |
| `barberek/page.tsx` | `/barberek` | mindenki | kereshető lista: egységek és önálló barberek |
| `b/[slug]/page.tsx` | `/b/…` | mindenki | barber nyilvános oldala (árlista, nyitvatartás) |
| `b/[slug]/foglalas/page.tsx` | `/b/…/foglalas` | mindenki (küldéshez belépés) | foglalás: szolgáltatás → időpont → megerősítés |
| `u/[slug]/page.tsx` | `/u/…` | mindenki | egység oldala a csapattal |
| `foglalasaim/page.tsx` | `/foglalasaim` | bejelentkezett | a vendég foglalásai: lemondás, másik időpont kérése, válasz az áthelyezési javaslatra; élőben frissül |
| `platform/page.tsx` | `/platform` | admin | barberek és egységek jóváhagyása, alapszámok; adminok kezelése |
| `allapot/page.tsx` | `/allapot` | mindenki | technikai állapot |
| `aszf/`, `adatvedelem/` | `/aszf`, `/adatvedelem` | mindenki | jogi oldalak (tervezet; az üzemeltető adatai: `shared/config/legal.ts`) |

Egy mappa = egy URL-szakasz. A zárójeles mappa, pl. `(barber)`, nem jelenik meg az URL-ben – csak csoportosít.
