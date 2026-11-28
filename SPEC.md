# SPEC – Satzbau-Trainer (Deutsch, Klasse 7)

## Ziel

Eine kleine Lern-App im Browser für die Deutsch-Klassenarbeit „Satzbau“, 7. Klasse Gymnasium.
Sie fragt den Stoff der Probeklassenarbeit ab und trainiert gezielt die Fehler, die dort passiert sind.

Themen (Schulbuch-Seiten):

| Thema | Seiten | Inhalt |
|---|---|---|
| Satzglieder | S. 251 | Umstellprobe, Prädikat (auch zweiteilig), Subjekt, Akkusativ- und Dativobjekt |
| Adverbiale Bestimmungen | S. 252/253 | Zeit, Ort, Art und Weise, Grund |
| Attribute | S. 254 | Adjektiv-, präpositionales und Genitivattribut, Apposition, Bezugswort |
| Relativsätze | S. 266/267 | Relativpronomen, Bezugswort, nachgestellt/eingeschoben, das/dass |
| Kommas | S. 288–292 | Haupt- und Nebensatz, eingeschobener Relativsatz, Nebensatz vorne, Aufzählung, aber |

## Fehleranalyse der Probeklassenarbeit (Grundlage für „Fehler-Training“)

| # | Fehler | Ursache | Training (`fokus: true`) |
|---|---|---|---|
| 1 | „Wegen des starken Regens“ als Dativobjekt markiert | Präpositionalgruppe für ein Objekt gehalten | sg-l3, sg-mc1–3, sg-gap1 |
| 1 | „heute“, „im Haus“, „am Samstag“, „sorgfältig“, „das Fahrrad“ ohne Beschriftung | unvollständig gearbeitet | sg-l3, sg-l4 (alle Kästchen nötig) |
| 1 | „konzentriert“ als Prädikat | Wort sieht wie ein Verb aus | sg-l5, sg-mc4 |
| 1, 7 | „an ihren Aufgaben“ und „mit ihm“ als Dativobjekt | Dativ nach Präposition ≠ Dativobjekt | sg-mc1–3, sg-l8 |
| 2 | „auf dem Schulhof“ nicht markiert | Satz nicht bis zum Ende geprüft | ab-l1, ab-l5, ab-l7 |
| 3 | Aufgabe nicht bearbeitet | Attribute unsicher / Zeit | at-t1–4, at-mc1–4 |
| 4 | „mit“ statt „dem“ eingekreist | Präposition für das Relativpronomen gehalten | rs-t2, rs-t4 |
| 5 | Komma vor „der“ fehlt, Verb „hat“ fehlt am Ende | Satzbau im Relativsatz | rs-o1 |
| 5 | „die Frau, dessen …“, Verb fehlt, nicht eingeschoben | Genus vom Bezugswort, Aufgabenstellung | rs-o2, rs-g1, rs-g2, rs-mc1 |
| 6 | Definition AB nur „wie, wo und wann“ | „Grund“ und der Begriff „Umstände“ fehlen | ab-mc1, ab-mc2 |
| 7 | „Der man mit der grüner Tasse.“ | kein Prädikat, falsche Endung | sg-mc8, at-gap1 |
| 8 | Kommas nach „Tier“ und nach „war“ fehlen | eingeschobener Relativsatz, Nebensatz vorne | km-c3, km-c4, km-c6, km-c7, km-c10, km-c12, km-mc1–2 |

## Nutzung

- `index.html` im Browser öffnen (Doppelklick genügt, kein Server nötig). Läuft offline, nur die Schrift „Lexend“ lädt von Google Fonts; fehlt das Internet, wird eine Systemschrift genommen.
- Für Handy und Tablet ausgelegt (ab 320 px Breite), Bedienung durch Antippen.

## Modi

1. **Fehler-Training** – alle Fragen mit `fokus: true`, gemischt.
2. **Probe-Klassenarbeit** – 15 Fragen, 3 pro Thema; Fragen, die zuletzt falsch oder noch nie beantwortet waren, kommen bevorzugt dran.
3. **Thema üben** – alle Fragen eines Themas, gemischt. Ein Fortschrittsbalken zeigt den Anteil der Fragen, die zuletzt richtig beantwortet wurden.

Ablauf pro Frage: beantworten → **Prüfen** → Rückmeldung (richtig/falsch, Musterlösung, Erklärung) → **Weiter**.
Falsch beantwortete Fragen werden einmal am Ende wiederholt („🔁 Nochmal“); diese Wiederholung zählt nicht zur Punktzahl.

Ergebnis: Punkte beim ersten Versuch, 0–3 Sterne (ab 50 / 70 / 90 %), die Merkregeln der Themen mit Fehlern, eine Liste der Fehler mit Erklärung und der Knopf **Fehler nochmal üben**.

## Fragetypen

| Typ | Bedienung | Richtig, wenn … |
|---|---|---|
| `mc` | eine von mehreren Antworten wählen (Reihenfolge wird gemischt) | die gewählte Antwort die richtige ist |
| `label` | Etikett (Farbe) wählen, dann Satzteile antippen | jedes Satzteil das richtige Etikett hat (bei `adverbial`: Satzteile ohne AB bleiben leer) |
| `tap` | Wörter antippen (an/aus) | genau die richtigen Wörter gewählt sind |
| `comma` | Lücken zwischen Wörtern antippen → Komma an/aus | genau die richtigen Kommas gesetzt sind |
| `gap` | Lückentext mit Auswahlliste | jede Lücke stimmt |
| `order` | Kacheln (Wörter + Satzzeichen) in Reihenfolge antippen; optional mit Ablenker-Kacheln | der gebaute Satz einer der Lösungen in `answers` entspricht |

## Datenformat (`fragen.js`)

Gemeinsame Felder: `id` (eindeutig), `type`, `q` (Aufgabentext, `\n` erlaubt), `explain` (Erklärung), optional `fokus: true`. Das Feld `topic` wird beim Eintragen ins Thema gesetzt.

```js
{ type: "mc", options: ["richtig", "falsch", …], answer: 0 }
{ type: "label", labels: "satzglied" | "adverbial", parts: [["Der Vater", "S"], ["repariert", "P"], …] } // null = kein Etikett
{ type: "tap", text: "Das Haus [am] [See] gehört …" }       // [eckige Klammern] = richtige Wörter
{ type: "comma", text: "Wenn es regnet, bleiben wir zu Hause." } // geschriebene Kommas = Lösung
{ type: "gap", text: "Die Frau, {deren|dessen|die} Tochter …" }  // erste Option = richtig
{ type: "order", answers: ["Die Frau, deren …, steht dort."], extra: ["dessen"] }
```

Etiketten-Sets (`LABELS`):

- `satzglied`: S, P, AO, DO, AB
- `adverbial`: Zeit (blau), Ort (grün), Art und Weise (gelb), Grund (rot) – die Farben wie in der Probearbeit

Jedes Thema in `THEMEN` hat `id`, `name`, `emoji` und `merke` (Merkregeln für die Ergebnisseite).

## Speicherung

`localStorage` unter dem Schlüssel `satzbau-trainer-v1`: `{ [id]: { r: Anzahl richtig, f: Anzahl falsch, last: true|false } }`.
Ist der Speicher blockiert (z. B. im privaten Modus), funktioniert die App trotzdem, nur ohne Fortschritt. Auf der Startseite gibt es „Fortschritt zurücksetzen“.

## Dateien

| Datei | Inhalt |
|---|---|
| `index.html` | Grundgerüst |
| `style.css` | Gestaltung (Farben wie das Theme `colorfull` der Präsentation) |
| `logik.js` | reine Logik ohne Bildschirm: Zerlegen der Texte, Musterlösung, Bewertung (läuft auch in Node) |
| `fragen.js` | Themen, Merkregeln, Fragenkatalog |
| `app.js` | Oberfläche, Modi, Speicherung |
| `pruefen.js` | prüft den Fragenkatalog: `node pruefen.js` |
| `test-ui.js` | Browser-Test mit Playwright: löst jede Frage über die Oberfläche: `node test-ui.js` |

## Neue Fragen ergänzen

1. In `fragen.js` beim passenden Thema einen Eintrag mit neuer `id` anlegen.
2. `node pruefen.js` ausführen: Prüft unter anderem doppelte IDs, ungültige Etiketten und ob die Musterlösung als richtig erkannt wird.
3. Optional `node test-ui.js` ausführen (braucht `npm i playwright`).

## Nicht vorgesehen

- keine Anmeldung, kein Server, keine Übertragung von Daten
- keine freien Texteingaben mit automatischer Korrektur (zu fehleranfällig); stattdessen Satz bauen mit Kacheln
