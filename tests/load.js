// Loads the game's lessons, puzzles and translations without a browser
const fs = require('fs'), path = require('path'), vm = require('vm');
const root = path.join(__dirname, '..');
const read = f => fs.readFileSync(path.join(root, f), 'utf8');
const lines = read('game.js').split('\n');
function block(start, end = /^[\]}]\)?;/) {
    const a = lines.findIndex(l => start.test(l));
    if (a < 0) throw new Error('Not found in game.js: ' + start);
    const b = lines.findIndex((l, i) => i > a && end.test(l));
    return lines.slice(a, b + 1).join('\n');
}
const langFiles = [...read('index.html').matchAll(/src="(lang-[^"?]+)/g)].map(m => m[1]);
const code = [
    block(/^const LANG_EN = /), 'const LANGUAGES = { en: { strings: LANG_EN } };',
    'function registerLanguage(code, name, flag, strings) { LANGUAGES[code] = { name, flag, strings }; }',
    block(/^const LOGIC_LESSONS/), block(/^const NPCS = /), block(/^const LOGIC_RUNES/), block(/^const RUNE_QUESTIONS/),
    block(/^const LESSON_EXPLANATIONS/), read('puzzles.js'),
    block(/^const ELEMENTS = /), block(/^const ENEMIES = /), block(/^const STORE_ITEMS = /), block(/^const FISH_TYPES = /),
    block(/^const WEAPONS = /), block(/^const BUILD_RECIPES = /), block(/^const ARENA_TRAINERS = /),
    ...langFiles.map(read),
    `globalThis.out = { LANG_EN, LANGUAGES, LOGIC_LESSONS, NPCS, LOGIC_RUNES, RUNE_QUESTIONS, LESSON_EXPLANATIONS,
        INTERACTIVE_QUESTIONS, FALLACY_HINTS, CIRCUIT_GATES,
        ELEMENTS, ENEMIES, STORE_ITEMS, FISH_TYPES, WEAPONS, BUILD_RECIPES, ARENA_TRAINERS, parseLogic, logicTokens, sameLogic, isBuilderCorrect, runCircuit, allGateChoices, solveLiars, solveGrid };`
].join('\n;\n');
const ctx = { console };
ctx.globalThis = ctx;
vm.createContext(ctx);
vm.runInContext(code, ctx);

// Every English text the game passes to tx(): puzzles, runes, diagrams and plain messages
function allTexts() {
    const X = ctx.out, set = new Set();
    const add = v => { if (typeof v === 'string' && /[A-Za-z\u2713-\u2718]/.test(v) && /[A-Za-z]/.test(v)) set.add(v); };
    for (const m of lines.join('\n').matchAll(/\btx\('((?:[^'\\]|\\.)*)'/g)) add(m[1].replace(/\\'/g, "'"));
    ['Questions', 'Sorting', 'Tables and matching', 'All puzzles', 'Tier 1', 'Tier 2', 'Tier 3', 'Tier 4', 'Tier 5',
        'Bronze', 'Silver', 'Gold', 'Platinum', 'Legendary', 'Truth-teller', 'Liar', 'T', 'F'].forEach(add);
    Object.values(X.LESSON_EXPLANATIONS).forEach(add);
    X.LOGIC_RUNES.forEach(r => { add(r.name); add(r.desc); });
    Object.values(X.RUNE_QUESTIONS).forEach(q => { add(q.q); q.choices.forEach(add); });
    Object.entries(X.FALLACY_HINTS).forEach(e => e.forEach(add));
    Object.keys(X.CIRCUIT_GATES).forEach(add);
    Object.values(X.INTERACTIVE_QUESTIONS).forEach(bank => Object.values(bank).flat().forEach(q => {
        [q.prompt, q.statement, q.argument].forEach(add);
        [q.choices, q.headers, q.elements, q.people, q.cols].forEach(l => (l || []).forEach(add));
        if (q.rows) q.rows.flat().forEach(add);
        if (q.pairs) q.pairs.forEach(p => { add(p.left); add(p.right); });
        if (q.says) q.says.forEach(s => add(s[1]));
        if (q.clues) q.clues.forEach(c => add(c[0]));
    }));
    diagramTexts().forEach(add);
    // Names of creatures, moves, things and places
    const named = x => { add(x.name); add(x.desc); if (x.power) add(x.power.name); };
    [X.ENEMIES, Object.values(X.ELEMENTS), X.STORE_ITEMS.map(i => ({ name: i.name })), X.FISH_TYPES, Object.values(X.WEAPONS), X.BUILD_RECIPES, X.NPCS].forEach(l => l.forEach(named));
    X.ARENA_TRAINERS.forEach(tr => { add(tr.name); add(tr.dialogue); tr.zords.forEach(z => { add(z.nickname); add(z.species); named(z); }); });
    const src = lines.join('\n');
    for (const m of src.matchAll(/\bname: '((?:Floor|Peak) \d+: [^']+)'/g)) add(m[1]);
    for (const m of src.matchAll(/\{ id: '\w+', name: '([^']+)', x: \d+/g)) add(m[1]);
    for (const m of block(/^const HOUSE_INTERIORS/).matchAll(/^ {8}name: '((?:[^'\\]|\\.)*)'/gm)) add(m[1].replace(/\\'/g, "'"));
    add('Frugalway'); add('Logic Land General Store');
    pageTexts().forEach(add);
    return [...set].filter(x => !/^([A-Z]|\{[^a-z]*\}|\d+)$/.test(x) || x === 'T' || x === 'F')
        .filter(x => !/^([PF]\d|HP:|KB? ?[X+]B?|LB \/ RB)$/.test(x)); // the same in every language
}

// Words written straight into index.html, split the same way translatePage() does
function pageTexts() {
    const body = read('index.html').split('<body')[1].replace(/<(script|style)[\s\S]*?<\/\1>|<!--[\s\S]*?-->/g, '');
    return [...body.matchAll(/>([^<>]+)</g)].map(m => m[1].replace(/&amp;/g, '&').trim()).filter(x => /[A-Za-z]{2}/.test(x) && !/^&#/.test(x))
        .flatMap(x => { const row = x.match(/^(.+?) (\.+) (.+)$/); return row ? [row[1], row[3]] : [x]; });
}

// Draw every lesson picture on a pretend canvas and note the text it writes
function diagramTexts() {
    const a = lines.findIndex(l => /^function drawLessonDiagram/.test(l)), b = lines.findIndex((l, i) => i > a && /^}/.test(l));
    const seen = [];
    const pen = new Proxy({}, { get: (_, k) => k === 'measureText' ? () => ({ width: 0 }) : () => {}, set: () => true });
    const canvas = { style: {}, getContext: () => pen, remove: () => { canvas.removed = true; } };
    const draw = new Function('document', 'tx', 'isRtl', lines.slice(a, b + 1).join('\n') + '; return drawLessonDiagram;')(
        { createElement: () => canvas }, s => { seen.push(s); return s; }, () => false);
    ctx.out.LOGIC_LESSONS.forEach(l => {
        canvas.removed = false;
        draw(l.id, { appendChild() {} });
        if (canvas.removed) throw new Error('No picture for lesson ' + l.id);
    });
    return seen;
}

// Same order as findText() in game.js: main list, menu words, shop
function translated(lang, text) {
    if (lang.text && lang.text[text]) return lang.text[text];
    const key = Object.keys(ctx.out.LANG_EN).find(k => ctx.out.LANG_EN[k] === text);
    return (key && lang.strings[key]) || ((lang.storeItems || {})[text] || {}).name;
}

module.exports = { ...ctx.out, langFiles, lines, allTexts, translated };
