/* Browser-Test: node test-ui.js  (braucht Playwright) */
"use strict";
const { chromium } = require("playwright");
const path = require("path");
const L = require("./logik.js");
const K = require("./fragen.js");

(async () => {
    const browser = await chromium.launch();
    const page = await browser.newPage({ viewport: { width: 390, height: 844 } });
    const errors = [];
    page.on("pageerror", e => errors.push(e.message));
    page.on("console", m => { if (m.type() === "error" && !/fonts|ERR_FAILED/.test(m.text())) errors.push(m.text()); });
    await page.route(/fonts\.(googleapis|gstatic)\.com/, r => r.abort());
    await page.goto("file://" + path.join(__dirname, "index.html"));

    // 1) Alle Fragen richtig über die Oberfläche lösen
    await page.evaluate(() => SatzbauApp.quiz("Alle", Katalog.FRAGEN));
    let n = 0;
    for (;;) {
        const id = await page.evaluate(() => { const s = SatzbauApp.state; const it = s && s.queue[s.idx]; return it ? it.q.id : null; });
        if (!id) break;
        const q = K.FRAGEN.find(f => f.id === id);
        const card = page.locator(".card");
        if (q.type === "mc") {
            await card.locator(".opt", { hasText: q.options[q.answer] }).first().click();
        } else if (q.type === "label") {
            const keys = K.LABELS[q.labels].map(l => l.k);
            for (let i = 0; i < q.parts.length; i++) {
                if (!q.parts[i][1]) continue;
                await card.locator(".pal").nth(keys.indexOf(q.parts[i][1])).click();
                await card.locator(".seg").nth(i).click();
            }
        } else if (q.type === "tap") {
            for (const i of L.loesung(q)) await card.locator(".tok").nth(i).click();
        } else if (q.type === "comma") {
            const g = L.loesung(q);
            for (let i = 0; i < g.length; i++) if (g[i]) await card.locator(".gap").nth(i).click();
        } else if (q.type === "gap") {
            const o = L.loesung(q);
            for (let i = 0; i < o.length; i++) await card.locator("select").nth(i).selectOption(o[i]);
        } else if (q.type === "order") {
            for (const t of L.loesung(q)) await card.locator(".pool .tile", { hasText: t }).filter({ hasText: new RegExp("^" + t.replace(/[.?]/g, "\\$&") + "$") }).first().click();
        }
        await page.click("text=Prüfen");
        const ok = await page.locator(".feedback.ok").count();
        if (!ok) { console.error("✘ nicht als richtig erkannt: " + id); process.exitCode = 1; }
        await page.locator(".actions .btn").click();
        n++;
    }
    const res = await page.locator(".gross").textContent();
    console.log("Durchlauf richtig:", n, "Fragen →", res);
    if (res.trim() !== K.FRAGEN.length + " / " + K.FRAGEN.length) process.exitCode = 1;

    // 2) Falsch beantworten → Wiederholung + Fehlerliste
    await page.evaluate(() => SatzbauApp.quiz("Test", Katalog.FRAGEN.slice(0, 1)));
    await page.click("text=Prüfen");
    if (!(await page.locator(".feedback.bad").count())) { console.error("✘ leere Antwort nicht falsch"); process.exitCode = 1; }
    await page.locator(".actions .btn").click();
    if (!(await page.locator(".chip.nochmal").count())) { console.error("✘ keine Wiederholung"); process.exitCode = 1; }
    await page.click("text=Prüfen");
    await page.locator(".actions .btn").click();
    if (!(await page.locator(".fehlerliste .card").count())) { console.error("✘ keine Fehlerliste"); process.exitCode = 1; }

    // 3) Startseite + Screenshots
    await page.screenshot({ path: path.join(__dirname, "..", "shot-ergebnis.png"), fullPage: true });
    await page.evaluate(() => SatzbauApp.start());
    await page.screenshot({ path: path.join(__dirname, "..", "shot-start.png"), fullPage: true });
    for (const id of ["sg-l3", "km-c3", "rs-o2", "rs-g1"]) {
        await page.evaluate(id => SatzbauApp.quiz("x", Katalog.FRAGEN.filter(q => q.id === id)), id);
        await page.screenshot({ path: path.join(__dirname, "..", "shot-" + id + ".png") });
    }

    if (errors.length) { console.error("JS-Fehler:", errors); process.exitCode = 1; }
    console.log(process.exitCode ? "✘ Test fehlgeschlagen" : "✔ UI-Test ok");
    await browser.close();
})();
