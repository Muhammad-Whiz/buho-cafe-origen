<div align="center">

<img src="docs/banner.svg" alt="ORIGEN — café de especialidad" width="100%"/>

<a href="https://muhammad-whiz.github.io/buho-cafe-origen/">
  <img src="https://readme-typing-svg.demolab.com?font=Playfair+Display&weight=600&size=24&duration=2600&pause=1100&color=D96C3F&center=true&vCenter=true&random=false&width=780&height=42&lines=Tostamos+en+origen.+Servimos+con+obsesi%C3%B3n.;An+awwwards-grade+signature+brand+site.;Pure+HTML+%C2%B7+CSS+%C2%B7+JS.+Zero+dependencies." alt="typing"/>
</a>

[![Live](https://img.shields.io/badge/LIVE-sitio%20web-D96C3F?style=for-the-badge&logo=vercel&logoColor=white)](https://muhammad-whiz.github.io/buho-cafe-origen/)
[![Platform](https://img.shields.io/badge/platform-Linux%20%7C%20macOS%20%7C%20Windows-8B5CF6?style=for-the-badge&logo=github&logoColor=white)](#)
[![Deps](https://img.shields.io/badge/dependencies-zero-success?style=for-the-badge)](#)
[![License](https://img.shields.io/badge/license-MIT-F5C04E?style=for-the-badge)](#)

</div>

---

## Real screenshots — captured from the live build

<div align="center">
<table>
  <tr>
    <td><img src="docs/shot-hero.png" alt="ORIGEN hero — giant serif wordmark and owl barista" width="100%"/><sub><b>Hero</b> — Fraunces wordmark, film grain, the owl barista</sub></td>
    <td><img src="docs/shot-menu.png" alt="La carta — dotted leader price list" width="100%"/><sub><b>La carta</b> — dotted-leader price list, ember accents</sub></td>
  </tr>
  <tr>
    <td><img src="docs/shot-ritual.png" alt="El ritual — four gesture cards" width="100%"/><sub><b>El ritual</b> — four gesture cards, gradient wipe on hover</sub></td>
    <td><img src="docs/shot-gallery.png" alt="Galería — 3D tilt cards" width="100%"/><sub><b>Galería</b> — 3D tilt cards reacting to your mouse</sub></td>
  </tr>
</table>
</div>

---

## ORIGEN · Café de Especialidad — Montevideo 🦉☕

A **signature brand café website** designed the way Awwwards juries look at sites:
one strong typographic voice, film-grade motion, one unforgettable character — and not a single stock template.

**The character:** *Búho*, our owl barista. He blinks. He watches. His wings wave while the steam climbs from the cup. Built entirely in animated SVG — no images, no canvas, no libraries.

### The experience, frame by frame

| Moment | What happens |
|---|---|
| **00:00 Preloader** | An owl eye wanders and blinks while a percentage counts to 100 — in Fraunces italic |
| **01:00 Hero reveal** | `O R I G E N` letters rise one by one with rotation, film grain drifts across the night sky |
| **02:00 The owl** | Floats, blinks every 5s, pupils scan the room, wings wave, coffee steam draws upward |
| **03:00 Marquee** | Italic serif ticker: *single origin ✦ tueste medio ✦ montevideo* |
| **04:00 Historia** | Editorial pull-quote + animated stat counters (`es-UY` locale) |
| **05:00 La carta** | Espresso / Filtrados / Pastelería — dotted-leader price list, ember hover |
| **06:00 El ritual** | Four gesture cards with gradient top-edge wipe on hover |
| **07:00 Galería** | 3D tilt cards that react to your mouse |
| **08:00 Reservas** | Real form logic — confirms date/time/guests in Spanish |
| **Cursor** | Dot + trailing ring that swells over interactive elements |
| **Buttons** | Magnetic — they lean toward your cursor |

### Design language

```
Palette   night #120B08 · espresso #241712 · crema #F3E9DC
          caramel #C68B59 · ember #D96C3F
Type      Fraunces (display, italic accents) · Manrope (body)
Motion    cubic-bezier(.22,1,.36,1) — the "wind-up, release" curve
Grain     SVG feTurbulence film grain, always drifting
```

### Run it — 100% on Linux, macOS, Windows

```bash
# Linux / macOS
git clone https://github.com/Muhammad-Whiz/buho-cafe-origen
cd buho-cafe-origen
./start.sh            # opens index.html in your browser
```

```powershell
# Windows (PowerShell or double-click)
git clone https://github.com/Muhammad-Whiz/buho-cafe-origen
cd buho-cafe-origen
.\start.bat
```

No install. No build. No Node needed — it's a static site.
Optional local server (nicer fonts caching): `npx serve .` or `python3 -m http.server`.

### Structure

```
buho-cafe-origen/
├── index.html          # semantic markup · es-UY copy · inline SVG owl
├── css/style.css       # the whole design system (~700 lines)
├── js/main.js          # preloader · cursor · reveals · tabs · form
├── docs/banner.svg     # animated README banner
├── start.sh / start.bat
└── LICENSE             # MIT
```

### Craft notes

- **Accessibility:** `prefers-reduced-motion` collapses every animation; semantic headings; labeled form fields.
- **Performance:** one HTML + one CSS + one JS, zero requests beyond two Google Fonts (with `preconnect`).
- **Mobile:** fluid `clamp()` type scale, grid collapses at 960px / 640px, custom cursor disabled on touch.
- **SVG art everywhere:** owl, gallery pieces, favicon — all hand-drawn vectors, zero image weight.

---

<div align="center">

*«El mejor café es el que te hace quedarte un minuto más.»*

**Designed & built by [Búho Labs](https://github.com/Muhammad-Whiz) — Montevideo, 2026**

[⬅ back to the collection](https://github.com/Muhammad-Whiz)

</div>
