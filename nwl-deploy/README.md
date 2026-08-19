# NWL — Next Wrestling League (Website)

Statische Website für das NWL-Event (Wien, 15.08.2026). Enthalten sind die
Originaldateien aus `nwldeploy.zip` sowie eine Single-File-Variante jeder Seite.

> Hinweis: Dies ist ein eigenständiges Projekt und hat inhaltlich nichts mit der
> QOQO-Nails-Website zu tun — es liegt hier nur zur Aufbewahrung im selben Repo.

## Inhalt

| Pfad | Beschreibung |
| --- | --- |
| `index.html` | Startseite: Intro-Video, Logo-Impact, Countdown |
| `landing.html` | Event-Infoseite (Fight Card, Programm, Venue folgen) |
| `assets/` | Video, Logo, Favicons, OG-Image |
| `robots.txt`, `sitemap.xml` | SEO, verweisen auf `https://nwl-prime.com/` |
| `standalone/nwl-prime.html` | Startseite als **eine** Datei (alle Assets als Data-URI) |
| `standalone/nwl-event.html` | Event-Infoseite als **eine** Datei |

Die `standalone/`-Dateien brauchen keinen Ordner und keine Assets — einfach
öffnen oder irgendwo hochladen. Sie werden mit `build.py`-Logik erzeugt, indem
jedes lokale Asset base64-kodiert eingebettet und die Verlinkung zwischen den
beiden Seiten auf absolute URLs umgestellt wird.

## Lokal ansehen

```bash
cd nwl-deploy
python3 -m http.server 8000
# http://localhost:8000
```

## Veröffentlichen

**Netlify Drop** — schnellster Weg ohne Account-Setup: den Ordner `nwl-deploy/`
auf https://app.netlify.com/drop ziehen. Man bekommt sofort eine öffentliche
URL.

**Vercel**

```bash
npx vercel --prod        # im Ordner nwl-deploy/ ausführen
```

**GitHub Pages** — eigenes Repo anlegen, Inhalt von `nwl-deploy/` in den Root
pushen, dann unter *Settings → Pages* als Source den Branch wählen. Ergebnis:
`https://<user>.github.io/<repo>/`.

Bei einer eigenen Domain (`nwl-prime.com`) stimmen die vorhandenen `canonical`-,
`og:url`- und `sitemap`-Einträge bereits. Läuft die Seite unter einer anderen
Domain, sollten diese URLs angepasst werden, damit Suchmaschinen und
Link-Vorschauen korrekt greifen.
