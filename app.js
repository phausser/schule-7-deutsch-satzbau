/* Satzbau-Trainer – Oberfläche */
(function () {
    "use strict";

    var L = window.Logik;
    var K = window.Katalog;
    var app = document.getElementById("app");
    var STORE = "satzbau-trainer-v1";
    var PROBE_ANZAHL = 15;

    /* ── Speicher (pro Frage: letzte Antwort richtig? + Zähler) ── */
    var stats = laden();
    function laden() {
        try { return JSON.parse(localStorage.getItem(STORE)) || {}; } catch (e) { return {}; }
    }
    function speichern() {
        try { localStorage.setItem(STORE, JSON.stringify(stats)); } catch (e) { /* privat/blockiert */ }
    }
    function merken(q, ok) {
        var s = stats[q.id] || { r: 0, f: 0 };
        if (ok) s.r++; else s.f++;
        s.last = ok;
        stats[q.id] = s;
        speichern();
    }

    /* ── Helfer ── */
    function el(tag, attrs, kids) {
        var n = document.createElement(tag);
        if (attrs) Object.keys(attrs).forEach(function (k) {
            if (k === "class") n.className = attrs[k];
            else if (k === "text") n.textContent = attrs[k];
            else if (k === "style") n.setAttribute("style", attrs[k]);
            else if (k.slice(0, 2) === "on") n.addEventListener(k.slice(2), attrs[k]);
            else n.setAttribute(k, attrs[k]);
        });
        (kids || []).forEach(function (c) {
            if (c == null) return;
            n.appendChild(typeof c === "string" ? document.createTextNode(c) : c);
        });
        return n;
    }
    function mischen(a) {
        a = a.slice();
        for (var i = a.length - 1; i > 0; i--) {
            var j = Math.floor(Math.random() * (i + 1));
            var t = a[i]; a[i] = a[j]; a[j] = t;
        }
        return a;
    }
    function thema(id) { return K.THEMEN.filter(function (t) { return t.id === id; })[0]; }
    function fragenVon(topic) { return K.FRAGEN.filter(function (q) { return q.topic === topic; }); }
    function fortschritt(liste) {
        if (!liste.length) return 0;
        var ok = liste.filter(function (q) { return stats[q.id] && stats[q.id].last; }).length;
        return Math.round((ok / liste.length) * 100);
    }

    /* ── Startseite ── */
    function start() {
        state = null;
        app.innerHTML = "";
        app.appendChild(el("div", { class: "hero" }, [
            el("div", { class: "maskottchen", text: "🦉" }),
            el("h1", { text: "Satzbau-Trainer" }),
            el("p", { class: "soft", text: "Deutsch · Klasse 7 · Fit für die Klassenarbeit" }),
        ]));

        var fokus = K.FRAGEN.filter(function (q) { return q.fokus; });
        app.appendChild(el("div", { class: "modes" }, [
            modeBtn("fokus", "🎯", "Fehler-Training", "Genau das, was in der Probearbeit schiefging (" + fokus.length + " Aufgaben)", function () { quiz("Fehler-Training", fokus); }),
            modeBtn("probe", "📝", "Probe-Klassenarbeit", PROBE_ANZAHL + " gemischte Aufgaben aus allen Themen", function () { quiz("Probe-Klassenarbeit", probeSet()); }),
        ]));

        app.appendChild(el("h2", { text: "Thema üben" }));
        app.appendChild(el("div", { class: "themen" }, K.THEMEN.map(function (t) {
            var liste = fragenVon(t.id);
            var p = fortschritt(liste);
            return el("button", { class: "thema", onclick: function () { quiz(t.name, liste); } }, [
                el("span", { class: "ico", text: t.emoji }),
                el("span", null, [
                    el("b", { text: t.name }),
                    el("span", { class: "soft small", text: "  · " + liste.length + " Aufgaben" }),
                    el("div", { class: "bar" }, [el("i", { style: "width:" + p + "%" })]),
                ]),
                el("span", { class: "pct", text: p + " %" }),
            ]);
        })));

        app.appendChild(el("button", {
            class: "linkbtn", text: "Fortschritt zurücksetzen", onclick: function () {
                if (confirm("Wirklich alle Ergebnisse löschen?")) { stats = {}; speichern(); start(); }
            },
        }));
    }

    function modeBtn(cls, ico, titel, text, fn) {
        return el("button", { class: "mode " + cls, onclick: fn }, [
            el("span", { class: "ico", text: ico }),
            el("span", null, [el("b", { text: titel }), el("span", { class: "soft small", text: text })]),
        ]);
    }

    // 3 Aufgaben pro Thema, bevorzugt noch nicht sicher gekonnte
    function probeSet() {
        var pro = Math.ceil(PROBE_ANZAHL / K.THEMEN.length);
        var set = [];
        K.THEMEN.forEach(function (t) {
            var liste = mischen(fragenVon(t.id)).sort(function (a, b) {
                return (stats[a.id] && stats[a.id].last ? 1 : 0) - (stats[b.id] && stats[b.id].last ? 1 : 0);
            });
            set = set.concat(liste.slice(0, pro));
        });
        return set.slice(0, PROBE_ANZAHL);
    }

    /* ── Quiz ── */
    var state = null;

    function quiz(titel, fragen) {
        state = {
            titel: titel,
            queue: mischen(fragen).map(function (q) { return { q: q, retry: false }; }),
            idx: 0,
            erstVersuche: fragen.length,
            richtig: 0,
            falsch: [],
        };
        zeige();
    }

    function zeige() {
        var item = state.queue[state.idx];
        if (!item) return ergebnis();
        var q = item.q;

        app.innerHTML = "";
        var pct = Math.round((state.idx / state.queue.length) * 100);
        app.appendChild(el("div", { class: "top" }, [
            el("button", { class: "x", "aria-label": "Beenden", text: "✕", onclick: function () { if (confirm("Training beenden?")) start(); } }),
            el("div", { class: "bar" }, [el("i", { style: "width:" + pct + "%" })]),
            el("span", { class: "zaehler", text: (state.idx + 1) + " / " + state.queue.length }),
        ]));

        var t = thema(q.topic);
        var card = el("div", { class: "card" }, [
            el("span", { class: "chip", text: t.emoji + " " + t.name }),
            item.retry ? el("span", { class: "chip nochmal", style: "margin-left:6px", text: "🔁 Nochmal" }) : null,
            el("div", { class: "frage", text: q.q }),
        ]);
        app.appendChild(card);

        var r = RENDER[q.type](q);
        card.appendChild(r.el);

        var pruefen = el("button", { class: "btn", text: "Prüfen" });
        var actions = el("div", { class: "actions" }, [pruefen]);
        card.appendChild(actions);

        pruefen.addEventListener("click", function () {
            var antwort = r.antwort();
            var ok = L.istRichtig(q, antwort);
            r.zeigeErgebnis(antwort);
            card.classList.add("fertig");

            if (!item.retry) {
                merken(q, ok);
                if (ok) state.richtig++;
                else state.falsch.push(q);
            }
            if (!ok && !item.retry) state.queue.push({ q: q, retry: true });

            card.appendChild(el("div", { class: "feedback " + (ok ? "ok" : "bad") }, [
                el("b", { text: ok ? lob() : "Nicht ganz – schau mal:" }),
                r.loesungText && !ok ? el("div", { class: "loesung", text: "✔ " + r.loesungText() }) : null,
                el("div", { text: q.explain }),
                !ok && !item.retry ? el("div", { class: "small soft", style: "margin-top:6px", text: "Diese Aufgabe kommt am Ende nochmal dran." }) : null,
            ]));

            actions.innerHTML = "";
            var weiter = el("button", { class: "btn", text: state.idx + 1 < state.queue.length ? "Weiter →" : "Zum Ergebnis" });
            weiter.addEventListener("click", function () { state.idx++; zeige(); window.scrollTo(0, 0); });
            actions.appendChild(weiter);
            weiter.focus();
        });
    }

    function lob() {
        var l = ["Richtig! 🎉", "Super! 💪", "Stark! ⭐", "Genau! ✅", "Klasse! 🙌", "Volltreffer! 🎯"];
        return l[Math.floor(Math.random() * l.length)];
    }

    /* ── Renderer pro Fragetyp: {el, antwort(), zeigeErgebnis(a), loesungText?()} ── */
    var RENDER = {
        mc: function (q) {
            var wahl = null;
            var reihen = mischen(q.options.map(function (o, i) { return { o: o, i: i }; }));
            var btns = reihen.map(function (r) {
                var b = el("button", { class: "opt", text: r.o });
                b.addEventListener("click", function () {
                    if (b.disabled) return;
                    wahl = r.i;
                    btns.forEach(function (x) { x.classList.remove("sel"); });
                    b.classList.add("sel");
                });
                b._i = r.i;
                return b;
            });
            return {
                el: el("div", { class: "opts" }, btns),
                antwort: function () { return wahl; },
                zeigeErgebnis: function (a) {
                    btns.forEach(function (b) {
                        b.disabled = true;
                        b.classList.remove("sel");
                        if (b._i === q.answer) b.classList.add("ok");
                        else if (b._i === a) b.classList.add("bad");
                    });
                },
            };
        },

        label: function (q) {
            var set = K.LABELS[q.labels];
            var farbe = {}; set.forEach(function (l) { farbe[l.k] = l.farbe; });
            var aktiv = set[0].k;
            var werte = q.parts.map(function () { return null; });

            var pals = set.map(function (l) {
                var b = el("button", { class: "pal" + (l.k === aktiv ? " aktiv" : ""), style: "--c:" + l.farbe, text: l.k.length <= 2 ? l.k + " · " + l.name : l.name });
                b.addEventListener("click", function () { aktiv = l.k; aktualisierePalette(); });
                b._k = l.k;
                return b;
            });
            var radierer = el("button", { class: "pal radierer", text: "🧽 löschen" });
            radierer.addEventListener("click", function () { aktiv = null; aktualisierePalette(); });
            radierer._k = null;
            pals.push(radierer);
            function aktualisierePalette() {
                pals.forEach(function (p) { p.classList.toggle("aktiv", p._k === aktiv); });
            }

            var segs = q.parts.map(function (p, i) {
                var lab = el("span", { class: "lab", text: "" });
                var b = el("button", { class: "seg" }, [el("span", { text: p[0] }), lab]);
                b.addEventListener("click", function () {
                    if (b.disabled) return;
                    werte[i] = werte[i] === aktiv ? null : aktiv;
                    zeichne(b, lab, werte[i]);
                });
                return b;
            });
            function zeichne(b, lab, k) {
                lab.textContent = k ? kurz(k) : "";
                b.classList.toggle("hat", !!k);
                if (k) b.style.setProperty("--c", farbe[k]); else b.style.removeProperty("--c");
            }
            function kurz(k) {
                var l = set.filter(function (x) { return x.k === k; })[0];
                return q.labels === "adverbial" ? l.name : l.k;
            }
            var tipp = q.labels === "adverbial"
                ? "Wähle oben die Art (Farbe) und tippe dann auf die Satzteile. Was keine adverbiale Bestimmung ist, bleibt leer."
                : "Wähle oben ein Satzglied und tippe dann auf die Satzteile. Jedes Kästchen braucht eine Beschriftung!";

            return {
                el: el("div", null, [
                    el("div", { class: "palette" }, pals),
                    el("div", { class: "segs" }, segs),
                    el("div", { class: "hinweis", text: tipp }),
                ]),
                antwort: function () { return werte.slice(); },
                zeigeErgebnis: function (a) {
                    pals.forEach(function (p) { p.disabled = true; });
                    segs.forEach(function (b, i) {
                        b.disabled = true;
                        var soll = q.parts[i][1] || null;
                        var ok = soll === (a[i] || null);
                        b.classList.add(ok ? "ok" : "bad");
                        if (!ok) b.appendChild(el("span", { class: "soll", text: "→ " + (soll ? kurz(soll) : "keine AB") }));
                    });
                },
            };
        },

        tap: function (q) {
            var toks = L.tapTokens(q.text);
            var gewaehlt = {};
            var btns = toks.map(function (t, i) {
                var b = el("button", { class: "tok", text: t.t });
                b.addEventListener("click", function () {
                    if (b.disabled) return;
                    gewaehlt[i] = !gewaehlt[i];
                    b.classList.toggle("sel", gewaehlt[i]);
                });
                return b;
            });
            return {
                el: el("div", { class: "tapline" }, btns),
                antwort: function () { return Object.keys(gewaehlt).filter(function (k) { return gewaehlt[k]; }).map(Number); },
                zeigeErgebnis: function () {
                    btns.forEach(function (b, i) {
                        b.disabled = true;
                        b.classList.remove("sel");
                        if (toks[i].ok && gewaehlt[i]) b.classList.add("ok");
                        else if (!toks[i].ok && gewaehlt[i]) b.classList.add("bad");
                        else if (toks[i].ok) b.classList.add("miss");
                    });
                },
                loesungText: function () { return toks.filter(function (t) { return t.ok; }).map(function (t) { return t.t.replace(/[,.]$/, ""); }).join(" "); },
            };
        },

        comma: function (q) {
            var c = L.commaTokens(q.text);
            var an = c.gaps.map(function () { return false; });
            var kids = [];
            var gapBtns = [];
            c.words.forEach(function (w, i) {
                kids.push(el("span", { class: "wort", text: w }));
                if (i < c.gaps.length) {
                    var g = el("button", { class: "gap", "aria-label": "Komma nach „" + w + "“", text: "" });
                    g.addEventListener("click", function () {
                        if (g.disabled) return;
                        an[i] = !an[i];
                        g.textContent = an[i] ? "," : "";
                        g.classList.toggle("an", an[i]);
                    });
                    gapBtns.push(g);
                    kids.push(g);
                }
            });
            return {
                el: el("div", null, [
                    el("div", { class: "commaline" }, kids),
                    el("div", { class: "hinweis", text: "Tippe zwischen zwei Wörter, um ein Komma zu setzen oder wieder wegzunehmen." }),
                ]),
                antwort: function () { return an.slice(); },
                zeigeErgebnis: function () {
                    gapBtns.forEach(function (g, i) {
                        g.disabled = true;
                        if (c.gaps[i] && an[i]) g.classList.add("ok");
                        else if (!c.gaps[i] && an[i]) g.classList.add("bad");
                        else if (c.gaps[i]) { g.classList.add("miss"); g.textContent = ","; }
                    });
                },
                loesungText: function () { return q.text; },
            };
        },

        gap: function (q) {
            var parts = L.gapParts(q.text);
            var selects = [];
            var kids = parts.map(function (p) {
                if (!Array.isArray(p)) return document.createTextNode(p);
                var s = el("select", { "aria-label": "Lücke" }, [el("option", { value: "", text: "…" })].concat(
                    mischen(p).map(function (o) { return el("option", { value: o, text: o }); })
                ));
                s._soll = p[0];
                selects.push(s);
                return s;
            });
            return {
                el: el("div", { class: "gaptext" }, kids),
                antwort: function () { return selects.map(function (s) { return s.value; }); },
                zeigeErgebnis: function () {
                    selects.forEach(function (s) {
                        s.disabled = true;
                        s.classList.add(s.value === s._soll ? "ok" : "bad");
                    });
                },
                loesungText: function () {
                    return parts.map(function (p) { return Array.isArray(p) ? p[0] : p; }).join("");
                },
            };
        },

        order: function (q) {
            var tiles = L.orderTiles(q.answers[0]).concat(q.extra || []).map(function (t, i) { return { t: t, id: i }; });
            var gebaut = [];
            var pool = mischen(tiles);
            var ziel = el("div", { class: "ziel" });
            var poolEl = el("div", { class: "pool" });
            var gesperrt = false;

            function tileBtn(t, inZiel) {
                var b = el("button", { class: "tile" + (/^[,.!?]$/.test(t.t) ? " zeichen" : ""), text: t.t });
                b.addEventListener("click", function () {
                    if (gesperrt) return;
                    if (inZiel) {
                        gebaut = gebaut.filter(function (x) { return x !== t; });
                        pool.push(t);
                    } else {
                        pool = pool.filter(function (x) { return x !== t; });
                        gebaut.push(t);
                    }
                    zeichne();
                });
                return b;
            }
            function zeichne() {
                ziel.innerHTML = "";
                poolEl.innerHTML = "";
                if (!gebaut.length) ziel.appendChild(el("span", { class: "leer", text: "Tippe die Wörter in der richtigen Reihenfolge an …" }));
                gebaut.forEach(function (t) { ziel.appendChild(tileBtn(t, true)); });
                pool.forEach(function (t) { poolEl.appendChild(tileBtn(t, false)); });
            }
            zeichne();

            return {
                el: el("div", null, [ziel, poolEl, q.extra ? el("div", { class: "hinweis", text: "Achtung: Nicht alle Kacheln werden gebraucht!" }) : null]),
                antwort: function () { return gebaut.map(function (t) { return t.t; }); },
                zeigeErgebnis: function (a) {
                    gesperrt = true;
                    ziel.classList.add(L.istRichtig(q, a) ? "ok" : "bad");
                },
                loesungText: function () { return q.answers[0]; },
            };
        },
    };

    /* ── Ergebnis ── */
    function ergebnis() {
        var n = state.erstVersuche;
        var pct = n ? Math.round((state.richtig / n) * 100) : 0;
        var sterne = pct >= 90 ? 3 : pct >= 70 ? 2 : pct >= 50 ? 1 : 0;
        var spruch = ["Dranbleiben – Übung macht den Meister! 💪", "Schon ordentlich – da geht noch was! 🙂", "Richtig gut! Fast perfekt. 🌟", "Wow – Grammatik-Profi! 🏆"][sterne];

        app.innerHTML = "";
        var box = el("div", { class: "ergebnis" }, [
            el("h1", { text: state.titel }),
            el("div", { class: "sterne", text: "★★★".slice(0, sterne) + "☆☆☆".slice(0, 3 - sterne) }),
            el("div", { class: "gross", text: state.richtig + " / " + n }),
            el("p", { class: "soft", text: pct + " % beim ersten Versuch richtig · " + spruch }),
        ]);
        app.appendChild(box);

        if (state.falsch.length) {
            // Merkregeln der Themen, in denen Fehler passiert sind
            var themen = [];
            state.falsch.forEach(function (q) { if (themen.indexOf(q.topic) < 0) themen.push(q.topic); });
            app.appendChild(el("h2", { text: "💡 Das solltest du dir merken" }));
            themen.forEach(function (id) {
                var t = thema(id);
                app.appendChild(el("div", { class: "card merke", style: "margin-bottom:10px" }, [
                    el("b", { text: t.emoji + " " + t.name }),
                    el("ul", null, t.merke.map(function (m) { return el("li", { text: m }); })),
                ]));
            });

            app.appendChild(el("h2", { text: "Das ging beim ersten Mal schief" }));
            app.appendChild(el("div", { class: "fehlerliste" }, state.falsch.map(function (q) {
                return el("div", { class: "card" }, [
                    el("b", { text: q.q.split("\n")[0] }),
                    satzVon(q) ? el("div", { class: "soft", text: satzVon(q) }) : null,
                    el("div", { class: "small", style: "margin-top:4px", text: q.explain }),
                ]);
            })));
        }

        var nochmal = state.falsch.slice();
        app.appendChild(el("div", { class: "actions", style: "justify-content:center" }, [
            nochmal.length ? el("button", { class: "btn", text: "Fehler nochmal üben", onclick: function () { quiz("Fehler wiederholen", nochmal); } }) : null,
            el("button", { class: "btn sec", text: "Zur Startseite", onclick: start }),
        ]));
    }

    // Aufgabensatz (mit Lösung) für die Fehlerliste
    function satzVon(q) {
        if (q.text) return q.text.replace(/[\[\]]/g, "").replace(/\{([^|}]+)[^}]*\}/g, "$1");
        if (q.parts) return q.parts.map(function (p) { return p[0]; }).join(" ") + ".";
        return null;
    }

    // Für automatische Tests
    window.SatzbauApp = { start: start, quiz: quiz, get state() { return state; } };

    start();
})();
