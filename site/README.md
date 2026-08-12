# alexandrava.de – statische Website (WordPress-Ersatz)

Kompletter, schlanker Neuaufbau der Seite in reinem HTML/CSS/JS – **ohne WordPress, ohne Divi**.
Optisch 1:1 zum Original, aber ~3,5 MB statt 11 MB und ohne Plugin-Ballast.

## Struktur

```
site/
├── index.html                     Startseite
├── erstgespraech/index.html       Calendly-Terminbuchung
├── anfrage/index.html             Anfrageformular
├── impressum/index.html
├── datenschutzerklaerung/index.html
├── assets/
│   ├── css/style.css              gesamtes Styling (ein Stylesheet)
│   ├── js/main.js                 Akkordeon, Mobil-Menü, Rezensions-Slider
│   ├── fonts/                     Inter (selbst gehostet – DSGVO-konform)
│   └── img/                       Bilder & Icons
└── README.md
```

Die Seite ist komplett **eigenständig** – keine Aufrufe mehr an WordPress/`wp-admin`,
`wp-json`, Google Fonts o. Ä. Einzige externe Dienste: **Calendly** (Terminbuchung,
wie im Original) und **Formspree** (Formularversand, siehe unten).

## ⚠️ Vor dem Live-Gang: Formulare aktivieren (Formspree)

Die beiden Formulare sind auf **Formspree** vorbereitet, brauchen aber noch deine
Formular-ID (Platzhalter `YOUR_FORM_ID`):

1. Auf https://formspree.io kostenlos registrieren, Formular anlegen → du erhältst
   eine ID wie `xyzabcde` bzw. eine URL `https://formspree.io/f/xyzabcde`.
2. Diesen Platzhalter in **zwei Dateien** ersetzen:
   - `index.html` (Kontaktformular)
   - `anfrage/index.html` (Anfrageformular)

   Suchen/ersetzen: `YOUR_FORM_ID` → deine ID.

Als Zieladresse für die Zusendungen trägst du in Formspree z. B. `al@levelev.com`
oder `beratung@levelev.com` ein. (Alternative zu Formspree: Web3Forms – nur die
`action`-URL und ein `access_key`-Feld tauschen.)

## Deployment

Reine statische Dateien – funktioniert bei jedem Static-Host:

- **Netlify / Cloudflare Pages / Vercel:** Ordner `site/` als Projekt hochladen
  (kein Build-Command nötig, Publish-Verzeichnis = `site`).
- **Klassisches Webhosting:** Inhalt von `site/` per FTP ins Web-Root laden.

Die internen Links sind **root-relativ** (`/assets/…`, `/erstgespraech/`), d. h. die
Seite muss unter der Domain-Wurzel liegen (https://www.alexandrava.de/). Genau so ist
es gedacht.

### Lokal testen
```bash
cd site
python3 -m http.server 8080
# → http://localhost:8080
```

## Hinweise

- **Schriften** (Inter) liegen selbst gehostet unter `assets/fonts/` – kein Google-Fonts-CDN.
- **Bilder**: descriptive Dateinamen unter `assets/img/`, Ordner nach Original-Struktur (Jahr/Monat).
- **Rechtstexte** (Impressum/Datenschutz) wurden 1:1 aus dem Original übernommen.
- Anpassungen am Aussehen: alles zentral in `assets/css/style.css` (Farb-Variablen ganz oben unter `:root`).
