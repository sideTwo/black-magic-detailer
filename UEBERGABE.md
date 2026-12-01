# Black Magic Detailer – Weiterarbeit ohne bisherigen Chat

Stand: 23.11.2026. Diese Datei und die aktuellen Quelldateien haben Vorrang vor älteren, teils überholten Einträgen in README/AGENTS. Die Website läuft ohne Verbindung zu einem ChatGPT-/Codex-Account. Nur für neue KI-Generierung wäre ein eigener Zugang zum jeweiligen Werkzeug nötig.

## Porträtkorrektur vom 23.11.2026

Im Tim-Abschnitt auf Bilals Wunsch wieder das stehende Porträt (assets/tim-portrait-rekonstruiert-v2.webp) statt des Polierfotos. Nur Bildquelle/Alttext geändert, Layout und übrige Bilder/Filme unverändert. Browser 1440/390 und zwei bestehende Medien-/Assetprüfungen bestanden.

## Aktuelle Änderung vom 23.11.2026

- Bilal überlässt die Umsetzung nach drei Vorschlägen Codex und erlaubt Bearbeitung/originalnahe Neugenerierung. Gewählt: ruhige große Gesamtansicht als Liebhaberfahrzeug, dazu Innenraum, Felge und echtes Lackdetail.
- Der neue dunkle Benz ersetzt den weißen 190 E vollständig im aktiven Projektbereich und in der Galerie. Alte Dateien bleiben archiviert. Alte Innenraum-/Tankmuldenbelege gehören nicht zum neuen Auto; auch der bisherige Tankmulden-Schieber und sein isolierter JS-Code sind entfernt.
- Vier neue WebPs: Außenfoto IMG_8998 dezent mit integriertem image_gen bearbeitet und Kennzeichen neutralisiert; IMG_9002/9004/8988 als unveränderte Originalmotive verkleinert/exportiert. Keine erfundene Vorher-/Nachher-Chronologie, keine Modell-/Baujahrbehauptung. KI-Retusche knapp am Projekt und im Impressum benannt.
- Alle Animationen, Garagenbilder, Hotspots und anderen Referenzen unverändert. 26 Tests erfolgreich; Browser 1440/390, vier Galeriebilder, Schließen/Fokusrückkehr, kein Überlauf und keine Konsolenfehler geprüft.
- Lokale Vorschau mit Kundenordner als Wurzel: http://127.0.0.1:4820/black-magic-github/ . HttpListener des gemeinsamen PowerShell-Helfers war hier nicht unterstützt; Node-Ersatz verwendet denselben Port und dieselbe Wurzel.
- Historische Angaben unten zu vier Originalpaaren und 190 E sind dadurch überholt: aktiv bleiben zwei Lackkorrektur-Originalpaare und die neue vierteilige Liebhaberfahrzeug-Galerie.

## Morgen übernehmen

1. Repository `https://github.com/sideTwo/black-magic-detailer` auf dem eigenen GitHub-Konto öffnen. Zum Weiterarbeiten mit Git klonen; „Code → Download ZIP“ enthält ebenfalls den aktuellen Quellstand samt Medien, aber keine Git-Historie.
2. Keine Medien über den bisherigen Chat herunterladen: Alle aktiven Bilder, Logos, Schriften und Videos liegen im Repository unter `assets/`. Es gibt keine Laufzeitabhängigkeit von KI-Diensten, CDNs oder Zugangsdaten aus diesem Account.
3. Lokal einen statischen HTTP-Server starten, z. B. im Repo `python -m http.server 4820`, anschließend `http://localhost:4820/` öffnen. Keine npm-Installation erforderlich.
4. Im neuen Coding-Chat dieses Repository und diese Übergabe als Grundlage nennen. Nicht den alten Remake-Ansatz oder historische Videoentwürfe wieder aktivieren.

Vorschau: https://sidetwo.github.io/black-magic-detailer/ . Der Zugriff auf GitHub selbst muss über das eigene Konto bzw. die vorhandene Repository-Berechtigung möglich sein; die Codex-Sitzung überträgt keine Anmeldedaten.

Aktuelle Kontakt-E-Mail (Bilal, Domainkorrektur 30.11.2026): `info@black-magic-detailer.de`. Diese Adresse steht im Kontakt, im FAQ-Mail-Link, im Impressum und im Datenschutz. Die bisherige web.de-Adresse nicht wieder einsetzen. Website-Domain und Hosting bleiben gesondert zu bestätigen.

## Maßgebliche Dateien

| Datei | Zweck |
|---|---|
| `index.html` | Hauptseite, Referenzkarten, Inhalte, Leistungen, Kontakt |
| `app.js` | Projektgalerien, echte Vergleichspaare, Originalumschalter, Anfrage |
| `studio.css` | Layout unter der Garage, Referenzkacheln und Galerien |
| `garage-media.js` | Aktive sechs Filmabläufe und Lackbild-Vergleich |
| `garage-mobile.js` | Kleinere Videoquellen für Handy und Datensparmodus |
| `garage.js`, `video-start.js`, `garage.css` | Garagenlayout, Hotspots und gepufferter Videostart ab Sekunde 0 |
| `services.js`, `services.css` | Auswahl der neun Leistungen |
| `impressum.html` | Impressum und Bildhinweise |
| `datenschutz.html` | Hinweise für das tatsächliche GitHub-Pages-Hosting und den Kontaktablauf |
| `scripts/build-pages.cjs` | Website-Paket mit erforderlichen Medien erstellen |
| `.github/workflows/pages.yml` | Tests, Website-Paket und GitHub-Pages-Veröffentlichung bei Push auf main |

## Aktuell bestätigter Stand

- Die zusätzliche Tankmulden-Vorschaukachel unter dem Mercedes-Projekt wurde auf Bilals Wunsch entfernt. Der große Tankmulden-Schiebevergleich und das echte Originalpaar innerhalb der Mercedes-Galerie bleiben erhalten; keine zweite Kachel wieder ergänzen. Die verbleibende Innenraumkachel verwendet ein einspaltiges Layout.

- Hyundai ist auf Bilals Wunsch aus Referenzkarten und aktiver Galerie entfernt. Alte Bilddateien bleiben als Quellen erhalten.
- Referenzen: BMW (4), Audi TT (3 Polierschritte + 2 Innenraumfotos), Mercedes-Benz (3), Škoda (2), Lackkorrektur (2 Originalpaare), zusätzlich Mercedes-Benz 190 E (2 Einzelbilder + 2 Originalpaare).
- **Audi ist kein binäres Vorher/Nachher:** drei dokumentierte Polieraufnahmen, mit Originalfoto-Umschalter. Keine unbelegten Namen wie Grobschliff/Finish vergeben.
- Vier echte Originalpaare: Mercedes-Heckstoßstange Gesamtansicht und Detail sowie Mercedes 190 E Innenraum und Tankmulde. Unterschiedliche Aufnahmewinkel sind benannt. Nicht durch KI-Nachherbilder ersetzen.
- BMW-Beifahrerfußraum mit M-Einstiegsleiste gehört zu BMW. Leasingrückgabe verwendet das eindeutig erkennbare Mercedes-Cockpit. Keine Hyundai-/Škoda-Kofferräume vermischen.
- Vergleichsvorschau: verschachtelte Bilder brauchen explizit `width:100%;height:100%;object-fit:cover`, sonst erscheinen natürliche Bildgrößen als übergroßer Ausschnitt.
- KI-Hinweise auf ausdrücklichen Wunsch reduziert. Kurze lesbare Kennzeichnungen bleiben bei Garage/Filmen, künstlichen Lack-/Tankvergleichen und Symbolmotiven. Ausführliche Angaben unter `impressum.html#bildhinweise`, Footer nur Link. Fotobadges und große Erklärbox nicht wieder einbauen.
- Hero und Filmstart müssen dieselbe Bildfläche/Beschneidung behalten. Aktiver Hero V23; keine seitlichen Blur-/Maskenflächen und keine zusätzlichen Zooms beim Anklicken.
- Auto und Sitz bleiben stehen; Filme sind stumm. Bestehende akzeptierte Medien nicht ohne konkreten Auftrag neu generieren. Keine Käufe/Abos/Credit-Aufladungen.
- Videos starten über `video-start.js` erst nach sichtbarem Anfangsbild, Puffer und fertigem Übergang. Außenwäsche/Felgen/Kofferraum jeweils ein durchgehender Film, kein fehleranfälliger zweiter Player beim Behandlungsbeginn.
- Desktop-Pins: Polieren 0.56/0.485; Keramik 0.615/0.53; Leder 0.405/0.415; Wäsche 0.80/0.54; Felge 0.505/0.711; Kofferraum 0.14/0.45. Separate mobile Koordinaten in HTML erhalten, Trefferflächen nicht zusammenrücken.
- Typografie beibehalten: Manrope; Barlow Condensed für Garage. Kein erneutes Komplett-Remake.

## Prüfen und veröffentlichen

Mit vorhandenem Node.js:

```sh
node --test --test-isolation=none tests/gallery.test.cjs tests/garage.test.cjs tests/mobile-media.test.cjs tests/services.test.cjs tests/video-start.test.cjs
```

Zuletzt 26 Tests erfolgreich. Abschlussrunde am 17.11. im ChatGPT-Browser bei 1440 × 900 und 390 × 844 geprüft: Hero, Referenzvorschau, Lack-Originalpaare, Audi-Originalumschalter, Filme ab 0 und bis zum Ende/Zurück sowie mobile Anfrage bis zur vorbereiteten WhatsApp-Nachricht. Keine Nachricht versendet. Details und verbleibende Prüfgrenzen in AUDIT-2026-11-17.md. Ein physisches iPhone-/Androidgerät, Safari und eine gedrosselte Verbindung sind noch separat zu prüfen.

Für ein neues, **leeres** Ausgabeverzeichnis:

```sh
node scripts/build-pages.cjs --out ../black-magic-webpaket
```

Der Parameter lautet **`--out`**, nicht `--output`. Neue Dateien vor dem Paketbau mit Git vormerken: Der Helfer verwendet `git ls-files`. Das erzeugte Paket enthält die Website; alte unbenutzte Videos werden aus dem Paket ausgelassen, bleiben aber im Repository. Zur weiteren Bearbeitung das Repository verwenden, zum Übertragen auf einen statischen Hoster das erzeugte Paket.

Vor jedem Push `git fetch origin`, Stand vergleichen, nie Force-Push. Push auf `main` löst die vorhandene Pages-Pipeline aus. Keine Änderungen an Filmen allein wegen eines Layout-/Hinweiswunschs.

## Noch nicht live geschaltet / Entwürfe

- Abschlussrunde vom 17.11.: E-Mail im Impressum und Datenschutzseite ergänzt; Datenschutz im Footer und bei der Anfrage verlinkt. Keine bestätigten AV-Verträge oder pauschale Rechtsfreigabe behaupten. Vertragliche Hosting-/E-Mail-/Messenger-Konfiguration muss der Betreiber bestätigen.
- Die Hauptseite und beide Rechtstexte sind als Vorschau mit `noindex, follow` versehen. Keine `robots.txt`-Sperre davorlegen, sonst kann die Suchmaschine das noindex nicht lesen. Das ist keine Zugangssperre: Website und Repository bleiben öffentlich erreichbar.
- Vor dem echten Domain-Launch: Domain/DNS/HTTPS und tatsächliches Hosting bestätigen, Canonical/OG-URLs und Sitemap umstellen, Datenschutzhinweise dem Hoster anpassen und nur auf der freigegebenen Hauptseite die Vorschau-Indexierungssperre entfernen. Historische Prüfseiten bleiben noindex. Kein fertiges ALL-INKL-Livepaket behaupten.
- Kein Film wird mehr automatisch nach Seitenaufruf vorgeladen. `garage.js` bereitet erst bei Zeiger-/Tastaturabsicht vor; gepufferter Start bei 0 bleibt erhalten. Der Hauptbutton benennt WhatsApp vor Beginn der Anfrage.
- Bilal bestätigt am 17.11.: Besichtigung, Ablauf, Dauer, Termin, Abgabe und Abholung werden direkt mit Tim über WhatsApp besprochen. Die FAQ benennt diesen Weg ausdrücklich; keine pauschalen Zeiten, Kosten oder Werkstattadressen ergänzen. Die Impressumsadresse nicht ungeprüft als Werkstattadresse bewerben. Telefon und E-Mail bleiben Kontaktalternativen.

- Die beiden Dateien `assets/garage/keramik-vergleich-rechts-v1.webp` und `assets/garage/keramik-vergleich-rechts-versiegelt-v1-1080p.mp4` sind gesicherte, bisher unbenutzte Entwürfe. **Kein Auftrag, sie in den aktiven Keramikfilm einzubauen.**
- Weitere einzelne HTML-Prüfseiten im Repository sind historische Entwürfe, nicht die Hauptseite. Maßgeblich sind `index.html` und `garage-media.js`.
- Domainauftrag `black-magic-detailer.de`: KAS/DNS-Status noch klären. GitHub Pages ist die bestätigte Vorschau; kein abgeschlossener Domain-Launch behauptet.
- Kontaktablauf führt derzeit zu WhatsApp. Eine spätere Umstellung auf ein echtes Formular muss zum tatsächlichen Hoster passen; keine fertige PHP-Anbindung behaupten.
- Lokale Rohfotos, generierte PNG-Master, Prompts und das gemeinsame Obsidian-Brain liegen zusätzlich auf Bilals Rechner außerhalb dieses Repos. Diese Dateien bleiben nach dem Accountwechsel lokal verfügbar, sind aber nicht alle öffentlich hochgeladen. Die Website selbst ist vollständig aus dem Repository wiederherstellbar. Rohfotos mit Kennzeichen und Zugangsdaten nicht ins öffentliche Repository kopieren.

## Shirtlogo vom 23.11.2026

Auf Bilals Wunsch das vorhandene Black-Magic-Logo klein auf Tims linke Brust retuschiert. Neue Datei assets/tim-portrait-shirtlogo-v3.webp im Tim-Abschnitt und Kontaktporträt. Ursprüngliches Porträt erhalten; keine Animation geändert. Integriertes image_gen, PNG-Master privat im Codex-Arbeitsbereich, WebP 1086 × 1448.

## Seitliche Hintergrundvideos vom 23.11.2026

Bilal hat Variante 1 freigegeben. ambience.css/ambience.js ergänzen eine fixe, weich maskierte Randfläche unter den bestehenden Inhalten. Referenzen/Tim/FAQ links Wasser, Leistungen/Kontakt rechts Politur. Originale unverändert; keine neuen kostenpflichtigen Render. Quelle: private Artlist Nahaufnahmen/waesche-nah-1080p.mp4 ab 3,1 s für 2,8 s sowie politur-tattoo-1080p.mp4 ab 0,15 s für 2,6 s, jeweils vorwärts/rückwärts als ruhiger Loop; Exporte 768×432/24 fps/stumm, zusammen ca. 614 KiB. Poster zusammen 26 KiB.

- Start im Hero ohne Hintergrund-MP4-Anforderung; erst im Inhaltsbereich wird der aktive Clip zugewiesen. Maximal ein Hintergrundvideo läuft; inaktive Seite, versteckter Tab und offene Galerie/Hauptfilm pausieren.
- Pause-Taste unten rechts; lokale Präferenz bmd-ambient-paused, im Datenschutz erklärt. Handy bis 760 px, reduzierte Bewegung und Datensparmodus: nur Poster, keine automatische Videoanforderung. Bei nachträglicher Aktivierung pausiert ein schon geladener Clip.
- KI-Visualisierung kurz am Hintergrund und Bildhinweise im Impressum. Hauptfilme, Hero, Pins, Fotos und Typografie unverändert. Bestehende Abschnittshintergründe nur gezielt durchlässig gemacht.
- 29 Tests bestanden, davon drei neue Lifecycle-Prüfungen in tests/ambience.test.cjs (auch CI). Browser 1440/390: Bewegung/Seitenwechsel, Pause/Resume, Galerie- und Filmöffnung, mobile Null-Videoquellen, kein Überlauf/Konsolenfehler. Lesbarkeit/Hierarchie/Ruhe/Handy bewertet mit mindestens 4/5; reale Geräte/Safari weiter ungetestet.
## Kontakt und Hintergrund-Loops vom 30.11.2026

Bilal korrigiert die Mail-Domain auf black-magic-detailer.de; vorhandenes info als Postfachname beibehalten. Aktuell info@black-magic-detailer.de in Kontakt, FAQ-Mail-Link, Impressum und Datenschutz. Die frühere Mannheim-Adresse ist überholt. Keine Postfachanlage oder Zustellprobe durchgeführt.

Loop war bereits gesetzt; Tims gelegentlicher Stillstand war im Browser nicht reproduzierbar. Der bisherige Controller startete unerwartet pausierte Clips nur beim nächsten Scroll-/Resize-Ereignis erneut. Jetzt automatische Prüfung alle 1,5 s, expliziter Neustart am Ende, Wiederaufnahme bei Seiten-/Online-Rückkehr. Bei sechs Sekunden unverändertem Medienzeitpunkt begrenztes Neuladen (maximal zwei Versuche pro Stillstand, 15 s Abstand). Bewusstes Pausieren, Galerie/Film, versteckter Tab und statische Mobil-/Reduced-Motion-/Datensparmodi bleiben ausgenommen. Originalvideos unverändert. Cacheversion ambience.js=20261130-1.

## Direkter Rückweg zur Garage vom 30.11.2026

Bilal möchte die Animation ohne vorheriges Scrollen schließen. Die vorhandene cinema-top mit Zur-Garage-Button ist bei offener eingebetteter Animation jetzt fest unten rechts im Viewport, 48 px Trefferhöhe und Safe-Area-Abstand. Beim normalen Schließen wird garage-photo sofort ins Blickfeld gescrollt, Fokus geht zurück zum Auslöser. Kontakt-/Wissensausstiege behalten ihre eigenen Ziele. Keine Medien-/Pinänderung. Browser: alle sechs Kategorien bei 1440/390, sofortige Rückkehr, Rückkehr nach Scrollen, kein Überlauf oder Konsolenfehler; 31 Tests bestanden. Cache garage.css/garage.js: return-20261130-1.

## Transparente Animationstexte vom 01.12.2026

Bilal hat die reservierte Lesespalte ausdrücklich abgelehnt: Die Animation soll bildfüllend bleiben, Text mit transparentem Kontrast direkt darüber. film-layout.css stellt den Film wieder über die volle Playerfläche dar (cover, auch mobil). Kurze Textkarten haben einen halbtransparenten dunklen Hintergrund und liegen am Rand; Politur/Kofferraum rechts, übrige links. Bedienelemente und Zur Garage bleiben ohne Scrollen erreichbar. Keine Mediendateien geändert. garage.js setzt die Kategorie für die Kartenposition.

Prüfung dieser Korrektur: 31 bestehende Tests erfolgreich. Leder am Desktop und bei 390×844 visuell geprüft, Film füllt die Fläche, transparenter Hintergrund bestätigt, kein horizontaler Überlauf, Rückweg funktioniert. Physische Geräte/Safari nicht separat geprüft. Cache garage.js und film-layout.css: overlay-20261201-2. Die frühere Lesespalte und deren Prüfaussagen gelten nicht für diesen Stand.

## Originalauflösung auf großen Bildschirmen vom 01.12.2026

Bilal beauftragt die Rückkehr zur vorhandenen Originalauflösung. garage.js verwendet bei mehr als 760 CSS-Pixeln die Originalquelle aus garage-media.js; bis 760 px oder bei aktivem Datensparmodus die kleineren Exporte aus garage-mobile.js. Politur, Leder und Keramik damit wieder in vorhandener 4K-Auflösung auf Desktop; Felgen, Kofferraum und Außenwäsche haben weiterhin ihre vorhandenen 1080p-Gesamtfilme. Keine Videos neu kodiert oder hochskaliert. Textüberlagerung und übriges Layout unverändert. Cache garage.js: quality-20261201-1.

Prüfung: 32 Tests erfolgreich, einschließlich Desktop-/Handy-/Datenspar-Auswahl. Im Browser Leder, Politur und Keramik mit 3840×2160 und laufender Wiedergabe bestätigt; Handy-Leder mit 1920×1080 bestätigt.

## Lackfoto-Rahmen vom 01.12.2026

Bilal beanstandet breite dunkle Seitenflächen neben dem Hochformat-Lackfoto. Ursache: Bildbreite 100% bei max-height 580px und contain. .enthusiast-paint ist jetzt maximal 435px breit und zentriert; das Bild folgt mit height:auto seinem originalen 3:4-Format. Keine Bildbearbeitung oder Motivbeschneidung. Browser Desktop 435×580, Handy ca.330×440, kein horizontaler Überlauf; Galerie öffnet und schließt. Cache studio.css: paint-frame-20261201-1.

## Benz, Porträt und Footer vom 01.12.2026

Bilal liefert erneut die Benz-Außenaufnahme und das stehende Daumen-Porträt: Benz möglichst originalgetreu vor passenden Hintergrund setzen, Brustlogo kleiner, Hero-Gesicht mehr wie im Porträt. Integriertes Imagegen: Benz vor ruhigem dunklem Studiohintergrund (assets/projects/benz-liebhaber-aussen-studio-v2.webp), Porträtlogo ungefähr 65% (assets/tim-portrait-shirtlogo-v4.webp), Hero-Gesicht anhand des Porträts (assets/garage/tim-garage-gesicht-v24-1080.webp). Nicht pixelidentische generative Bearbeitung; keine neuen oder bearbeiteten Filme. Hero-Ausgabe 1672×941, Webexport passend zur bisherigen 1920×1080-Komposition; kein neuer 4K-Render. Bestehende 4K-Quellenwahl bleibt aktiv. Alte Assets bleiben erhalten. Projekt-/Galeriebild und Hero-Poster konsistent aktualisiert, Bildhinweise angepasst.

Footerursache: fixed ambient-stage z-index 0 wurde über dem unpositionierten Footer gezeichnet. Footer jetzt position:relative/z-index:1 mit deckendem dunklem Hintergrund. Links 15px, hell #eeeae2 auf #0b0c0c (Kontrast 16,33:1), Trefferhöhe 44px und Unterstreichung; 80px unterer Abstand zu schwebenden Bedienelementen.

32 Tests erfolgreich, Browser Desktop/390px: Hero, unveränderte Leder-4K-Wiedergabe, Benzmotiv und Galerie, verkleinertes Porträtlogo, Impressumslink und mobiler Footer ohne Überdeckung/Überlauf geprüft, keine Konsolenfehler. Bilddateien und Bearbeitungsanweisungen im Codex-Arbeitsbereich outputs/bildbearbeitungen-20261201.md. Cache studio.css portrait-benz-20261201-1, garage-media.js portrait-20261201-1, app.js benz-studio-20261201-1.
