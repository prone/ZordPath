// Checks every puzzle has one right answer and every language is complete.
// Run with: npm test   (or: node tests/check.js es   for one language)
const X = require('./load.js');
const only = process.argv[2];
const problems = [];
const bad = (where, msg) => problems.push(`${where}: ${msg}`);
const same = (a, b) => a.length === b.length && a.every((v, i) => v === b[i]);

// --- Questions ---
X.LOGIC_LESSONS.forEach(l => l.questions.forEach((q, i) => {
    if (q.choices.length !== 4 || new Set(q.choices).size !== 4) bad(`en ${l.id} #${i + 1}`, 'needs 4 different choices');
    if (!(q.answer in q.choices)) bad(`en ${l.id} #${i + 1}`, 'answer is not one of the choices');
}));
const guessable = lessons => {
    const all = lessons.flatMap(l => l.questions);
    return all.filter(q => q.choices.every((c, k) => k === q.answer || c.length < q.choices[q.answer].length)).length / all.length;
};
if (guessable(X.LOGIC_LESSONS) > 0.35) bad('en', 'the right answer is too often the longest one');

// --- Puzzles ---
const asExpr = h => X.logicTokens(h.replace(/IF (.+?) THEN (NOT \w|\w)/g, '$1 IMPLIES $2'));
for (const l of X.LOGIC_LESSONS) if (!X.INTERACTIVE_QUESTIONS[l.id]) bad(l.id, 'has no puzzles');
for (const [id, bank] of Object.entries(X.INTERACTIVE_QUESTIONS)) {
    const each = (type, fn) => (bank[type] || []).forEach((q, i) => fn(q, `${id} ${type} ${i + 1}`));
    each('classifier', (q, at) => { if (!q.choices.includes(q.answer)) bad(at, 'no right choice'); });
    each('fallacy', (q, at) => {
        if (new Set(q.choices).size !== 4) bad(at, 'needs 4 different choices');
        q.choices.forEach(c => { if (!X.FALLACY_HINTS[c]) bad(at, 'no hint for ' + c); });
    });
    each('truthTable', (q, at) => {
        if (q.blanks.length !== q.answers.length) return bad(at, 'blanks and answers do not line up');
        const rows = q.rows.map(r => [...r]);
        q.blanks.forEach((b, i) => { rows[b.r][b.c] = q.answers[i]; });
        const letters = q.headers.map((h, c) => /^[A-Z]$/.test(h) ? [h, c] : null).filter(Boolean);
        if (letters.length) rows.forEach((row, r) => {
            const v = {};
            letters.forEach(([h, c]) => { v[h] = row[c] === 'T'; });
            q.headers.forEach((h, c) => {
                const f = !/[a-z]/.test(h) && X.parseLogic(asExpr(h));
                if (f && f(v) !== (row[c] === 'T')) bad(at, `row ${r + 1}, ${h} is wrong`);
            });
        });
    });
    each('builder', (q, at) => {
        if (!X.isBuilderCorrect(q, q.target)) bad(at, 'its own answer is not accepted');
        if (!q.target.every(tok => q.elements.includes(tok))) bad(at, 'answer needs a missing piece');
    });
    each('circuit', (q, at) => {
        const ok = X.allGateChoices(q).filter(g => X.runCircuit(q, g).every(r => r.want === r.got)).length;
        if (!ok) bad(at, 'cannot be solved');
    });
    each('liars', (q, at) => { if (X.solveLiars(q).length !== 1) bad(at, X.solveLiars(q).length + ' solutions'); });
    each('grid', (q, at) => { if (X.solveGrid(q).length !== 1) bad(at, X.solveGrid(q).length + ' solutions'); });
}

// --- Translations ---
const texts = X.allTexts();
const holes = s => (String(s).match(/\{(n|name|answer|rune|badge|xp|move|trainer|enemy)\}/g) || []).sort();
for (const [code, lang] of Object.entries(X.LANGUAGES)) {
    if (code === 'en' || (only && code !== only)) continue;
    Object.keys(X.LANG_EN).forEach(k => { if (!lang.strings[k]) bad(code, `menu text missing: ${k}`); });
    const text = lang.text || {};
    texts.forEach(s => {
        if (!X.translated(lang, s)) bad(code, `text missing: ${JSON.stringify(s)}`);
        else if (!same(holes(s), holes(X.translated(lang, s)))) bad(code, `{...} parts differ: ${s}`);
    });
    X.STORE_ITEMS.forEach(i => { if (!((lang.storeItems || {})[i.name] || {}).desc) bad(code, `shop item missing: ${i.name}`); });
    Object.keys(text).forEach(s => { if (!texts.includes(s)) bad(code, `text not used by the game: ${JSON.stringify(s)}`); });
    X.LOGIC_LESSONS.forEach(l => {
        const tr = lang.lessons && lang.lessons[l.id];
        if (!tr) return bad(code, `lesson missing: ${l.id}`);
        if (!tr.title || !tr.content) bad(code, `${l.id} needs a title and content`);
        if (tr.questions.length !== l.questions.length) return bad(code, `${l.id} has ${tr.questions.length} questions, not ${l.questions.length}`);
        l.questions.forEach((q, i) => {
            const u = tr.questions[i], at = `${code} ${l.id} #${i + 1}`;
            if (u.answer !== q.answer) bad(at, 'right answer is in another place than in English');
            if (u.choices.length !== 4 || new Set(u.choices).size !== 4) bad(at, 'needs 4 different choices');
            if (!!u.why !== !!q.why) bad(at, q.why ? 'why is missing' : 'has a why that English does not');
        });
    });
    const g = guessable(Object.values(lang.lessons || {}));
    if (g > 0.35) bad(code, `the right answer is the longest one in ${Math.round(g * 100)}% of questions (35% at most)`);
    // Different answers must stay different once translated
    Object.entries(X.INTERACTIVE_QUESTIONS).forEach(([id, bank]) => Object.values(bank).flat().forEach(q => {
        const list = q.choices || q.cols || (q.pairs && [...new Set(q.pairs.map(p => p.right))]);
        if (list && new Set(list.map(c => text[c] || c)).size !== new Set(list).size) bad(code, `${id}: two answers read the same: ${list.join(' / ')}`);
    }));
}

const questions = X.LOGIC_LESSONS.reduce((n, l) => n + l.questions.length, 0);
const puzzles = Object.values(X.INTERACTIVE_QUESTIONS).flatMap(b => Object.values(b)).flat().length;
console.log(`${X.LOGIC_LESSONS.length} lessons, ${questions} questions, ${puzzles} puzzles, ${texts.length} texts to translate per language`);
if (problems.length) {
    console.log(problems.slice(0, 60).join('\n'));
    if (problems.length > 60) console.log(`...and ${problems.length - 60} more`);
    console.log(`${problems.length} problems`);
    process.exit(1);
}
console.log('All good');
