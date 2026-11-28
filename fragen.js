/* Satzbau-Trainer – Fragenkatalog. Format: siehe SPEC.md */
(function (root) {
    "use strict";

    var LABELS = {
        satzglied: [
            { k: "S", name: "Subjekt", farbe: "#3b7dd8" },
            { k: "P", name: "Prädikat", farbe: "#e0665a" },
            { k: "AO", name: "Akkusativobjekt", farbe: "#2f9e6a" },
            { k: "DO", name: "Dativobjekt", farbe: "#d99a1e" },
            { k: "AB", name: "Adverbiale", farbe: "#2b9aa8" },
        ],
        // Farben wie in der Probearbeit
        adverbial: [
            { k: "Z", name: "Zeit", farbe: "#3b7dd8" },
            { k: "O", name: "Ort", farbe: "#2f9e6a" },
            { k: "A", name: "Art und Weise", farbe: "#d4a800" },
            { k: "G", name: "Grund", farbe: "#e0665a" },
        ],
    };

    var THEMEN = [
        {
            id: "satzglieder", name: "Satzglieder", emoji: "🧱",
            merke: [
                "Umstellprobe: Was beim Umstellen zusammenbleibt, ist ein Satzglied.",
                "Prädikat zuerst suchen – es steht im Aussagesatz an Position 2 (und manchmal noch ein Teil am Ende).",
                "Wer oder was? → Subjekt · Wen oder was? → Akkusativobjekt · Wem? → Dativobjekt",
                "Steht eine Präposition davor (mit, an, bei …), ist es KEIN Dativobjekt!",
            ],
        },
        {
            id: "adverbiale", name: "Adverbiale Bestimmungen", emoji: "🧭",
            merke: [
                "Adverbiale Bestimmungen geben die näheren Umstände an.",
                "Wann? → Zeit · Wo/Wohin? → Ort · Wie? → Art und Weise · Warum? → Grund",
                "Ort, Zeit, Art und Grund – die Umstände machen's rund!",
                "Lies den Satz bis zum Ende – oft steckt hinten noch eine!",
            ],
        },
        {
            id: "attribute", name: "Attribute", emoji: "🏷️",
            merke: [
                "Ein Attribut beschreibt ein Bezugswort (meist ein Nomen) genauer: „Was für ein …?“",
                "Attribute kleben am Nomen wie Kaugummi am Schuh – sie sind nur Teil eines Satzglieds.",
                "Adjektivattribut (der freundliche Lehrer) · präpositionales Attribut (das Haus am See) · Genitivattribut (der Hund meines Nachbarn) · Apposition (das Buch, ein Krimi, …)",
            ],
        },
        {
            id: "relativ", name: "Relativsätze", emoji: "🔗",
            merke: [
                "Relativsatz = Nebensatz, der ein Nomen erklärt. Er beginnt mit der/die/das, dessen/deren, dem, den …",
                "Geschlecht und Zahl vom Bezugswort – den Fall bestimmt der Relativsatz.",
                "Die Frau → deren · der Mann / das Kind → dessen",
                "Das gebeugte Verb steht am Ende. Eingeschoben → zwei Kommas!",
                "„mit dem“: mit ist die Präposition, dem ist das Relativpronomen.",
            ],
        },
        {
            id: "kommas", name: "Kommas", emoji: "✏️",
            merke: [
                "Verb am Schluss? Komma muss! (zwischen Hauptsatz und Nebensatz)",
                "Nebensatz vorne → Verb, Komma, Verb: „Obwohl es klein war, konnte es …“",
                "Eingeschobener Relativsatz → ZWEI Kommas: „Das Tier, das er wollte, war süß.“",
                "Vor aber, sondern, doch – ein Komma braucht es noch!",
            ],
        },
    ];

    var F = [];
    function add(topic, list) {
        list.forEach(function (q) { q.topic = topic; F.push(q); });
    }

    /* ───────────── 1 · Satzglieder ───────────── */
    add("satzglieder", [
        {
            id: "sg-l1", type: "label", labels: "satzglied",
            q: "Bestimme die Satzglieder.",
            parts: [["Der kleine Hund", "S"], ["bellt", "P"], ["jeden Morgen", "AB"], ["laut", "AB"], ["im Garten", "AB"]],
            explain: "Wer bellt? → der kleine Hund (S). Wann? jeden Morgen · Wie? laut · Wo? im Garten → drei adverbiale Bestimmungen.",
        },
        {
            id: "sg-l2", type: "label", labels: "satzglied",
            q: "Bestimme die Satzglieder.",
            parts: [["Meine Schwester", "S"], ["schenkt", "P"], ["ihrer Freundin", "DO"], ["zum Geburtstag", "AB"], ["ein Buch", "AO"]],
            explain: "Wem schenkt sie etwas? → ihrer Freundin (DO). Wen oder was? → ein Buch (AO). Wann/Warum? → zum Geburtstag (AB).",
        },
        {
            id: "sg-l3", type: "label", labels: "satzglied", fokus: true,
            q: "Bestimme ALLE Satzglieder – kein Kästchen leer lassen!",
            parts: [["Wegen des starken Regens", "AB"], ["bleiben", "P"], ["die Kinder", "S"], ["heute", "AB"], ["im Haus", "AB"]],
            explain: "Warum bleiben sie? → wegen des starken Regens = AB des Grundes (kein Dativobjekt – da steht die Präposition „wegen“!). Wann? heute (AB). Wo? im Haus (AB).",
        },
        {
            id: "sg-l4", type: "label", labels: "satzglied", fokus: true,
            q: "Bestimme ALLE Satzglieder – kein Kästchen leer lassen!",
            parts: [["Der Vater", "S"], ["repariert", "P"], ["am Samstag", "AB"], ["sorgfältig", "AB"], ["das Fahrrad", "AO"]],
            explain: "Wann? am Samstag (AB Zeit). Wie? sorgfältig (AB Art und Weise). Wen oder was repariert er? das Fahrrad (AO).",
        },
        {
            id: "sg-l5", type: "label", labels: "satzglied", fokus: true,
            q: "Bestimme die Satzglieder. Vorsicht bei „konzentriert“!",
            parts: [["Die Schüler", "S"], ["arbeiten", "P"], ["in der Bibliothek", "AB"], ["konzentriert", "AB"]],
            explain: "Das Prädikat ist nur „arbeiten“. Wie arbeiten sie? → konzentriert = AB der Art und Weise. Ein Satz hat nur EIN Prädikat (manchmal zweiteilig).",
        },
        {
            id: "sg-l6", type: "label", labels: "satzglied",
            q: "Bestimme die Satzglieder.",
            parts: [["Am Abend", "AB"], ["erzählt", "P"], ["die Oma", "S"], ["den Kindern", "DO"], ["eine Geschichte", "AO"]],
            explain: "Wem erzählt sie? → den Kindern (DO). Wen oder was? → eine Geschichte (AO). Wann? → am Abend (AB).",
        },
        {
            id: "sg-l7", type: "label", labels: "satzglied",
            q: "Bestimme die Satzglieder.",
            parts: [["Der Lehrer", "S"], ["gibt", "P"], ["uns", "DO"], ["heute", "AB"], ["viele Hausaufgaben", "AO"]],
            explain: "Wem gibt er etwas? → uns (DO). Was? → viele Hausaufgaben (AO). Wann? → heute (AB). Ja, leider. 😅",
        },
        {
            id: "sg-l8", type: "label", labels: "satzglied", fokus: true,
            q: "Bestimme die Satzglieder. Tipp: Das Prädikat hat zwei Teile!",
            parts: [["Gestern", "AB"], ["hat", "P"], ["Lena", "S"], ["ihrem Opa", "DO"], ["im Garten", "AB"], ["geholfen", "P"]],
            explain: "Prädikat: hat … geholfen (zweiteilig). Wem hat sie geholfen? → ihrem Opa (DO – keine Präposition davor!).",
        },
        {
            id: "sg-l9", type: "label", labels: "satzglied", fokus: true,
            q: "Bestimme die Satzglieder. Achtung, Falle!",
            parts: [["Den Ball", "AO"], ["wirft", "P"], ["der Junge", "S"], ["weit", "AB"], ["über den Zaun", "AB"]],
            explain: "Das Subjekt steht nicht immer vorne! Wer wirft? → der Junge (S). Wen oder was? → den Ball (AO).",
        },
        {
            id: "sg-l10", type: "label", labels: "satzglied",
            q: "Bestimme die Satzglieder.",
            parts: [["Aus Neugier", "AB"], ["öffnete", "P"], ["Tim", "S"], ["vorsichtig", "AB"], ["das Paket", "AO"]],
            explain: "Warum? aus Neugier (AB Grund). Wie? vorsichtig (AB Art und Weise). Was öffnete er? das Paket (AO).",
        },
        {
            id: "sg-l11", type: "label", labels: "satzglied",
            q: "Bestimme die Satzglieder.",
            parts: [["Mein Freund", "S"], ["leiht", "P"], ["mir", "DO"], ["sein neues Fahrrad", "AO"]],
            explain: "Wem leiht er es? → mir (DO). Was? → sein neues Fahrrad (AO). „neues“ ist nur ein Attribut, kein eigenes Satzglied.",
        },
        {
            id: "sg-mc1", type: "mc", fokus: true,
            q: "„Tim ist mit ihm befreundet.“ – Ist „mit ihm“ ein Dativobjekt?",
            options: [
                "Nein – da steht die Präposition „mit“ davor. Mit Präposition ist es kein Dativobjekt.",
                "Ja – „ihm“ steht im Dativ.",
                "Ja – man fragt „Wem?“.",
                "Nein – „mit ihm“ ist das Subjekt.",
            ],
            answer: 0,
            explain: "Man fragt „Mit wem?“ – nicht „Wem?“. Ein Dativobjekt steht OHNE Präposition: „Ich helfe ihm.“",
        },
        {
            id: "sg-mc2", type: "mc", fokus: true,
            q: "In welchem Satz steht ein echtes Dativobjekt?",
            options: ["Ich helfe meinem Bruder.", "Ich spiele mit meinem Bruder.", "Ich wohne bei meinem Bruder.", "Ich gehe zu meinem Bruder."],
            answer: 0,
            explain: "Wem helfe ich? → meinem Bruder. Bei den anderen steht eine Präposition (mit, bei, zu) davor.",
        },
        {
            id: "sg-mc3", type: "mc", fokus: true,
            q: "„Die Schüler arbeiten an ihren Aufgaben.“ – Was ist „an ihren Aufgaben“?",
            options: ["ein Präpositionalobjekt (Woran arbeiten sie?)", "ein Dativobjekt", "das Prädikat", "ein Akkusativobjekt"],
            answer: 0,
            explain: "Fragewort mit Präposition (Woran?) → Präpositionalobjekt. „ihren Aufgaben“ steht zwar im Dativ, aber wegen „an“ ist es kein Dativobjekt.",
        },
        {
            id: "sg-mc4", type: "mc", fokus: true,
            q: "„Die Schüler arbeiten konzentriert.“ – Was ist „konzentriert“?",
            options: ["eine adverbiale Bestimmung der Art und Weise", "ein zweites Prädikat", "das Subjekt", "ein Akkusativobjekt"],
            answer: 0,
            explain: "Wie arbeiten sie? → konzentriert. Dass es wie ein Verb aussieht, ist egal – das Prädikat ist „arbeiten“.",
        },
        {
            id: "sg-mc5", type: "mc",
            q: "Mit welcher Frage findest du das Akkusativobjekt?",
            options: ["Wen oder was?", "Wer oder was?", "Wem?", "Wessen?"],
            answer: 0,
            explain: "Wer oder was? → Subjekt · Wen oder was? → Akkusativobjekt · Wem? → Dativobjekt · Wessen? → Genitivobjekt",
        },
        {
            id: "sg-mc6", type: "mc",
            q: "Wie findest du heraus, wie viele Satzglieder ein Satz hat?",
            options: ["mit der Umstellprobe", "Ich zähle die Wörter.", "Ich zähle die Nomen.", "mit der Weglassprobe beim Verb"],
            answer: 0,
            explain: "Umstellprobe: Was beim Umstellen zusammenbleibt, ist EIN Satzglied.",
        },
        {
            id: "sg-mc7", type: "mc",
            q: "„Gestern hat Lena ihrem Opa geholfen.“ – Was ist das Prädikat?",
            options: ["hat … geholfen", "hat", "geholfen", "Lena"],
            answer: 0,
            explain: "Das Prädikat ist zweiteilig: „hat“ an Position 2 und „geholfen“ am Ende.",
        },
        {
            id: "sg-mc8", type: "mc", fokus: true,
            q: "Welches ist ein vollständiger Satz?",
            options: ["Der Mann mit der grünen Tasse trinkt Tee.", "Der Mann mit der grünen Tasse.", "Mit der grünen Tasse.", "Der grüne Mann mit Tasse."],
            answer: 0,
            explain: "Ein Satz braucht ein Prädikat (Verb)! Nur „trinkt“ macht daraus einen Satz.",
        },
        {
            id: "sg-mc9", type: "mc",
            q: "Wo steht das Prädikat im Aussagesatz?",
            options: ["an Position 2", "immer ganz am Anfang", "immer ganz am Ende", "irgendwo"],
            answer: 0,
            explain: "Im Aussagesatz steht das gebeugte Verb an Position 2. Weitere Teile können am Ende stehen.",
        },
        {
            id: "sg-gap1", type: "gap", fokus: true,
            q: "Welcher Satz hat ein Dativobjekt? Wähle das passende Wort.",
            text: "Ich {helfe|spiele mit|wohne bei} meiner Freundin.",
            explain: "„Ich helfe meiner Freundin.“ – Wem? Ohne Präposition → Dativobjekt.",
        },
    ]);

    /* ───────────── 2 · Adverbiale Bestimmungen ───────────── */
    add("adverbiale", [
        {
            id: "ab-l1", type: "label", labels: "adverbial", fokus: true,
            q: "Markiere ALLE adverbialen Bestimmungen mit der richtigen Art. Der Rest bleibt leer.",
            parts: [["Am Nachmittag", "Z"], ["treffen", null], ["wir", null], ["uns", null], ["auf dem Schulhof", "O"]],
            explain: "Wann? am Nachmittag (Zeit). Wo? auf dem Schulhof (Ort) – die hinten nicht vergessen!",
        },
        {
            id: "ab-l2", type: "label", labels: "adverbial",
            q: "Markiere alle adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Wegen des starken Windes", "G"], ["bleiben", null], ["wir", null], ["drinnen", "O"]],
            explain: "Warum? wegen des starken Windes (Grund). Wo? drinnen (Ort).",
        },
        {
            id: "ab-l3", type: "label", labels: "adverbial",
            q: "Markiere alle adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Die Schülerin", null], ["schreibt", null], ["sehr ordentlich", "A"]],
            explain: "Wie schreibt sie? sehr ordentlich (Art und Weise).",
        },
        {
            id: "ab-l4", type: "label", labels: "adverbial",
            q: "Markiere alle adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Im Sommer", "Z"], ["fahren", null], ["wir", null], ["ans Meer", "O"]],
            explain: "Wann? im Sommer (Zeit). Wohin? ans Meer (Ort).",
        },
        {
            id: "ab-l5", type: "label", labels: "adverbial", fokus: true,
            q: "Markiere ALLE adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Aus Angst vor dem Gewitter", "G"], ["versteckt", null], ["sich", null], ["die Katze", null], ["unter dem Bett", "O"]],
            explain: "Warum? aus Angst vor dem Gewitter (Grund). Wo? unter dem Bett (Ort).",
        },
        {
            id: "ab-l6", type: "label", labels: "adverbial",
            q: "Markiere alle adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Morgen", "Z"], ["fahren", null], ["wir", null], ["mit dem Zug", "A"], ["nach Berlin", "O"]],
            explain: "Wann? morgen (Zeit). Wie? mit dem Zug (Art und Weise). Wohin? nach Berlin (Ort).",
        },
        {
            id: "ab-l7", type: "label", labels: "adverbial", fokus: true,
            q: "Markiere ALLE adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Wegen der Hitze", "G"], ["schwimmen", null], ["die Kinder", null], ["fröhlich", "A"], ["im See", "O"]],
            explain: "Warum? wegen der Hitze (Grund). Wie? fröhlich (Art und Weise). Wo? im See (Ort).",
        },
        {
            id: "ab-l8", type: "label", labels: "adverbial",
            q: "Markiere alle adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Seit drei Stunden", "Z"], ["wartet", null], ["Paul", null], ["geduldig", "A"], ["am Bahnhof", "O"]],
            explain: "Seit wann? seit drei Stunden (Zeit). Wie? geduldig (Art). Wo? am Bahnhof (Ort).",
        },
        {
            id: "ab-l9", type: "label", labels: "adverbial",
            q: "Markiere alle adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Vor Freude", "G"], ["hüpft", null], ["das Kind", null], ["im Kreis", "O"]],
            explain: "Warum? vor Freude (Grund). Wo? im Kreis (Ort).",
        },
        {
            id: "ab-l10", type: "label", labels: "adverbial",
            q: "Markiere alle adverbialen Bestimmungen mit der richtigen Art.",
            parts: [["Deshalb", "G"], ["kam", null], ["Jonas", null], ["gestern", "Z"], ["mit dem Fahrrad", "A"]],
            explain: "Warum? deshalb (Grund). Wann? gestern (Zeit). Wie? mit dem Fahrrad (Art und Weise).",
        },
        {
            id: "ab-mc1", type: "mc", fokus: true,
            q: "Was ist eine adverbiale Bestimmung?",
            options: [
                "Ein Satzglied, das die näheren Umstände angibt: Zeit, Ort, Art und Weise oder Grund.",
                "Ein Wort, das ein Nomen genauer beschreibt.",
                "Der Kern des Satzes, gebildet aus Verben.",
                "Ein Nebensatz, der mit der, die oder das beginnt.",
            ],
            answer: 0,
            explain: "Alle vier gehören dazu: Wann? Wo? Wie? Warum? – Ein Wort, das ein Nomen beschreibt, wäre ein Attribut; der Kern aus Verben ist das Prädikat.",
        },
        {
            id: "ab-mc2", type: "mc", fokus: true,
            q: "Mit welchen Fragen findest du adverbiale Bestimmungen?",
            options: ["Wann? Wo? Wie? Warum?", "Wer? Was?", "Wem? Wen?", "Was für ein?"],
            answer: 0,
            explain: "Ort, Zeit, Art und Grund – die Umstände machen's rund!",
        },
        {
            id: "ab-mc3", type: "mc",
            q: "„Wegen des Regens“ ist eine adverbiale Bestimmung …",
            options: ["des Grundes", "der Zeit", "des Ortes", "der Art und Weise"],
            answer: 0,
            explain: "Warum? → wegen des Regens. „wegen“ zeigt fast immer einen Grund an.",
        },
        {
            id: "ab-mc4", type: "mc",
            q: "„seit Montag“ ist eine adverbiale Bestimmung …",
            options: ["der Zeit", "des Grundes", "des Ortes", "der Art und Weise"],
            answer: 0,
            explain: "Seit wann? → seit Montag (Zeit).",
        },
        {
            id: "ab-mc5", type: "mc",
            q: "„Ich warte an der Haltestelle.“ – Was ist „an der Haltestelle“?",
            options: ["adverbiale Bestimmung des Ortes", "Präpositionalobjekt", "Dativobjekt", "Attribut"],
            answer: 0,
            explain: "Wo warte ich? → an der Haltestelle (Ort). Anders: „Ich warte auf den Bus.“ (Worauf? → Präpositionalobjekt)",
        },
        {
            id: "ab-mc6", type: "mc",
            q: "Welche Frage passt zur adverbialen Bestimmung der Art und Weise?",
            options: ["Wie?", "Warum?", "Wann?", "Wohin?"],
            answer: 0,
            explain: "Wie? Auf welche Weise? Womit? → Art und Weise.",
        },
    ]);

    /* ───────────── 3 · Attribute ───────────── */
    add("attribute", [
        {
            id: "at-t1", type: "tap", fokus: true,
            q: "Tippe das Attribut an.",
            text: "Der [freundliche] Lehrer erklärt die Aufgabe.",
            explain: "Was für ein Lehrer? → freundliche. Bezugswort: Lehrer. → Adjektivattribut",
        },
        {
            id: "at-t2", type: "tap", fokus: true,
            q: "Tippe das Attribut an (alle Wörter davon).",
            text: "Das Haus [am] [See] gehört meinen Großeltern.",
            explain: "Welches Haus? → am See. Bezugswort: Haus. → präpositionales Attribut",
        },
        {
            id: "at-t3", type: "tap", fokus: true,
            q: "Tippe das Attribut an (alle Wörter davon).",
            text: "Der Hund [meines] [Nachbarn] bellt laut.",
            explain: "Wessen Hund? → meines Nachbarn. Bezugswort: Hund. → Genitivattribut",
        },
        {
            id: "at-t4", type: "tap", fokus: true,
            q: "Tippe das Attribut an (alle Wörter davon).",
            text: "Das Buch, [ein] [spannender] [Krimi], liegt auf dem Tisch.",
            explain: "„ein spannender Krimi“ benennt das Buch noch einmal – zwischen zwei Kommas. → Apposition",
        },
        {
            id: "at-t5", type: "tap",
            q: "Tippe das Bezugswort von „am See“ an.",
            text: "Das [Haus] am See gehört meinen Großeltern.",
            explain: "Das Attribut „am See“ beschreibt das Haus genauer.",
        },
        {
            id: "at-t6", type: "tap",
            q: "Tippe das Bezugswort der Apposition an.",
            text: "Das [Buch], ein spannender Krimi, liegt auf dem Tisch.",
            explain: "„ein spannender Krimi“ ist eine andere Bezeichnung für das Buch.",
        },
        {
            id: "at-mc1", type: "mc", fokus: true,
            q: "„der freundliche Lehrer“ – welche Attributart?",
            options: ["Adjektivattribut", "präpositionales Attribut", "Genitivattribut", "Apposition"],
            answer: 0,
            explain: "Ein Adjektiv steht vor dem Nomen → Adjektivattribut.",
        },
        {
            id: "at-mc2", type: "mc", fokus: true,
            q: "„das Haus am See“ – welche Attributart?",
            options: ["präpositionales Attribut", "Adjektivattribut", "Genitivattribut", "adverbiale Bestimmung"],
            answer: 0,
            explain: "Nach dem Nomen, beginnt mit Präposition (am = an dem) → präpositionales Attribut.",
        },
        {
            id: "at-mc3", type: "mc", fokus: true,
            q: "„der Hund meines Nachbarn“ – welche Attributart?",
            options: ["Genitivattribut", "Dativobjekt", "präpositionales Attribut", "Apposition"],
            answer: 0,
            explain: "Wessen Hund? → meines Nachbarn (Genitiv) → Genitivattribut.",
        },
        {
            id: "at-mc4", type: "mc", fokus: true,
            q: "„Das Buch, ein spannender Krimi, liegt auf dem Tisch.“ – Was ist „ein spannender Krimi“?",
            options: ["eine Apposition", "ein Relativsatz", "ein Adjektivattribut", "das Subjekt allein"],
            answer: 0,
            explain: "Ein Nomen-Zwilling zwischen zwei Kommas, der das Bezugswort anders benennt → Apposition.",
        },
        {
            id: "at-mc5", type: "mc",
            q: "Was ist ein Attribut?",
            options: [
                "Eine Beifügung, die ein Bezugswort (meist ein Nomen) näher beschreibt.",
                "Ein eigenes Satzglied, das man allein umstellen kann.",
                "Die Frage nach dem Ort.",
                "Das Verb im Satz.",
            ],
            answer: 0,
            explain: "Attribute sind kein eigenes Satzglied – sie kleben am Nomen.",
        },
        {
            id: "at-mc6", type: "mc",
            q: "In welchem Satz ist „am See“ ein Attribut?",
            options: ["Das Haus am See ist alt.", "Wir wohnen am See.", "Am See ist es schön.", "Wir picknicken am See."],
            answer: 0,
            explain: "Welches Haus? → das am See. In den anderen Sätzen: Wo? → adverbiale Bestimmung des Ortes.",
        },
        {
            id: "at-mc7", type: "mc",
            q: "In welchem Satz steht ein Adjektivattribut?",
            options: ["Der müde Mann lacht.", "Der Mann lacht laut.", "Der Mann mit Hut lacht.", "Der Mann lacht."],
            answer: 0,
            explain: "„müde“ steht vor dem Nomen Mann. „laut“ beschreibt, WIE er lacht → adverbiale Bestimmung.",
        },
        {
            id: "at-gap1", type: "gap", fokus: true,
            q: "Wähle die richtige Endung.",
            text: "Der Mann mit der {grünen|grüner|grünem} Tasse trinkt Tee.",
            explain: "„mit der grünen Tasse“ – nach „der“ (Dativ) heißt es grünen.",
        },
    ]);

    /* ───────────── 4 · Relativsätze ───────────── */
    add("relativ", [
        {
            id: "rs-t1", type: "tap",
            q: "Tippe das Relativpronomen an.",
            text: "Der Junge, [der] neben mir sitzt, heißt Paul.",
            explain: "„der“ leitet den Relativsatz ein und bezieht sich auf „Junge“.",
        },
        {
            id: "rs-t2", type: "tap", fokus: true,
            q: "Tippe NUR das Relativpronomen an.",
            text: "Das Fahrrad, mit [dem] ich zur Schule fahre, ist neu.",
            explain: "„mit“ ist eine Präposition. Das Relativpronomen ist „dem“ (bezieht sich auf Fahrrad).",
        },
        {
            id: "rs-t3", type: "tap",
            q: "Tippe das Relativpronomen an.",
            text: "Ich kenne den Mann, [dessen] Hund weggelaufen ist.",
            explain: "„dessen“ → Wessen Hund? Der Hund des Mannes.",
        },
        {
            id: "rs-t4", type: "tap", fokus: true,
            q: "Tippe NUR das Relativpronomen an.",
            text: "Die Stadt, in [der] ich wohne, ist klein.",
            explain: "„in“ ist die Präposition, „der“ ist das Relativpronomen (bezieht sich auf Stadt).",
        },
        {
            id: "rs-t5", type: "tap",
            q: "Tippe das Relativpronomen an.",
            text: "Das ist das Buch, [das] ich gerade lese.",
            explain: "Das zweite „das“ nach dem Komma leitet den Relativsatz ein.",
        },
        {
            id: "rs-t6", type: "tap",
            q: "Tippe das Bezugswort des Relativsatzes an.",
            text: "Die [Frau], deren Tochter in meine Klasse geht, steht dort.",
            explain: "„deren Tochter …“ erklärt die Frau genauer.",
        },
        {
            id: "rs-g1", type: "gap", fokus: true,
            q: "Setze das richtige Relativpronomen ein.",
            text: "Die Frau, {deren|dessen|die|der} Tochter in meine Klasse geht, steht dort.",
            explain: "Frau ist weiblich → deren. (dessen nur bei männlich/sächlich: der Mann, dessen …)",
        },
        {
            id: "rs-g2", type: "gap", fokus: true,
            q: "Setze das richtige Relativpronomen ein.",
            text: "Der Mann, {dessen|deren|der|den} Auto rot ist, wohnt nebenan.",
            explain: "Mann ist männlich, Wessen Auto? → dessen.",
        },
        {
            id: "rs-g3", type: "gap",
            q: "Setze das richtige Relativpronomen ein.",
            text: "Das ist der Hund, {den|der|dem|das} ich sehr mag.",
            explain: "Wen mag ich? → den Hund → Akkusativ → den.",
        },
        {
            id: "rs-g4", type: "gap", fokus: true,
            q: "Setze das richtige Relativpronomen ein.",
            text: "Die Kinder, {denen|deren|die|den} ich helfe, sind nett.",
            explain: "Mehrzahl + Wem helfe ich? → Dativ Mehrzahl → denen.",
        },
        {
            id: "rs-g5", type: "gap",
            q: "Setze das richtige Relativpronomen ein.",
            text: "Das Mädchen, mit {dem|der|das|den} ich spiele, heißt Ella.",
            explain: "Das Mädchen ist sächlich, nach „mit“ steht Dativ → dem.",
        },
        {
            id: "rs-g6", type: "gap", fokus: true,
            q: "Setze das richtige Relativpronomen ein.",
            text: "Die Lehrerin, {der|die|deren|dem} ich das Heft gebe, lächelt.",
            explain: "Wem gebe ich das Heft? → Dativ, weiblich → der.",
        },
        {
            id: "rs-g7", type: "gap",
            q: "Setze das richtige Relativpronomen ein.",
            text: "Die Bücher, {die|der|das|den} im Regal stehen, sind alt.",
            explain: "Mehrzahl, Wer oder was steht im Regal? → Nominativ → die.",
        },
        {
            id: "rs-g8", type: "gap",
            q: "das oder dass?",
            text: "Ich hoffe, {dass|das} du morgen kommst.",
            explain: "„welches“ passt nicht → Konjunktion → dass.",
        },
        {
            id: "rs-g9", type: "gap",
            q: "das oder dass?",
            text: "Das Auto, {das|dass} dort steht, ist neu.",
            explain: "„Das Auto, welches dort steht“ ✔ → Relativpronomen → das.",
        },
        {
            id: "rs-o1", type: "order", extra: ["den"], fokus: true,
            q: "Verbinde mit einem Relativpronomen – Relativsatz NACHGESTELLT.\n„Das ist der Junge. Er hat den Wettbewerb gewonnen.“",
            answers: ["Das ist der Junge, der den Wettbewerb gewonnen hat."],
            explain: "Komma vor „der“ und das gebeugte Verb „hat“ ans Ende!",
        },
        {
            id: "rs-o2", type: "order", extra: ["dessen"], fokus: true,
            q: "Verbinde mit einem Relativpronomen – Relativsatz EINGESCHOBEN.\n„Dort steht die Frau. Ihre Tochter geht in meine Klasse.“",
            answers: ["Die Frau, deren Tochter in meine Klasse geht, steht dort."],
            explain: "Eingeschoben heißt: Der Relativsatz steht IN der Mitte, direkt hinter „Frau“ – mit zwei Kommas. „deren“, weil Frau weiblich ist; Verb „geht“ ans Ende.",
        },
        {
            id: "rs-o3", type: "order", extra: ["der"],
            q: "Verbinde mit einem Relativpronomen – Relativsatz EINGESCHOBEN.\n„Der Kuchen schmeckt lecker. Oma hat ihn gebacken.“",
            answers: ["Der Kuchen, den Oma gebacken hat, schmeckt lecker."],
            explain: "Wen hat Oma gebacken? → den Kuchen → „den“. Zwei Kommas, Verb ans Ende.",
        },
        {
            id: "rs-o4", type: "order", extra: ["den"],
            q: "Verbinde mit einem Relativpronomen – Relativsatz NACHGESTELLT.\n„Ich habe einen Freund. Ich spiele oft mit ihm Fußball.“",
            answers: ["Ich habe einen Freund, mit dem ich oft Fußball spiele."],
            explain: "Die Präposition „mit“ kommt mit nach vorne: „…, mit dem ich oft Fußball spiele.“",
        },
        {
            id: "rs-mc1", type: "mc", fokus: true,
            q: "„Dort steht die Frau, dessen Tochter in meine Klasse.“ – Was ist falsch?",
            options: [
                "„dessen“ muss „deren“ heißen, und das Verb „geht“ fehlt am Ende.",
                "Es fehlt nur ein Komma.",
                "„Frau“ muss kleingeschrieben werden.",
                "Alles richtig.",
            ],
            answer: 0,
            explain: "Frau → weiblich → deren. Ein Relativsatz braucht ein gebeugtes Verb am Ende: „…, deren Tochter in meine Klasse geht.“",
        },
        {
            id: "rs-mc2", type: "mc",
            q: "Wo steht das gebeugte Verb im Relativsatz?",
            options: ["am Ende", "an Position 2", "am Anfang", "direkt nach dem Komma"],
            answer: 0,
            explain: "Relativsätze sind Nebensätze → Verb am Ende.",
        },
        {
            id: "rs-mc3", type: "mc",
            q: "Wonach richtet sich das Geschlecht (der/die/das) des Relativpronomens?",
            options: ["nach dem Bezugswort", "nach dem Verb im Relativsatz", "nach dem Subjekt des Hauptsatzes", "nach Lust und Laune"],
            answer: 0,
            explain: "Geschlecht und Zahl vom Bezugswort – den Fall bestimmt der Relativsatz.",
        },
        {
            id: "rs-mc4", type: "mc",
            q: "Was bedeutet „eingeschobener Relativsatz“?",
            options: [
                "Der Relativsatz steht mitten im Hauptsatz – direkt hinter dem Bezugswort, mit Komma davor und danach.",
                "Der Relativsatz steht ganz am Ende.",
                "Der Relativsatz steht ganz am Anfang.",
                "Der Relativsatz hat kein Komma.",
            ],
            answer: 0,
            explain: "Beispiel: „Die Frau, deren Tochter in meine Klasse geht, steht dort.“",
        },
    ]);

    /* ───────────── 5 · Kommas ───────────── */
    add("kommas", [
        { id: "km-c1", type: "comma", q: "Setze die fehlenden Kommas. (Tippe auf die Lücke zwischen zwei Wörtern.)", text: "Am Samstag besuchte Mia ihren besten Freund Antonius, der in einem kleinen Dorf wohnt.", explain: "Komma vor dem Relativsatz „der … wohnt“." },
        { id: "km-c2", type: "comma", q: "Setze die fehlenden Kommas.", text: "Mia freute sich sehr, weil sie sich lange nicht gesehen hatten.", explain: "Komma vor „weil“ – Nebensatz mit Verb am Ende." },
        { id: "km-c3", type: "comma", fokus: true, q: "Setze ALLE fehlenden Kommas.", text: "Das Tier, das er sich ausgesucht hatte, war besonders süß.", explain: "Eingeschobener Relativsatz → ZWEI Kommas: vor „das“ und nach „hatte“." },
        { id: "km-c4", type: "comma", fokus: true, q: "Setze die fehlenden Kommas.", text: "Obwohl es noch sehr klein war, konnte es schon alleine fressen.", explain: "Nebensatz vorne → Verb, Komma, Verb: „war, konnte“." },
        { id: "km-c5", type: "comma", q: "Setze die fehlenden Kommas.", text: "Die Kinder beschlossen, dass sie ein Spielzimmer vorbereiten wollten.", explain: "Komma vor „dass“." },
        { id: "km-c6", type: "comma", fokus: true, q: "Setze die fehlenden Kommas.", text: "Wenn es regnet, bleiben wir zu Hause.", explain: "Nebensatz vorne → Verb, Komma, Verb: „regnet, bleiben“." },
        { id: "km-c7", type: "comma", fokus: true, q: "Setze ALLE fehlenden Kommas.", text: "Der Kuchen, den Oma gebacken hat, schmeckt lecker.", explain: "Eingeschobener Relativsatz → zwei Kommas." },
        { id: "km-c8", type: "comma", q: "Setze die fehlenden Kommas.", text: "Wir kaufen Äpfel, Birnen, Bananen und Kirschen.", explain: "Aufzählung: Kommas zwischen den Gliedern – aber nicht vor „und“." },
        { id: "km-c9", type: "comma", q: "Setze die fehlenden Kommas.", text: "Ich wollte schwimmen gehen, aber das Wasser war zu kalt.", explain: "Vor aber, sondern, doch – ein Komma braucht es noch!" },
        { id: "km-c10", type: "comma", fokus: true, q: "Setze die fehlenden Kommas.", text: "Nachdem wir gegessen hatten, spielten wir draußen.", explain: "Nebensatz vorne → „hatten, spielten“." },
        { id: "km-c11", type: "comma", q: "Setze ALLE fehlenden Kommas.", text: "Paul, mein bester Freund, wohnt nebenan.", explain: "Apposition → wird von zwei Kommas eingerahmt." },
        { id: "km-c12", type: "comma", fokus: true, q: "Setze ALLE fehlenden Kommas.", text: "Die Frau, deren Tochter in meine Klasse geht, steht dort.", explain: "Eingeschobener Relativsatz → zwei Kommas." },
        { id: "km-c13", type: "comma", q: "Setze die fehlenden Kommas. (Vielleicht fehlt auch gar keins!)", text: "Wir spielen im Garten und Oma backt einen Kuchen.", explain: "Zwei Hauptsätze mit „und“ → Komma nicht nötig." },
        {
            id: "km-mc1", type: "mc", fokus: true,
            q: "„Obwohl es noch sehr klein war konnte es schon fressen.“ – Wo fehlt das Komma?",
            options: ["zwischen „war“ und „konnte“", "nach „Obwohl“", "nach „klein“", "Es fehlt keins."],
            answer: 0,
            explain: "Nebensatz vorne → Verb, Komma, Verb.",
        },
        {
            id: "km-mc2", type: "mc", fokus: true,
            q: "Wie viele Kommas braucht ein eingeschobener Relativsatz?",
            options: ["zwei", "eins", "keins", "drei"],
            answer: 0,
            explain: "Eins davor, eins dahinter: „Das Tier, das er wollte, war süß.“",
        },
        {
            id: "km-mc3", type: "mc",
            q: "Vor welchem Wort steht in einer Aufzählung KEIN Komma?",
            options: ["und", "aber", "weil", "dass"],
            answer: 0,
            explain: "„Äpfel, Birnen und Kirschen“ – vor und/oder kein Komma.",
        },
    ]);

    var api = { LABELS: LABELS, THEMEN: THEMEN, FRAGEN: F };
    if (typeof module !== "undefined" && module.exports) module.exports = api;
    else root.Katalog = api;
})(this);
