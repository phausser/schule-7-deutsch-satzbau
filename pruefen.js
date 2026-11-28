/* Prüft den Fragenkatalog: node pruefen.js */
"use strict";
const L = require("./logik.js");
const K = require("./fragen.js");
let fehler = 0;
const ids = new Set();
const fail = (q, m) => { fehler++; console.error("✘ " + (q.id || "?") + ": " + m); };
const themen = new Set(K.THEMEN.map(t => t.id));
for (const q of K.FRAGEN) {
    if (!q.id || ids.has(q.id)) fail(q, "fehlende/doppelte id");
    ids.add(q.id);
    if (!themen.has(q.topic)) fail(q, "unbekanntes Thema");
    if (!q.q || !q.explain) fail(q, "q oder explain fehlt");
    switch (q.type) {
        case "mc":
            if (!(q.options && q.options.length >= 2) || !(q.answer >= 0 && q.answer < q.options.length)) fail(q, "mc: options/answer ungültig");
            if (new Set(q.options).size !== q.options.length) fail(q, "mc: doppelte Optionen");
            break;
        case "label": {
            const keys = (K.LABELS[q.labels] || []).map(l => l.k);
            if (!keys.length) fail(q, "label: unbekanntes Labelset");
            q.parts.forEach(p => { if (p[1] !== null && !keys.includes(p[1])) fail(q, "label: unbekanntes Label " + p[1]); });
            if (q.labels === "satzglied" && q.parts.some(p => !p[1])) fail(q, "satzglied: jedes Teil braucht ein Label");
            break;
        }
        case "tap": if (!L.tapTokens(q.text).some(t => t.ok)) fail(q, "tap: keine [Markierung]"); break;
        case "comma": if (!q.text.includes(",") && !/keins/.test(q.q)) fail(q, "comma: keine Kommas im Text"); break;
        case "gap": {
            const o = L.gapOptions(q.text);
            if (!o.length) fail(q, "gap: keine {Lücke}");
            o.forEach(x => { if (new Set(x).size !== x.length) fail(q, "gap: doppelte Option"); });
            break;
        }
        case "order":
            q.answers.forEach(a => { if (L.orderTiles(a).slice().sort().join("|") !== L.orderTiles(q.answers[0]).slice().sort().join("|")) fail(q, "order: Lösungen nutzen andere Kacheln"); });
            break;
        default: fail(q, "unbekannter Typ " + q.type);
    }
    if (!L.istRichtig(q, L.loesung(q))) fail(q, "Musterlösung wird nicht als richtig erkannt");
    if (q.type === "mc" && L.istRichtig(q, (q.answer + 1) % q.options.length)) fail(q, "falsche Antwort gilt als richtig");
}
const proThema = {};
K.FRAGEN.forEach(q => { proThema[q.topic] = (proThema[q.topic] || 0) + 1; });
console.log(K.FRAGEN.length + " Fragen, davon Fehler-Training: " + K.FRAGEN.filter(q => q.fokus).length);
console.log(proThema);
console.log(fehler ? fehler + " Fehler" : "✔ Katalog ok");
process.exit(fehler ? 1 : 0);
