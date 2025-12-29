# Viva la Aviva Static Site - Claude Code Prompt

## Feladat
Építsd újra a https://www.vivalaaviva.hu/ Framer oldalt Astro + Tailwind CSS használatával. Az oldal egy magyar nyelvű Aviva-torna oktató landing page-e és blogja.

## Tech Stack
- **Astro 4.x** - Static site generator
- **Tailwind CSS 3.x** - Styling
- **Magyar nyelv** - Minden szöveg magyarul

## Design Guideline

### Színek (tailwind.config.mjs-ben definiálva)
- `aviva-pink` (#e8b4b8) - Fő rózsaszín accent
- `aviva-pink-light` (#f5e1e3) - Világos pink háttér szekciókhoz
- `aviva-pink-dark` (#c9989c) - Hover állapot
- `aviva-cream` (#fdfbfb) - Krémes fehér fő háttér
- `aviva-text` (#3d3d3d) - Fő szövegszín
- `aviva-heading` (#2d2d2d) - Címek

### Tipográfia
- Headings: Playfair Display (serif) - elegáns, nőies
- Body: Inter (sans-serif) - olvasható
- Google Fonts-ból

### Általános stílus
- Világos, levegős téma
- Soft pink accent színek
- Lekerekített sarkok (rounded-2xl, rounded-3xl)
- Finom árnyékok
- Feminin, wellness hangulat
- Sok whitespace

## Oldalak

### 1. Főoldal (`src/pages/index.astro`)
### 2. Az oktatóról (`src/pages/oktato-voith-rita.astro`)
### 3. Az Aviva-módszer (`src/pages/az-aviva-modszer.astro`)
### 4. Tanfolyamok (`src/pages/tanfolyamok.astro`)
### 5. Blog lista (`src/pages/blog.astro`)
### 6. Blog részlet (`src/pages/blog/[slug].astro`) - később dinamikus
### 7. Alaptanfolyam (`src/pages/alaptanfolyam.astro`)
### 8. Gyakorló órák (`src/pages/gyakorlo-ora.astro`)
### 9. Gátizomtorna (`src/pages/gatizomtorna.astro`)
### 10. Ovulációs torna (`src/pages/ovulacios-torna.astro`)
### 11. ÁSZF (`src/pages/altalanos-szerzodesi-feltetelek.astro`)
### 12. Adatkezelési (`src/pages/adatkezelesi-tajekoztato.astro`)
### 13. Jogi nyilatkozat (`src/pages/jogi-nyilatkozat.astro`)

## Főoldal Szekciók és Komponensek

### 1. Header/Navigation (`src/components/Header.astro`)
- Logo balra (rózsaszín/pink)
- Navigáció: Az oktatóról, Az Aviva-módszer, Tanfolyamok, Blog, Kapcsolat
- Mobile hamburger menü
- Sticky header opcionálisan

### 2. Hero Section (`src/components/Hero.astro`)
- Nagy headline: "VIVA LA AVIVA"
- Subheadline: "Fedezd fel az Aviva-tornát, és állítsd vissza a harmóniát a testedben gyógyszermentesen."
- Kép jobbra (nő pink ruhában)
- Soft pink háttér

### 3. Pain Points Section (`src/components/PainPoints.astro`)
"Gondoltál már rá, hogy milyen lenne…" - felsorolás:
- ha a ciklusod kiszámítható lenne?
- ha a menstruáció nem fájna...
- ha nem kellene fogamzásgátlót szedned...
- ha nem lennének ciszták és miómák...
- stb.
- "Segítek benne." CTA

### 4. Method Intro (`src/components/MethodIntro.astro`)
- "Állítsd helyre a tested hormonegyensúlyát természetes úton"
- Hosszabb leíró szöveg az Aviva-módszerről
- Kép + szöveg layout
- "Tudj meg többet" gomb

### 5. About Rita (`src/components/AboutRita.astro`)
- "Aviva-oktatód: Voith Rita"
- Rövid bemutatkozás
- Portré kép
- "Ismerj meg" gomb

### 6. Method Benefits (`src/components/MethodBenefits.astro`)
- "Harmonizáld testi működésed az Aviva-módszer segítségével"
- Képek grid
- Rövid leírás

### 7. Courses CTA (`src/components/CoursesCta.astro`)
- "Válaszd ki a számodra legmegfelelőbb Aviva-sorozatot"
- "Vedd át az irányítást a tested felett"
- Két gomb: "Jelentkezz most", "Tudj meg többet"

### 8. Testimonials (`src/components/Testimonials.astro`)
- "Sikertörténetek"
- 3 vélemény kártya:
  1. Sarkadi Edit - Aviva Módszer oktató és kiképző
  2. Schubert Andrea
  3. Fehér Zsuzsanna
- Idézet + név + titulus

### 9. FAQ Section (`src/components/Faq.astro`)
- "Gyakran Ismételt Kérdések"
- Accordion stílusú kinyíló kérdések:
  - Miért jó nekem az Aviva-módszer?
  - Milyen gyakran kell Aviva-tornát végeznem?
  - Elvégezhetem otthon a gyakorlatokat?
  - Mikor láthatók az első eredmények?
  - Mikor nem javasolt az Aviva-torna?
  - stb.

### 10. Blog Preview (`src/components/BlogPreview.astro`)
- "Minden az Aviváról - Voith Rita oktató szakmai blogja"
- 3 legújabb blogposzt kártya:
  - Borítókép
  - Cím
  - Rövid leírás
  - "Olvass tovább →" link
- "Irány a blog" gomb

### 11. Newsletter (`src/components/Newsletter.astro`)
- "Egészség a postafiókodban"
- Email feliratkozás form
- "Csak olyan levelet küldök neked, amit én is szívesen olvasnék."

### 12. Footer (`src/components/Footer.astro`)
3 oszlop:
- **Szolgáltatások:** Alaptanfolyam, Gyakorló órák, Gátizomtorna, Ovulációs torna
- **Információ:** Az oktatóról, Blog, ÁSZF, Adatkezelési, Jogi nyilatkozat
- **Kapcsolat:** Email, Telefon
- Copyright + "Web by Pixelize.hu"

### 13. Floating CTA (`src/components/FloatingCta.astro`)
- Oldal alján fix sáv (opcionális)
- "Vedd át az irányítást a tested felett"
- "Jelentkezz most" + "Tudj meg többet" gombok

## Layout (`src/layouts/Layout.astro`)
```astro
---
interface Props {
  title: string;
  description?: string;
}
const { title, description = "Fedezd fel az Aviva-tornát Voith Rita oktatóval" } = Astro.props;
---
<!DOCTYPE html>
<html lang="hu">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <meta name="description" content={description} />
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600&family=Playfair+Display:wght@500;600;700&display=swap" rel="stylesheet">
  <title>{title}</title>
</head>
<body class="bg-aviva-cream text-aviva-text font-sans antialiased">
  <slot />
</body>
</html>
```

## Képek
A képek a `public/images/` mappában vannak. Használd őket így:
```astro
<img src="/images/hero-woman.jpeg" alt="Aviva torna" class="rounded-2xl" loading="lazy" />
```

## Fontos megjegyzések

1. **Mobile-first** - Minden komponens legyen reszponzív
2. **Smooth scroll** - Anchor linkek smooth scroll-lal
3. **Hover effektek** - Gombokon (pink → darker pink)
4. **Lazy loading** - Képeken `loading="lazy"`
5. **SEO** - Meta description minden oldalon
6. **Accessibility** - Alt textek, ARIA labelek
7. **Feminin design** - Lágy formák, pink színek, elegáns tipográfia

## Gomb stílusok

```astro
<!-- Primary button -->
<a href="/tanfolyamok" class="inline-block bg-aviva-pink hover:bg-aviva-pink-dark text-white font-medium px-6 py-3 rounded-full transition-colors">
  Jelentkezz most
</a>

<!-- Secondary/outline button -->
<a href="/az-aviva-modszer" class="inline-block border-2 border-aviva-pink text-aviva-pink hover:bg-aviva-pink hover:text-white font-medium px-6 py-3 rounded-full transition-colors">
  Tudj meg többet
</a>
```

## Futtatás
```bash
npm install
chmod +x download-images.sh
./download-images.sh
npm run dev
```

## Időpontfoglaló embed
A tanfolyam oldalakon lesz egy 3rd party időpontfoglaló embed. Ezt később adjuk hozzá - egyelőre hagyj helyet neki egy `<div id="booking-embed"></div>` elemmel.

## Kérés
Kezdd a Layout + Header + Hero + Footer komponensekkel (az alap kerettel), majd haladj a többi szekcióval. Minden komponens után tesztelj.
