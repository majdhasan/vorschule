# Berli – Vorschule bis 3. Klasse

Spielerisches Lernen für Kinder in Berlin, auf Deutsch oder Italienisch (Eltern wählen eine Sprache).
Läuft als PWA im Browser (iPad, Android-Tablet, Laptop) – alles offline, keine Accounts, keine Werbung, kein Tracking (nur anonyme Zählstriche, siehe unten).
Fortschritt liegt nur im `localStorage` des Geräts.

## Starten

```bash
npm install
npm run dev        # http://localhost:5173
npm run build      # Produktions-Build nach dist/
npm run preview    # Build lokal testen
```

Auf dem Tablet: Seite öffnen → „Zum Home-Bildschirm hinzufügen“. Danach startet die App wie eine native App.

## Was drin ist

Berli, der Berliner Bär, spricht alle Vorschul-Aufgaben vor (Browser-Sprachausgabe), sodass das Kind noch nicht lesen können muss.

**Klasse**: Nach dem Namen wird beim ersten Start die Klasse gewählt: Vorschule, 1., 2. oder 3. Klasse (später im
Elternbereich änderbar). Jede Klasse hat eigene Linien, Spiele und drei eigene Stufen (`src/data/grades.ts`); beim Wechseln
bleibt der ganze Fortschritt erhalten. Geschwister im Familien-Ausflug bekommen für ihre Klasse eigene Linien und Stempel.
Beim Lesen und Rechtschreiben liest Berli die gesuchten Wörter und Texte absichtlich nicht vor.

**Eine Sprache**: Beim ersten Start (und jederzeit im Elternbereich) wählen Eltern Deutsch oder Italiano. Dann läuft
alles in dieser Sprache – Texte, Stimme und Spielinhalte: italienische Anlaute, Reime, Silben und Buchstabennamen,
nur Buchstaben des italienischen Alphabets beim Nachspuren. Der Fortschritt bleibt beim Wechseln erhalten
(`src/lib/i18n.ts`, `t(de, it)`).

So funktioniert Berli:

- **Berlis Bahn** mit 8 Linien pro Klasse (`src/data/path.ts`). Jede Linie: Lektionen → **großes Quiz** (alle Spiele der Linie
  gemischt) → **Wundertüte** (zweimal antippen). Die Strecke scrollt automatisch zur aktuellen Lektion; die
  Linien-Kopfzeile bleibt oben stehen und hat einen „Weiter“-Knopf.
- **Stempel**: Wiederholen einer geschafften Lektion spielt sie eine Stufe schwerer. ●○○ → ●●○ → ●●● = ⭐ Profi.
- **Lektion**: Falsch → die Antwort wird markiert, nochmal versuchen auf derselben Frage. Nach zwei Fehlversuchen
  zeigt Berli die Lösung, die Frage kommt am Ende noch einmal. Kein Herz-System, keine Sperre.
  Soundeffekte und Vibration.
- **Ende einer Lektion**: gefahrene km, Bonus-Chips, ⭐⭐⭐, dann „Tage mit Berli“ 🐾 und Berlis Heute-Zettel.
- **Heute-Zettel**: täglich das km-Tagesziel plus zwei wechselnde Aufgaben. Alles geschafft → Wundertüte mit 🌰 und Sticker.
- **Kastanien 🌰** für Lektionen, Wundertüten, den Heute-Zettel und Medaillen. Im **Kiosk**: Sticker, Kleidung für
  Berli, Landschaften.
- **Album**-Tab: Profil, Sticker in Sets (mit seltenen Stickern und Set-Bonus), Medaillen in drei Stufen.
- **Spielplatz**-Tab: jedes Spiel in jeder Stufe, „🎧 Nur hören“-Modus, **Fehler üben** mit den Fragen, die noch schwer waren.
- **Familien-Ausflug**: bis zu drei Erwachsene/Geschwister fahren mit, alle km zählen zusammen; Montag beginnt ein neuer Ausflug.
- **Sicherung** im Elternbereich: Fortschritt als Datei speichern und wieder laden.

| Bereich | Spiel | Trainiert |
|---|---|---|
| Sprache | Anlaute | Anfangslaute hören, Buchstaben zuordnen |
| Sprache | Reime | Reimwörter erkennen |
| Sprache | Silben klatschen | Wörter in Silben gliedern |
| Sprache | Buchstaben | Groß-/Kleinbuchstaben, Buchstaben des eigenen Namens |
| Sprache | Nachspuren | Buchstaben & Zahlen in Schreibreihenfolge nachfahren: nummerierte Striche, Pfeile, 👀-Vorführung |
| Zahlen | Zählen | Mengen bis 20, mit Punktbildern |
| Zahlen | Mehr oder weniger | Mengen vergleichen |
| Zahlen | Plus und Minus | Rechnen bis 10 mit Punkten, Minus zum Wegstreichen |
| Zahlen | Formen & Farben | Formen und Farben mit korrekten Artikeln und Endungen |
| Zahlen | Uhrzeit | Volle Stunden |
| Denken | Muster | Muster erkennen und fortsetzen |
| Denken | Memory | Konzentration, Merkfähigkeit |
| Welt | Tage & Jahreszeiten | Wochentage, Jahreszeiten, Tagesablauf |
| Welt | Mein Berlin | Fernsehturm, Spree, Ampelmännchen, 112 … |
| Welt | Schulweg & Schule | Ampel, Zebrastreifen, Schulranzen, Schulregeln |

Dazu kommen in den Klassen 1 bis 3 (Inhalte in `src/data/school/`):

| Bereich | Spiel | Trainiert |
|---|---|---|
| Sprache | Lesen | Wörter, Sätze und Texte selbst lesen |
| Sprache | Richtig schreiben | Rechtschreibung Schritt für Schritt |
| Sprache | Der, die, das | Artikel, Einzahl und Mehrzahl |
| Sprache | Wörter-Werkstatt | Wortarten, Verbformen, Zeiten, Satzteile |
| Zahlen | Zahlen | Mengen, Nachbarn, Stellenwerte, Runden |
| Zahlen | Einmaleins | Malnehmen und Teilen |
| Zahlen | Geld | Münzen und Scheine, Preise, Rückgeld |
| Zahlen | Messen | Längen, Gewichte, Liter, Zeit |
| Denken | Rechengeschichten | Sachaufgaben |
| Welt | Natur & Wissen | Tiere, Pflanzen, Körper, Wetter, Technik |

Viele Vorschul-Spiele wachsen mit, zum Beispiel Plus und Minus bis 20, 100 und 1000 oder die Uhr bis zur Minute.

Jedes Spiel hat 3 Stufen pro Klasse. Im freien Üben gilt: zwei starke Runden hintereinander → eine Stufe höher, zwei schwache → eine
Stufe zurück. Auf Deutsch sprechen Lautspiele Laute („mmm“), keine Buchstabennamen; auf Italienisch Buchstabennamen („emme“).

## Elternbereich

Unten rechts auf „Eltern“, dann eine Malaufgabe lösen. Dort: Sprache der App, Name und Avatar des Kindes,
Sprachausgabe, Stimmenwahl, Tagesziel (10–50 XP), optionales Tageslimit an Lektionen, Familien-Liga-Mitglieder,
XP der letzten 7 Tage mit „Woran üben“, Fortschrittstabelle pro Spiel, Berliner Schulerwartungen, Zurücksetzen.

## Anonyme Zählung

Berli zählt mit, ohne persönliche Daten: Die App meldet dem eigenen Server einzelne Tatsachen („2. Klasse gestartet“), und der
schreibt pro Meldung nur Monat und Tatsache auf (`2026-12 start/2/c`). Kein Name (auch nicht verschlüsselt), keine IP-Adresse,
keine Kennung, keine Uhrzeit, keine Cookies; für `/vorschule/` ist auch das normale Zugriffsprotokoll aus.

- **Immer**: Start in einer Klasse (Kind oder Geschwister) und die Sprache.
- **Nur wenn ein Erwachsener beim Start oder im Elternbereich Ja gesagt hat**: Fahrten und Sterne pro Spiel, Abbrüche, geschaffte
  Linien, gespielte Tage, Tageszeit. Browser mit „Global Privacy Control“ oder „Do Not Track“ werden nie gezählt.
- Code: `src/lib/count.ts`, Server: `scripts/nginx-counts.conf`, Erklärung für Eltern: `src/components/CountInfo.tsx`
  (bitte immer zusammen ändern; der Server nimmt nur Tatsachen von seiner Liste an).

```bash
npm run stats             # Auswertung aller Monate
npm run stats -- 2026-12  # ein Monat
```

## Technik

Vite + React 19 + TypeScript, Zustand (persistiert), canvas-confetti, vite-plugin-pwa.
Alle Bilder sind Emojis, Sprachausgabe über die Web Speech API – daher keine Assets und kein Backend.

```
src/
  data/        Wörter (de/it/Emoji/Silben/Anlaut), Reimgruppen, Berlin- und Schulweg-Quiz, Sticker
  components/  ChoiceGame (gemeinsamer Spielrahmen), Mascot, Shape, Clock, EndScreen
  games/       ein Spiel pro Datei + Registry in index.ts
  screens/     Welcome, Home, GameScreen, Stickers, Parents
  lib/         speech, store, util
```

Neues Spiel hinzufügen: Komponente mit `GameProps` schreiben, die `ChoiceGame` mit einer Liste von `Round`s rendert,
und in `src/games/index.ts` eintragen.

## Deployment

Live unter **https://meramie.cc/vorschule/** (Hetzner, nginx-Gateway des meracoach-Stacks, Verzeichnis `html/meramie/vorschule/`).

```bash
DEPLOY_SSH_OPTS="-o IdentityAgent=none -o UseKeychain=yes -o IdentitiesOnly=yes" scripts/deploy.sh
```

Baut mit `VITE_BASE=/vorschule/`, lädt `dist/` per tar über ssh hoch und tauscht das Verzeichnis atomar aus. Kein Neustart nötig.
Der nginx-`location /vorschule/`-Block liegt in `nginx/gateway.conf` des meracoach-Repos auf dem Server.
