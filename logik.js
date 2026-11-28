/* Satzbau-Trainer – reine Logik (ohne DOM). Läuft im Browser und in Node. */
(function (root) {
    "use strict";

    // „Der [freundliche] Lehrer …“ → [{t:"Der",ok:false},{t:"freundliche",ok:true},…]
    function tapTokens(text) {
        return text.split(/\s+/).filter(Boolean).map(function (w) {
            var m = w.match(/^\[([^\]]+)\](.*)$/);
            return m ? { t: m[1] + m[2], ok: true } : { t: w, ok: false };
        });
    }

    // „Wenn es regnet, bleiben wir.“ → {words:[…ohne Kommas], gaps:[false,false,true,false]}
    function commaTokens(text) {
        var words = text.split(/\s+/).filter(Boolean);
        var gaps = [];
        var clean = words.map(function (w, i) {
            var hat = /,$/.test(w);
            if (i < words.length - 1) gaps.push(hat);
            return hat ? w.slice(0, -1) : w;
        });
        return { words: clean, gaps: gaps };
    }

    // „Die Frau, {deren|dessen} Tochter …“ → ["Die Frau, ", ["deren","dessen"], " Tochter …"]
    function gapParts(text) {
        return text.split(/(\{[^}]+\})/).filter(function (s) { return s !== ""; }).map(function (s) {
            return /^\{.*\}$/.test(s) ? s.slice(1, -1).split("|") : s;
        });
    }

    function gapOptions(text) {
        return gapParts(text).filter(Array.isArray);
    }

    // Satz → Kacheln; Satzzeichen werden eigene Kacheln
    function orderTiles(satz) {
        return satz.replace(/([,.!?])/g, " $1").split(/\s+/).filter(Boolean);
    }

    function orderJoin(tiles) {
        return tiles.join(" ").replace(/ ([,.!?])/g, "$1").trim();
    }

    // Musterlösung im selben Format, das die Oberfläche als Antwort liefert
    function loesung(q) {
        switch (q.type) {
            case "mc": return q.answer;
            case "label": return q.parts.map(function (p) { return p[1] || null; });
            case "tap": return tapTokens(q.text).map(function (t, i) { return t.ok ? i : -1; }).filter(function (i) { return i >= 0; });
            case "comma": return commaTokens(q.text).gaps.slice();
            case "gap": return gapOptions(q.text).map(function (o) { return o[0]; });
            case "order": return orderTiles(q.answers[0]);
        }
        throw new Error("Unbekannter Fragetyp: " + q.type);
    }

    function istRichtig(q, a) {
        if (a === undefined || a === null) return false;
        switch (q.type) {
            case "mc":
                return a === q.answer;
            case "label":
                return q.parts.every(function (p, i) { return (p[1] || null) === (a[i] || null); });
            case "tap": {
                var soll = loesung(q).slice().sort().join(",");
                return a.slice().sort().join(",") === soll;
            }
            case "comma": {
                var g = commaTokens(q.text).gaps;
                return g.length === a.length && g.every(function (v, i) { return v === !!a[i]; });
            }
            case "gap":
                return gapOptions(q.text).every(function (o, i) { return a[i] === o[0]; });
            case "order":
                return q.answers.indexOf(orderJoin(a)) >= 0;
        }
        return false;
    }

    var api = {
        tapTokens: tapTokens,
        commaTokens: commaTokens,
        gapParts: gapParts,
        gapOptions: gapOptions,
        orderTiles: orderTiles,
        orderJoin: orderJoin,
        loesung: loesung,
        istRichtig: istRichtig,
    };
    if (typeof module !== "undefined" && module.exports) module.exports = api;
    else root.Logik = api;
})(this);
