// ============================================================
// ZordPath - Logic Land RPG (Stardew Valley-style top-down)
// ============================================================

// ============================================================
// INTERNATIONALIZATION (i18n)
// ============================================================
const LANG_EN = {
    pushStart: 'NEW PLAYER', continue: 'Continue', correct: 'Correct!', incorrect: 'Incorrect!',
    tryAgain: 'Try Again', next: 'Next', back: 'Back', viewDiagram: 'View Diagram',
    startQuiz: 'Start Quiz!', fight: 'FIGHT', zord: 'ZORD', item: 'ITEM', run: 'RUN',
    attack: 'Attack', switchZord: 'Switch Zord', retreat: 'Retreat', potion: 'Potion',
    deploy: 'Deploy', catch: 'Catch', block: 'Block', action: 'ACTION', talk: 'TALK',
    inventory: 'INV', map: 'MAP', help: 'HELP', quiz: 'QUIZ',
    leaveStore: 'Leave Store', buy: 'Buy', soldOut: 'SOLD OUT', rubies: 'Rubies',
    healAll: 'Heal All Zords', free: 'FREE', confirm: 'Confirm', cancel: 'Cancel',
    close: 'Close', save: 'Save', delete: 'Delete', emptySlot: 'Empty Slot',
    enterHouse: 'Enter House', enterStore: 'Enter Store', enterArena: 'Enter Arena',
    readSign: 'Read Sign', fishHere: 'Fish here', enter: 'Enter', search: 'Search',
    exit: 'Exit', zordHospital: 'Zord Hospital', zordSpa: 'Zord Spa',
    testing: 'TESTING', levelUp: 'LEVEL UP!', reportCard: 'REPORT CARD',
    strengths: 'Strengths', needsPractice: 'Needs Practice',
    mostMissed: 'Most Missed Questions', downloadPdf: 'Download PDF',
    overallScore: 'Overall Score', student: 'Student', date: 'Date',
    topic: 'Introduction to Logic', playTime: 'Play Time',
    slide: 'Slide', of: 'of', question: 'Question', score: 'Score',
    streak: 'Streak', lives: 'Lives', bankQuit: 'Bank Points & Quit',
    challengeComplete: 'Challenge Complete!', gameOver: 'Game Over!',
    runesCollected: 'Logic Runes', zordsCaught: 'Zords Caught',
    sailToIsland: 'Sail to the Island!', sailToBeach: 'Sail to Beach',
    sailingToIsland: 'Sailing to Mystery Island...', sailingToBeach: 'Sailing back to Coral Cove...',
    perfectCast: 'Perfect cast!', goodCast: 'Good cast!',
    waitingBite: 'Waiting for a bite...', fishOn: 'FISH ON!',
    easyReel: 'Perfect cast - easy reel!', mashSpace: 'Mash Space to reel in!',
    nothingHere: 'Nothing to find here.', alreadyCollected: 'You already collected this rune.',
    wrongAnswer: 'Wrong!', correctAnswer: 'Correct!', theAnswerIs: 'The answer is:',
    comeBackLater: 'Come back and try again!', catchSuccessful: 'Catch successful!',
    brokeFree: 'broke free!', escaped: 'Escaped!', escapeConfirm: 'Try to escape?', defeated: 'defeated!',
    victory: 'Victory!', youWereDefeated: 'You were defeated...',
    caught: 'CAUGHT!', giveNickname: 'Give it a nickname:',
    chooseZord: 'Choose a Zord to deploy!',
    yourZordFainted: 'Your Zord fainted! Choose another!',
    allZordsFainted: 'All your Zords fainted!',
    cantRunArena: "Can't run from an Arena battle!",
    noZords: 'You have no Zords yet!', startChallenge: 'Start Challenge!',
    tellMeMore: 'Tell me more', notNow: 'Not now',
    returnToTown: 'Return to Town', returnToArena: 'Return to Arena',
    startTraining: 'Start Training', backToSpa: 'Back to Spa',
    trainingComplete: 'Training Complete!', addToBench: 'Add to Bench',
    removeFromBench: 'Remove', benchFull: 'Bench Full',
    challenge: 'Challenge', rematch: 'Rematch',
    selectLanguage: 'Language',
    theLegendOf: 'THE  LEGEND  OF',
    worldsOfKnowledge: 'WORLDS OF KNOWLEDGE',
    emptySlotN: 'Empty Slot',
    // Additional UI
    built: 'BUILT', build: 'Build', theArena: 'The Arena',
    continueBattle: 'Continue Battle', switchZord: 'Switch Zord',
    yourZords: 'Your Zords', goodbye: 'Goodbye',
    trainZords: 'Train Your Zords (Answer Questions for XP!)',
    trainDesc: 'Answer 5 quiz questions correctly to earn XP for all bench Zords. Costs 5 rubies per session.',
    remove: 'Remove', collect: 'Collect!',
    runeYours: 'Correct! The rune is yours!',
    readyChallenge: 'Ready to test your logic skills? Enter Challenge Mode!',
    spaComplete: 'Zord Spa - Training Complete!',
    notQuiteRight: 'Not quite right.',
    gotIt: 'Got it! Moving on.',
    studyAnswer: 'Study the answer, then try again for a second chance to catch!',
    classify: 'Classify this statement:', spotFallacy: 'Spot the fallacy in this argument:',
    checkAnswers: 'Check Answers', matchFrom: 'Match from:', matchTo: 'Match to:',
    clickToBuild: 'Click elements below to build...',
    undo: 'Undo', clear: 'Clear', submit: 'Submit', testCircuit: 'Test Circuit',
    fightYourself: 'Fight yourself', runAway: 'Run away',
    allHealedUp: 'There you go! All healed up!',
    tellAboutZords: 'Tell me about Zords',
    tellAboutIsland: 'Tell me about the island',
    aimCast: 'Aim with arrows/WASD, Space to cast!',
    noBite: 'No bite... too far from the ripple. Press Space to try again.',
    nibbling: 'Something is nibbling...',
    fishBrokeFree: 'The fish broke free at the last moment! Press Space to try again.',
    fishGotAway: 'The fish got away! Press Space to try again.',
    keepFishing: 'Keep Fishing', leave: 'Leave',
    casting: 'Casting...', reeledIn: 'Reeled in. Aim and cast again!',
    interactEnterHouse: '[E/Space] Enter House',
    interactEnterStore: '[E/Space] Enter Store',
    interactReadSign: '[E/Space] Read Sign',
    interactEnter: '[E/Space] Enter',
    interactFish: '[E/Space] Fish here',
    interactArena: '[E/Space] Enter Arena',
    interactHospital: '[E/Space] Zord Hospital',
    interactSpa: '[E/Space] Zord Spa',
    interactTalk: '[E/Space] Talk to',
    interactBuild: '[E/Space] Open Build Menu',
    downloadPdf: 'Download PDF',
    hpFull: 'HP is full', noItems: 'No items',
    equipment: 'Equipment', buildingMaterials: 'Building Materials',
    why: 'Why?', leaveStore: 'Leave Store',
    // Location names
    loc_cave: 'The Caverns', loc_town: 'Verdant Village', loc_forest: 'Whispering Woods',
    loc_beach: 'Coral Cove', loc_mountains: 'Iron Peak Range', loc_zordarena: 'Zord Colosseum',
    loc_island: 'Mystery Island', loc_peak_1: 'Rocky Foothills', loc_peak_2: 'Pine Ridge',
    loc_peak_3: 'Frozen Pass', loc_peak_4: 'Windswept Crag', loc_peak_5: 'The Summit',
    loc_temple_1: 'Hall of Truth', loc_temple_2: 'Chamber of Negation',
    loc_temple_3: 'The Grand Library', loc_temple_4: 'Frozen Sanctum',
    loc_temple_5: 'Lava Labyrinth', loc_temple_6: 'The Void Between',
    loc_temple_7: 'Sanctum of the Arch-Logician',
    // Sign texts
    sign_cave: 'Exit to Verdant Village -->',
    sign_town_left: '<-- The Caverns (enemies!)',
    sign_town_right: 'Whispering Woods -->',
    sign_town_north: 'Coral Cove ^',
    sign_town_south: 'v Iron Peak Range',
    sign_forest_left: '<-- Back to Village',
    sign_forest_right: 'Temple of Logic --> (Defeat the Logic Lord first!)',
    sign_beach_south: 'Back to Village v',
    sign_beach_dock: 'Fishing Dock - Cast your line!',
    sign_mtn_north: 'Back to Village ^',
    sign_mtn_deep: 'Beware! Strong creatures dwell deeper in the peaks.',
    sign_mtn_south: 'v The Peak Climb (5 levels to the summit!)',
    sign_peak: 'The air grows thinner... keep climbing!',
    sign_beach_ferry: 'Ferry to Mystery Island! Talk to Captain Finn.',
    sign_island_ferry: 'Ferry back to Coral Cove. Talk to Captain Finn.',
    sign_island: 'Welcome to Mystery Island! Rare Zords roam here.',
    sign_town_arena: 'Zord Colosseum v (Battle, Heal & Train!)',
    sign_arena_battle: 'The Arena - Battle Town Trainers!',
    sign_arena_hospital: 'Zord Hospital - Heal your Zords!',
    sign_arena_spa: 'Zord Spa - Train & Level Up!',
    sign_arena_exit: 'Back to Village v',
    sign_island_store: 'Frugalway - Island Grocery Store',
    // NPC / Menus
    buyZordCage: 'Buy ZordCage (20 rubies)',
    youHave: 'You have',
    healToFull: 'Heal me to full HP (free)',
    viewZordList: 'View ZordList',
    yourBench: 'Your bench',
    zordsReady: 'Zord(s) ready',
    allZords: 'All Zords',
    startTrainingCost: 'Start Training (5 rubies,',
    benchZords: 'bench Zords)',
    healAllInjured: 'injured',
    answerToClaimRune: 'To claim the',
    answerThis: 'answer this:',
    answerCorrectly: 'Answer correctly to catch',
    talkTo: 'Talk to',
    areas: 'Areas',
    // Character select
    chooseCharacter: 'Choose Your Hero',
    enterName: 'Enter your name:',
    startAdventure: 'Tap a hero to select',
    start: 'Start',
    playersFull: 'There are already 4 players. Delete one to add another.',
    switchPlayer: 'Switch Player',
    switchPlayerConfirm: 'Save and go back to the title screen?',
    // Help
    controls: 'Controls',
    movement: 'Movement',
    actions: 'Actions',
    battle: 'Battle',
    fishing: 'Fishing',
    controller: 'Controller',
    language: 'Language',
    // Report card
    subjectBreakdown: 'Subject Breakdown',
    // Misc
    caught2: 'caught',
    potionHeal: 'Potion',
    heal30hp: 'Heal 30 HP',
    sell: 'Sell',
    fish: 'Fish'
};

// Language registry — translations loaded from lang-*.js files
const LANGUAGES = {
    en: { name: 'English', flag: '\u{1F1FA}\u{1F1F8}', strings: LANG_EN },
};

// Current language
let currentLang = localStorage.getItem('zordpath_lang') || 'en';

// Translation function
function t(key) {
    const lang = LANGUAGES[currentLang];
    if (lang && lang.strings && lang.strings[key]) return lang.strings[key];
    return LANG_EN[key] || key;
}

// Register a language (called from lang-*.js files)
function registerLanguage(code, name, flag, strings) {
    LANGUAGES[code] = { name, flag: flag || '', strings };
}

function setLanguage(code) {
    if (LANGUAGES[code]) {
        currentLang = code;
        localStorage.setItem('zordpath_lang', code);
    }
}

// Get translated NPC dialogue line
function getNpcDialogue(npcName, index) {
    const lang = LANGUAGES[currentLang];
    if (lang && lang.npcDialogue && lang.npcDialogue[npcName]) {
        const lines = lang.npcDialogue[npcName];
        if (lines[index]) return lines[index];
    }
    // Fall back to English dialogue from NPCS array
    const npc = NPCS.find(n => n.name === npcName);
    return npc ? npc.dialogue[index % npc.dialogue.length] : '';
}

// Get translated NPC name
function getNpcName(npcName) {
    const lang = LANGUAGES[currentLang];
    if (lang && lang.npcNames && lang.npcNames[npcName]) return lang.npcNames[npcName];
    return npcName;
}

// Get translated store item name/desc
function getItemName(itemId) {
    const lang = LANGUAGES[currentLang];
    if (lang && lang.storeItems && lang.storeItems[itemId]) return lang.storeItems[itemId].name;
    const item = STORE_ITEMS.find(i => i.id === itemId);
    return item ? item.name : itemId;
}
function getItemDesc(itemId) {
    const lang = LANGUAGES[currentLang];
    if (lang && lang.storeItems && lang.storeItems[itemId]) return lang.storeItems[itemId].desc;
    const item = STORE_ITEMS.find(i => i.id === itemId);
    return item ? item.desc : '';
}

// Get translated diagram text (falls back to English key itself)
function td(key) {
    const lang = LANGUAGES[currentLang];
    if (lang && lang.diagram && lang.diagram[key]) return lang.diagram[key];
    return key; // For diagrams, the key IS the English text
}

// Get translated character name
function getCharName(charId) {
    const lang = LANGUAGES[currentLang];
    if (lang && lang.charNames && lang.charNames[charId]) return lang.charNames[charId];
    const cls = CHARACTER_CLASSES.find(c2 => c2.id === charId);
    return cls ? cls.name : charId;
}

// Get translated character description
function getCharDesc(charId) {
    const lang = LANGUAGES[currentLang];
    if (lang && lang.charDescs && lang.charDescs[charId]) return lang.charDescs[charId];
    const cls = CHARACTER_CLASSES.find(c2 => c2.id === charId);
    return cls ? cls.desc : '';
}

// Get translated location name
function getLocationName(loc) {
    return t('loc_' + loc) || loc;
}

// Get a lesson with translated content if available
function getLesson(lessonId) {
    const original = LOGIC_LESSONS.find(l => l.id === lessonId);
    const lang = LANGUAGES[currentLang];
    if (lang && lang.lessons && lang.lessons[lessonId]) {
        const translated = lang.lessons[lessonId];
        return { ...original, ...translated, id: lessonId };
    }
    return original;
}

// In-game confirm dialog (replaces browser confirm())
// onNo and opts are optional. opts.keys: Enter/Y confirms, Escape/N cancels.
// opts.yesLabel renames the confirm button. opts.single leaves out Cancel.
function showGameConfirm(message, onYes, onNo, opts) {
    let keyHandler = null;
    const close = (yes) => {
        if (keyHandler) document.removeEventListener('keydown', keyHandler, true);
        overlay.remove();
        if (yes) onYes(); else if (onNo) onNo();
    };
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);z-index:9999;display:flex;align-items:center;justify-content:center;';
    const box = document.createElement('div');
    box.style.cssText = 'background:var(--panel-bg);border:3px solid var(--gold);padding:24px 32px;font-family:"Press Start 2P",monospace;text-align:center;max-width:400px;';
    const msg = document.createElement('div');
    msg.style.cssText = 'font-size:11px;color:var(--text);margin-bottom:20px;line-height:2.2;';
    msg.textContent = message;
    box.appendChild(msg);
    const btnRow = document.createElement('div');
    btnRow.style.cssText = 'display:flex;gap:12px;justify-content:center;';
    const yesBtn = document.createElement('button');
    yesBtn.className = 'btn btn-primary';
    yesBtn.style.fontSize = '10px';
    yesBtn.textContent = (opts && opts.yesLabel) || t('confirm');
    yesBtn.addEventListener('click', () => close(true));
    const noBtn = document.createElement('button');
    noBtn.className = 'btn btn-secondary';
    noBtn.style.fontSize = '10px';
    noBtn.textContent = t('cancel');
    noBtn.addEventListener('click', () => close(false));
    btnRow.appendChild(yesBtn);
    if (!(opts && opts.single)) btnRow.appendChild(noBtn);
    box.appendChild(btnRow);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
    if (opts && opts.keys) {
        keyHandler = (e) => {
            const k = e.key.toLowerCase();
            // Swallow every key so nothing behind the dialog reacts
            e.stopImmediatePropagation();
            if (k === 'enter' || k === 'y') { e.preventDefault(); close(true); }
            else if (k === 'escape' || k === 'n' || k === 'e') { e.preventDefault(); close(false); }
        };
        document.addEventListener('keydown', keyHandler, true);
    }
}

// ============================================================
// LOCAL STATS (localStorage)
// ============================================================
const STATS_KEY = 'zordpath_stats';

function loadStats() {
    try {
        const raw = localStorage.getItem(STATS_KEY);
        if (raw) return JSON.parse(raw);
    } catch (e) {}
    return {
        launches: 0,
        gamesStarted: 0,
        totalPlayTime: 0,      // seconds
        enemiesDefeated: 0,
        zordsCaught: 0,
        fishCaught: 0,
        rubiesEarned: 0,
        quizAnswered: 0,
        quizCorrect: 0,
        templeCleared: false,
        bossDefeated: false,
        deaths: 0,
        bestFloor: 0,
        lastPlayed: null,
        lastCharacter: null
    };
}

function saveStats() {
    try {
        localStorage.setItem(STATS_KEY, JSON.stringify(stats));
    } catch (e) {}
}

const stats = loadStats();
stats.launches++;
stats.lastPlayed = new Date().toISOString();
// Moon cycle: advances 1 day per launch, wraps at 30
if (stats.moonDay === undefined) stats.moonDay = 0;
stats.moonDay = (stats.moonDay + 1) % 30;
saveStats();

// Track play time (save every 30 seconds)
setInterval(() => {
    if (state && state.screen === 'game') {
        stats.totalPlayTime += 30;
        state.playTime = (state.playTime || 0) + 30;
        saveStats();
    }
}, 30000);

// Stat tracking helpers
function trackEnemyDefeated() { stats.enemiesDefeated++; saveStats(); }
function trackZordCaught() { stats.zordsCaught++; saveStats(); }
function trackFishCaught() { stats.fishCaught++; saveStats(); }
function trackRubiesEarned(amount) { stats.rubiesEarned += amount; saveStats(); }
function getPlayerXpNeeded() { return 10 + state.playerLevel; }

function trackQuizAnswer(correct) {
    stats.quizAnswered++;
    if (correct) {
        stats.quizCorrect++;
        state.playerLevelXp++;
        while (state.playerLevelXp >= getPlayerXpNeeded()) {
            state.playerLevelXp -= getPlayerXpNeeded();
            state.playerLevel++;
            state.maxHp += 2;
            state.hp = Math.min(state.hp + 2, state.maxHp);
            state.attack += 1;
            showPlayerLevelUp();
        }
    }
    saveStats();
}

// Per-question tracking
function trackQuestionResult(lessonId, questionText, wasCorrect) {
    if (!state.questionStats) state.questionStats = {};
    // Key: lessonId + first 40 chars of question (enough to be unique)
    const key = lessonId + '::' + questionText.slice(0, 40);
    if (!state.questionStats[key]) {
        state.questionStats[key] = { lessonId, q: questionText.slice(0, 60), attempts: 0, correct: 0 };
    }
    state.questionStats[key].attempts++;
    if (wasCorrect) state.questionStats[key].correct++;
}

function showPlayerLevelUp() {
    // Brief on-screen notification (non-blocking)
    let el = document.getElementById('levelup-toast');
    if (!el) {
        el = document.createElement('div');
        el.id = 'levelup-toast';
        el.style.cssText = 'position:fixed;top:50%;left:50%;transform:translate(-50%,-50%);z-index:9998;font-family:"Press Start 2P",monospace;font-size:14px;color:#f5c842;background:rgba(0,0,0,0.85);border:3px solid #f5c842;padding:18px 28px;text-align:center;pointer-events:none;line-height:2.5;';
        document.body.appendChild(el);
    }
    el.innerHTML = `${t('levelUp')}<br><span style="font-size:10px;color:#4ecca3">Level ${state.playerLevel}</span><br><span style="font-size:8px;color:#8888aa">+2 HP  +1 ATK</span>`;
    el.style.display = 'block';
    playSound('victory');
    setTimeout(() => { el.style.display = 'none'; }, 2000);
}
function trackDeath() { stats.deaths++; saveStats(); }
function trackGameStart(charName) {
    stats.gamesStarted++;
    stats.lastCharacter = charName;
    saveStats();
}
function trackTempleFloor(floor) {
    if (floor > stats.bestFloor) stats.bestFloor = floor;
    saveStats();
}

// HTML escape for user-provided strings in innerHTML
function escapeHtml(s) { return String(s).replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;'); }

// ============================================================
// SAVE/LOAD SYSTEM (3 slots in localStorage)
// ============================================================
const SAVE_VERSION = 1;
const SAVE_PREFIX = 'zordpath_save_';
const MAX_SAVE_SLOTS = 4; // one per player

// Older saves used other hero ids; their first two letters tell which hero it was
const OLD_HERO_IDS = { ny: 'scholar', na: 'warrior', du: 'guardian', la: 'tamer' };
function heroForSave(d, slot) {
    if (!d.characterId) return undefined;
    const find = id => CHARACTER_CLASSES.find(c => c.id === id);
    return find(d.characterId) || find(OLD_HERO_IDS[d.characterId.slice(0, 2)]) || CHARACTER_CLASSES[slot];
}

function firstFreeSlot() {
    for (let i = 0; i < MAX_SAVE_SLOTS; i++) if (!loadSlotPreview(i)) return i;
    return -1;
}

function saveToSlot(i) {
    const data = {
        version: SAVE_VERSION,
        timestamp: new Date().toISOString(),
        playTime: state.playTime || 0,
        name: state.name,
        characterId: state.character ? state.character.id : null,
        hp: state.hp, maxHp: state.maxHp, attack: state.attack, defense: state.defense,
        rubies: state.rubies,
        inventory: { ...state.inventory },
        fish: { ...state.fish },
        location: state.location,
        playerCol: state.playerCol, playerRow: state.playerRow, facing: state.facing,
        defeatedEnemies: [...state.defeatedEnemies],
        defeatedZones: [...state.defeatedZones],
        zonesCleared: state.zonesCleared || 0,
        builtItems: [...state.builtItems],
        zordList: state.zordList.map(z => ({ ...z, power: { ...z.power } })),
        zordBench: [...state.zordBench],
        discoveredAreas: [...discoveredAreas],
        npcDialogueIndex: { ...state.npcDialogueIndex },
        quizMastery: JSON.parse(JSON.stringify(state.quizMastery)),
        defeatedArenaTrainers: state.defeatedArenaTrainers || [],
        playerLevel: state.playerLevel,
        playerLevelXp: state.playerLevelXp,
        challengeBest: state.challengeBest || 0,
        challengeTotalAnswered: state.challengeTotalAnswered || 0,
        challengeBadge: state.challengeBadge || null,
        collectedRunes: state.collectedRunes || [],
        searchedRunes: state.searchedRunes || {},
        questionStats: state.questionStats || {},
        language: currentLang
    };
    try {
        localStorage.setItem(SAVE_PREFIX + i, JSON.stringify(data));
    } catch (e) { console.warn('Save failed:', e); }
}

function loadFromSlot(i) {
    try {
        const raw = localStorage.getItem(SAVE_PREFIX + i);
        if (!raw) return false;
        const d = JSON.parse(raw);

        const cls = heroForSave(d, i);
        if (!cls) return false;

        state.character = cls;
        state.name = d.name;
        state.hp = d.hp; state.maxHp = d.maxHp;
        state.attack = d.attack; state.defense = d.defense;
        state.rubies = d.rubies;
        state.inventory = d.inventory || {};
        state.fish = d.fish || {};
        // Always spawn at town or island (whichever the player was at or nearest)
        const savedLoc = d.location;
        if (savedLoc === 'island') {
            state.location = 'island';
            state.playerCol = Math.floor(COLS / 2);
            state.playerRow = Math.floor(ROWS / 2);
        } else {
            state.location = 'town';
            state.playerCol = Math.floor(COLS / 2);
            state.playerRow = Math.floor(ROWS / 2);
        }
        state.facing = d.facing || 'down';
        state.defeatedEnemies = d.defeatedEnemies || [];
        // Older saves have no zonesCleared; their defeatedZones never shrank
        state.zonesCleared = d.zonesCleared !== undefined ? d.zonesCleared : (d.defeatedZones || []).length;
        // Respawn timers aren't saved: regular enemies are back on load, bosses stay dead
        state.defeatedZones = new Set((d.defeatedZones || []).filter(isBossZone));
        for (const k of Object.keys(zoneRespawnAt)) delete zoneRespawnAt[k];
        state.builtItems = d.builtItems || [];
        state.zordList = (d.zordList || []).map(z => ({ ...z, power: { ...z.power } }));
        state.zordBench = d.zordBench || [];
        state.npcDialogueIndex = d.npcDialogueIndex || {};
        state.quizMastery = d.quizMastery || {};
        state.playTime = d.playTime || 0;
        state.currentSaveSlot = i;
        state.defeatedArenaTrainers = d.defeatedArenaTrainers || [];
        state.playerLevel = d.playerLevel || 1;
        state.playerLevelXp = d.playerLevelXp || 0;
        state.challengeBest = d.challengeBest || 0;
        state.challengeTotalAnswered = d.challengeTotalAnswered || 0;
        state.challengeBadge = d.challengeBadge || null;
        state.collectedRunes = d.collectedRunes || [];
        state.searchedRunes = d.searchedRunes || {};
        state.questionStats = d.questionStats || {};
        if (d.language && LANGUAGES[d.language]) setLanguage(d.language);

        // Restore discoveredAreas set
        discoveredAreas.clear();
        (d.discoveredAreas || ['cave']).forEach(a => discoveredAreas.add(a));

        // Restore movement speed based on perk
        MOVE_DELAY = cls.perk === 'tamer' ? 80 : 120;

        showScreen('game');
        updateHUD();
        gameLoop();
        return true;
    } catch (e) { console.warn('Load failed:', e); return false; }
}

function loadSlotPreview(i) {
    try {
        const raw = localStorage.getItem(SAVE_PREFIX + i);
        if (!raw) return null;
        const d = JSON.parse(raw);
        const cls = heroForSave(d, i);
        return {
            name: d.name,
            characterId: d.characterId,
            character: cls,
            location: d.location,
            playTime: d.playTime || 0,
            rubies: d.rubies,
            zordCount: (d.zordList || []).length,
            timestamp: d.timestamp,
            hp: d.hp, maxHp: d.maxHp,
            playerLevel: d.playerLevel || 1
        };
    } catch (e) { return null; }
}

function deleteSlot(i) {
    localStorage.removeItem(SAVE_PREFIX + i);
}

function autoSave() {
    if (state.testingMode) return; // never save in testing mode
    if (state.currentSaveSlot !== undefined && state.currentSaveSlot !== null) {
        saveToSlot(state.currentSaveSlot);
        // Website only: cloud-backup.js is left out of the App Store build
        if (typeof cloudBackup === 'function') cloudBackup(state.currentSaveSlot);
    }
}

function formatPlayTime(seconds) {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    if (h > 0) return `${h}h ${m}m`;
    return `${m}m`;
}

// ============================================================
// QUIZ MASTERY TRACKING
// ============================================================
function initQuizMastery() {
    const allIds = LOGIC_LESSONS.map(l => l.id);
    allIds.forEach(id => {
        if (!state.quizMastery[id]) {
            state.quizMastery[id] = { answered: 0, correct: 0, history: [], level: 0 };
        }
    });
}

function updateMasteryAfterAnswer(lessonId, wasCorrect) {
    if (!state.quizMastery[lessonId]) {
        state.quizMastery[lessonId] = { answered: 0, correct: 0, history: [], level: 0 };
    }
    const m = state.quizMastery[lessonId];
    m.answered++;
    if (wasCorrect) m.correct++;
    m.history.push(wasCorrect ? 1 : 0);
    // Keep history capped at last 50
    if (m.history.length > 50) m.history.shift();

    // Recalculate level
    const pct = m.answered > 0 ? m.correct / m.answered : 0;
    if (pct >= 0.8 && m.answered >= 30 && m.level >= 2) m.level = 3;
    else if (pct >= 0.8 && m.answered >= 20 && m.level >= 1) m.level = Math.max(m.level, 2);
    else if (pct >= 0.8 && m.answered >= 10) m.level = Math.max(m.level, 1);
}

function getMasteryLevel(lessonId) {
    return (state.quizMastery[lessonId] || {}).level || 0;
}

// Check if all base lessons have reached a given level
function allBaseLessonsAtLevel(level) {
    const baseIds = ['propositional-basics', 'truth-tables', 'implication', 'equivalence', 'valid-reasoning'];
    return baseIds.every(id => getMasteryLevel(id) >= level);
}

function allTierLessonsAtLevel(tierIds, level) {
    return tierIds.every(id => getMasteryLevel(id) >= level);
}

// Returns which advanced lessons are unlocked based on mastery
function getUnlockedLessonIds() {
    const base = ['propositional-basics', 'truth-tables', 'implication', 'equivalence', 'valid-reasoning'];
    const unlocked = [...base];
    const tier2 = ['predicate-logic', 'logical-proofs', 'analyzing-arguments', 'language-ambiguity'];
    const tier3 = ['set-theory', 'boolean-algebra', 'categorical-syllogisms', 'causal-reasoning'];
    const tier4 = ['modal-logic', 'paradoxes'];

    if (allBaseLessonsAtLevel(1)) {
        unlocked.push(...tier2);
        if (allTierLessonsAtLevel(tier2, 1)) {
            unlocked.push(...tier3);
            if (allTierLessonsAtLevel(tier3, 1)) {
                unlocked.push(...tier4);
            }
        }
    }
    return unlocked;
}

const TILE = 48; // tile size in pixels (larger for detail)
const COLS = 24;
const ROWS = 14;

// --- TILE TYPES ---
const T = {
    GRASS:   0,
    WALL:    1,
    WATER:   2,
    PATH:    3,
    TREE:    4,
    ROCK:    5,
    DOOR:    6,   // area transition
    HOUSE:   7,
    STORE:   8,
    BUILD:   9,
    CAVE_FL: 10,  // cave floor
    CAVE_W:  11,  // cave wall
    CRYSTAL: 12,
    FLOWER:  13,
    FENCE:   14,
    SIGN:    15,
    BRIDGE:  16,
    TEMPLE_FL: 17,  // temple floor
    TEMPLE_W:  18,  // temple wall
    PILLAR:    19,
    STAIRS_UP: 20,
    STAIRS_DN: 21,
    LAVA:      22,
    ICE:       23,
    BOOKSHELF: 24,
    STATUE:    25,
    CARPET:    26,
    VOID:      27,
    PORTAL:    28,
    SAND:      29,
    PALM:      30,
    SEASHELL:  31,
    DOCK:      32,
    MTN_GROUND:33,
    MTN_WALL:  34,
    SNOW:      35,
    PINE:      36
};

// Tile colors
const TILE_COLORS = {
    [T.GRASS]:   '#3a7d44',
    [T.WALL]:    '#555555',
    [T.WATER]:   '#2980b9',
    [T.PATH]:    '#c4a663',
    [T.TREE]:    '#2d5a27',
    [T.ROCK]:    '#7f8c8d',
    [T.DOOR]:    '#e67e22',
    [T.HOUSE]:   '#8e6e53',
    [T.STORE]:   '#a65c32',
    [T.BUILD]:   '#6a994e',
    [T.CAVE_FL]: '#3d3d5c',
    [T.CAVE_W]:  '#2a2a3e',
    [T.CRYSTAL]: '#9b59b6',
    [T.FLOWER]:  '#e84393',
    [T.FENCE]:   '#795548',
    [T.SIGN]:    '#d4a853',
    [T.BRIDGE]:  '#a67c52',
    [T.TEMPLE_FL]:'#4a3f6b',
    [T.TEMPLE_W]: '#2d2844',
    [T.PILLAR]:   '#6e6199',
    [T.STAIRS_UP]:'#d4a853',
    [T.STAIRS_DN]:'#a08040',
    [T.LAVA]:     '#cc3300',
    [T.ICE]:      '#a8d8ea',
    [T.BOOKSHELF]:'#5c3d1e',
    [T.STATUE]:   '#808080',
    [T.CARPET]:   '#3a2040',
    [T.VOID]:     '#0a0a1a',
    [T.PORTAL]:   '#9b59b6',
    [T.SAND]:     '#e8d5a3',
    [T.PALM]:     '#2d5a27',
    [T.SEASHELL]: '#e8d5a3',
    [T.DOCK]:     '#8b6e4e',
    [T.MTN_GROUND]:'#7a7a6a',
    [T.MTN_WALL]: '#5a5a50',
    [T.SNOW]:     '#e8eef0',
    [T.PINE]:     '#1a4a20'
};

// Tile detail (drawn on top of base color)
const TILE_DETAILS = {
    [T.TREE]:    { symbol: '\u{1F332}', size: 20 },
    [T.ROCK]:    { symbol: '\u{1FAA8}', size: 16 },
    [T.CRYSTAL]: { symbol: '\u{1F48E}', size: 16 },
    [T.FLOWER]:  { symbol: '\u{1F33C}', size: 14 },
    [T.SIGN]:    { symbol: '\u{1FAA7}', size: 14 },
    [T.HOUSE]:   { symbol: '\u{1F3E0}', size: 18 },
    [T.STORE]:   { symbol: '\u{1F3EA}', size: 18 },
    [T.BUILD]:   { symbol: '\u{1F528}', size: 16 },
    [T.DOOR]:    { symbol: '\u{1F6AA}', size: 16 },
    [T.WATER]:   { symbol: '~', size: 14, color: '#5dade2' },
    [T.FENCE]:   { symbol: '\u{1AA}', size: 10 },
    [T.PILLAR]:    { symbol: '\u{1F3DB}\uFE0F', size: 16 },
    [T.STAIRS_UP]: { symbol: '\u{2B06}\uFE0F', size: 14 },
    [T.STAIRS_DN]: { symbol: '\u{2B07}\uFE0F', size: 14 },
    [T.LAVA]:      { symbol: '~', size: 14, color: '#ff6600' },
    [T.ICE]:       { symbol: '\u{2744}\uFE0F', size: 12 },
    [T.BOOKSHELF]: { symbol: '\u{1F4DA}', size: 14 },
    [T.STATUE]:    { symbol: '\u{1F5FF}', size: 16 },
    [T.CARPET]:    { symbol: '', size: 0 },
    [T.VOID]:      { symbol: '', size: 0 },
    [T.PORTAL]:    { symbol: '\u{1F300}', size: 18 },
    [T.PALM]:      { symbol: '\u{1F334}', size: 20 },
    [T.SEASHELL]:  { symbol: '\u{1F41A}', size: 14 },
    [T.DOCK]:      { symbol: '', size: 0 },
    [T.PINE]:      { symbol: '\u{1F332}', size: 20 },
    [T.SNOW]:      { symbol: '', size: 0 }
};

// Solid tiles (can't walk through)
const SOLID = new Set([T.WALL, T.WATER, T.TREE, T.ROCK, T.HOUSE, T.STORE, T.BUILD, T.CAVE_W, T.CRYSTAL, T.FENCE, T.TEMPLE_W, T.PILLAR, T.LAVA, T.BOOKSHELF, T.STATUE, T.VOID, T.PALM, T.PINE, T.MTN_WALL]);

// --- MAPS ---
function createMap(rows, cols, fill) {
    return Array.from({ length: rows }, () => Array(cols).fill(fill));
}

// Cave map
function buildCaveMap() {
    const m = createMap(ROWS, COLS, T.CAVE_W);
    // Carve out main cavern (irregular shape)
    for (let r = 3; r < ROWS - 3; r++) {
        for (let c = 3; c < COLS - 3; c++) {
            m[r][c] = T.CAVE_FL;
        }
    }
    // Carve side alcoves for more interesting shape
    // Left alcove
    for (let r = 4; r < 8; r++) { m[r][2] = T.CAVE_FL; }
    // Top alcove
    for (let c = 8; c < 14; c++) { m[2][c] = T.CAVE_FL; m[2][c] = T.CAVE_FL; }
    // Bottom alcove
    for (let c = 14; c < 19; c++) { m[ROWS - 3][c] = T.CAVE_FL; }

    // Underground pool (left area)
    m[5][5] = T.WATER; m[5][6] = T.WATER; m[5][7] = T.WATER;
    m[6][5] = T.WATER; m[6][6] = T.WATER;
    m[6][7] = T.BRIDGE; // stepping stone across pool

    // Lava crack (bottom right)
    m[ROWS - 5][17] = T.LAVA; m[ROWS - 5][18] = T.LAVA;
    m[ROWS - 4][18] = T.LAVA;

    // Crystal cluster (center-left)
    m[4][9] = T.CRYSTAL; m[4][10] = T.CRYSTAL;
    m[5][10] = T.CRYSTAL;

    // Crystal cluster (right)
    m[8][19] = T.CRYSTAL; m[7][20] = T.CRYSTAL;

    // Scattered crystals
    m[3][15] = T.CRYSTAL; m[9][7] = T.CRYSTAL;

    // Rock formations (structured, not random)
    // Pillar formation (center)
    m[6][12] = T.ROCK; m[6][13] = T.ROCK;
    m[5][13] = T.ROCK;
    // Wall outcrop (upper right)
    m[3][18] = T.ROCK; m[3][19] = T.ROCK; m[4][19] = T.ROCK;
    // Scattered rocks
    m[8][5] = T.ROCK; m[9][15] = T.ROCK; m[4][4] = T.ROCK;
    m[7][16] = T.ROCK;

    // Stalagmite path (row of rocks creating a passage)
    m[7][8] = T.ROCK; m[7][10] = T.ROCK;

    // Ice patches (frozen cave sections)
    m[3][6] = T.ICE; m[3][7] = T.ICE;
    m[4][7] = T.ICE;

    // Statue (ancient cave shrine)
    m[ROWS - 4][8] = T.STATUE;

    // More crystals (glowing cave deposits)
    m[5][16] = T.CRYSTAL; m[8][10] = T.CRYSTAL;
    m[9][18] = T.CRYSTAL; m[4][14] = T.CRYSTAL;

    // Exit door to town (right side) - clear a corridor to it
    const midRow = Math.floor(ROWS / 2);
    for (let c = COLS - 5; c <= COLS - 2; c++) {
        m[midRow][c] = T.CAVE_FL;
        m[midRow - 1][c] = T.CAVE_FL;
        m[midRow + 1][c] = T.CAVE_FL;
    }
    m[midRow][COLS - 3] = T.DOOR;
    // Sign near exit
    m[midRow - 2][COLS - 4] = T.SIGN;
    // Also add a door on the left for easy entry back
    m[midRow][2] = T.CAVE_FL;
    return m;
}

// Town map
function buildTownMap() {
    const m = createMap(ROWS, COLS, T.GRASS);
    // Paths
    for (let c = 0; c < COLS; c++) { m[Math.floor(ROWS / 2)][c] = T.PATH; }
    for (let r = 0; r < ROWS; r++) { m[r][Math.floor(COLS / 2)] = T.PATH; m[r][6] = T.PATH; m[r][COLS - 6] = T.PATH; }
    // Fences along edges
    for (let c = 0; c < COLS; c++) { m[0][c] = T.FENCE; m[ROWS - 1][c] = T.FENCE; }
    for (let r = 0; r < ROWS; r++) { m[r][0] = T.FENCE; m[r][COLS - 1] = T.FENCE; }
    // Store building
    m[3][10] = T.STORE; m[3][11] = T.STORE; m[3][12] = T.STORE;
    m[4][10] = T.STORE; m[4][12] = T.STORE;
    m[4][11] = T.PATH; // door
    // Build site
    m[3][18] = T.BUILD; m[3][19] = T.BUILD; m[3][20] = T.BUILD;
    m[4][18] = T.BUILD; m[4][20] = T.BUILD;
    m[4][19] = T.PATH; // door
    // Houses
    m[9][3] = T.HOUSE; m[9][4] = T.HOUSE;
    m[9][19] = T.HOUSE; m[9][20] = T.HOUSE;
    // Trees
    for (let i = 0; i < 8; i++) {
        const r = 1 + Math.floor(Math.random() * (ROWS - 2));
        const c = 1 + Math.floor(Math.random() * (COLS - 2));
        if (m[r][c] === T.GRASS) m[r][c] = T.TREE;
    }
    // Flowers
    for (let i = 0; i < 6; i++) {
        const r = 1 + Math.floor(Math.random() * (ROWS - 2));
        const c = 1 + Math.floor(Math.random() * (COLS - 2));
        if (m[r][c] === T.GRASS) m[r][c] = T.FLOWER;
    }
    // Pond
    for (let r = ROWS - 5; r < ROWS - 3; r++) for (let c = 10; c < 14; c++) m[r][c] = T.WATER;
    m[ROWS - 5][11] = T.BRIDGE;
    // Clear paths to doors (ensure nothing blocks them)
    const midR = Math.floor(ROWS / 2);
    // Door to cave (left side)
    for (let c = 0; c <= 2; c++) { m[midR][c] = T.PATH; m[midR - 1][c] = T.PATH; m[midR + 1][c] = T.PATH; }
    m[midR][1] = T.DOOR;
    // Door to forest (right side) - clear path to it
    for (let c = COLS - 3; c <= COLS - 1; c++) { m[midR][c] = T.PATH; m[midR - 1][c] = T.PATH; m[midR + 1][c] = T.PATH; }
    m[midR][COLS - 2] = T.DOOR;
    // Signs
    m[midR + 1][2] = T.SIGN;
    m[midR + 1][COLS - 3] = T.SIGN;
    // Door to beach (north, center)
    const townMidC = Math.floor(COLS / 2);
    for (let c = townMidC - 1; c <= townMidC + 1; c++) { m[0][c] = T.PATH; m[1][c] = T.PATH; }
    m[0][townMidC] = T.DOOR;
    m[1][townMidC + 2] = T.SIGN;
    // Door to mountains (south, center)
    for (let c = townMidC - 1; c <= townMidC + 1; c++) { m[ROWS - 1][c] = T.PATH; m[ROWS - 2][c] = T.PATH; }
    m[ROWS - 1][townMidC] = T.DOOR;
    m[ROWS - 2][townMidC + 2] = T.SIGN;
    // Zord Arena entrance (bottom-right area)
    m[10][17] = T.PILLAR; m[10][21] = T.PILLAR;
    m[11][18] = T.PATH; m[11][19] = T.PATH; m[11][20] = T.PATH;
    m[11][19] = T.DOOR;
    m[10][19] = T.SIGN;
    return m;
}

// Forest map
function buildForestMap() {
    const m = createMap(ROWS, COLS, T.GRASS);
    // Dense trees
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        if (Math.random() < 0.3) m[r][c] = T.TREE;
    }
    // Carve paths
    for (let c = 0; c < COLS; c++) m[Math.floor(ROWS / 2)][c] = T.PATH;
    for (let r = 0; r < ROWS; r++) m[r][Math.floor(COLS / 2)] = T.PATH;
    // Clear some areas
    for (let r = 7; r < 13; r++) for (let c = 10; c < 20; c++) {
        if (m[r][c] === T.TREE && Math.random() < 0.6) m[r][c] = T.GRASS;
    }
    // Flowers
    for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
        if (m[r][c] === T.GRASS && Math.random() < 0.08) m[r][c] = T.FLOWER;
    }
    // Edge trees (border)
    for (let c = 0; c < COLS; c++) { m[0][c] = T.TREE; m[ROWS - 1][c] = T.TREE; }
    for (let r = 0; r < ROWS; r++) { m[r][0] = T.TREE; m[r][COLS - 1] = T.TREE; }
    // Door back to town (left side)
    const fMid = Math.floor(ROWS / 2);
    m[fMid][1] = T.DOOR;
    m[fMid][0] = T.PATH;
    // Sign
    m[fMid + 1][2] = T.SIGN;
    // Temple entrance (right side) - large temple facade
    for (let c = COLS - 4; c <= COLS - 1; c++) { m[fMid][c] = T.PATH; m[fMid - 1][c] = T.PATH; m[fMid + 1][c] = T.PATH; }
    m[fMid][COLS - 2] = T.DOOR;
    m[fMid - 2][COLS - 3] = T.PILLAR;
    m[fMid + 2][COLS - 3] = T.PILLAR;
    m[fMid - 2][COLS - 2] = T.SIGN;
    return m;
}

// --- TEMPLE FLOOR DEFINITIONS ---
const TEMPLE_FLOORS = [
    { id: 'temple_1', name: 'Floor 1: Hall of Truth',      wallColor: '#2d2844', floorColor: '#4a3f6b', accent: T.PILLAR },
    { id: 'temple_2', name: 'Floor 2: Chamber of Negation', wallColor: '#1a1a2e', floorColor: '#2c2c4a', accent: T.STATUE },
    { id: 'temple_3', name: 'Floor 3: The Grand Library',   wallColor: '#3d2b1a', floorColor: '#5c4033', accent: T.BOOKSHELF },
    { id: 'temple_4', name: 'Floor 4: Frozen Sanctum',      wallColor: '#1a3040', floorColor: '#2a4a5a', accent: T.ICE },
    { id: 'temple_5', name: 'Floor 5: Lava Labyrinth',      wallColor: '#2a1010', floorColor: '#3d2020', accent: T.LAVA },
    { id: 'temple_6', name: 'Floor 6: The Void Between',    wallColor: '#050510', floorColor: '#101028', accent: T.VOID },
    { id: 'temple_7', name: 'Floor 7: Sanctum of the Arch-Logician', wallColor: '#1a0a2e', floorColor: '#2d1a4a', accent: T.PORTAL }
];

function buildTempleFloor(floorNum) {
    const m = createMap(ROWS, COLS, T.TEMPLE_W);
    const floor = TEMPLE_FLOORS[floorNum];

    // Carve main room
    for (let r = 2; r < ROWS - 2; r++) {
        for (let c = 2; c < COLS - 2; c++) {
            m[r][c] = T.TEMPLE_FL;
        }
    }

    // Central carpet path
    const midR = Math.floor(ROWS / 2);
    const midC = Math.floor(COLS / 2);
    for (let c = 3; c < COLS - 3; c++) m[midR][c] = T.CARPET;
    for (let r = 3; r < ROWS - 3; r++) m[r][midC] = T.CARPET;

    // Pillars along edges
    for (let c = 4; c < COLS - 4; c += 4) {
        if (m[3][c] === T.TEMPLE_FL) m[3][c] = T.PILLAR;
        if (m[ROWS - 4][c] === T.TEMPLE_FL) m[ROWS - 4][c] = T.PILLAR;
    }

    // Floor-specific decorations
    if (floorNum === 2) { // Library - bookshelves
        for (let r = 4; r < ROWS - 4; r += 3) {
            for (let c = 4; c < 10; c++) m[r][c] = T.BOOKSHELF;
            for (let c = COLS - 10; c < COLS - 4; c++) m[r][c] = T.BOOKSHELF;
        }
    } else if (floorNum === 3) { // Ice - frozen patches
        for (let i = 0; i < 20; i++) {
            const r = 3 + Math.floor(Math.random() * (ROWS - 6));
            const c = 3 + Math.floor(Math.random() * (COLS - 6));
            if (m[r][c] === T.TEMPLE_FL) m[r][c] = T.ICE;
        }
    } else if (floorNum === 4) { // Lava - lava pools
        for (let i = 0; i < 5; i++) {
            const lr = 4 + Math.floor(Math.random() * (ROWS - 8));
            const lc = 4 + Math.floor(Math.random() * (COLS - 8));
            for (let dr = 0; dr < 2; dr++) for (let dc = 0; dc < 3; dc++) {
                if (m[lr + dr][lc + dc] === T.TEMPLE_FL) m[lr + dr][lc + dc] = T.LAVA;
            }
        }
        // Ensure paths around lava
        for (let c = 3; c < COLS - 3; c++) m[midR][c] = T.CARPET;
    } else if (floorNum === 5) { // Void - gaps in floor
        for (let i = 0; i < 12; i++) {
            const r = 4 + Math.floor(Math.random() * (ROWS - 8));
            const c = 4 + Math.floor(Math.random() * (COLS - 8));
            if (m[r][c] === T.TEMPLE_FL) m[r][c] = T.VOID;
        }
    } else if (floorNum === 6) { // Boss room - grand
        // Statues lining the carpet
        for (let c = 6; c < COLS - 6; c += 4) {
            m[midR - 2][c] = T.STATUE;
            m[midR + 2][c] = T.STATUE;
        }
        // Portal at the back
        m[3][midC] = T.PORTAL;
        m[3][midC - 1] = T.PORTAL;
        m[3][midC + 1] = T.PORTAL;
    }

    // Random accent decorations
    if (floor.accent !== T.LAVA && floor.accent !== T.VOID && floor.accent !== T.PORTAL) {
        for (let i = 0; i < 6; i++) {
            const r = 3 + Math.floor(Math.random() * (ROWS - 6));
            const c = 3 + Math.floor(Math.random() * (COLS - 6));
            if (m[r][c] === T.TEMPLE_FL) m[r][c] = floor.accent;
        }
    }

    // Stairs down (entrance) at bottom center
    m[ROWS - 3][midC] = T.STAIRS_DN;
    // Clear around stairs
    m[ROWS - 3][midC - 1] = T.TEMPLE_FL;
    m[ROWS - 3][midC + 1] = T.TEMPLE_FL;

    // Stairs up (to next floor) at top center (not on final floor)
    if (floorNum < 6) {
        m[2][midC] = T.STAIRS_UP;
        m[2][midC - 1] = T.TEMPLE_FL;
        m[2][midC + 1] = T.TEMPLE_FL;
    }

    return m;
}

// Beach map (ocean to the north, sand area)
function buildBeachMap() {
    const m = createMap(ROWS, COLS, T.SAND);
    // Ocean along the top (rows 0-3)
    for (let r = 0; r < 4; r++) for (let c = 0; c < COLS; c++) m[r][c] = T.WATER;
    // Wavy shoreline at row 4 - mix of sand and water
    for (let c = 0; c < COLS; c++) {
        if (Math.sin(c * 0.8) > 0.3) m[4][c] = T.WATER;
    }
    // Dock extending into water
    for (let r = 1; r < 6; r++) m[r][18] = T.DOCK;
    m[1][17] = T.DOCK; m[1][19] = T.DOCK;
    // Palm trees scattered
    const palmSpots = [[5,2],[5,8],[6,14],[5,21],[7,5],[8,19],[6,22],[9,1]];
    for (const [pr, pc] of palmSpots) {
        if (pr < ROWS && pc < COLS) m[pr][pc] = T.PALM;
    }
    // Sandy path from south entrance
    const midC = Math.floor(COLS / 2);
    for (let r = ROWS - 1; r >= 5; r--) m[r][midC] = T.PATH;
    // Path branching east-west along beach
    for (let c = 3; c < COLS - 3; c++) m[6][c] = T.PATH;
    // Seashells
    const shellSpots = [[7,3],[8,10],[7,16],[9,7],[8,22],[5,11]];
    for (const [sr, sc] of shellSpots) {
        if (m[sr][sc] === T.SAND) m[sr][sc] = T.SEASHELL;
    }
    // Rocks along shoreline
    m[5][6] = T.ROCK; m[5][15] = T.ROCK; m[4][10] = T.ROCK;
    // Flowers in sandy area
    for (let i = 0; i < 4; i++) {
        const r = 7 + Math.floor(Math.random() * 5);
        const c = 1 + Math.floor(Math.random() * (COLS - 2));
        if (m[r][c] === T.SAND) m[r][c] = T.FLOWER;
    }
    // Bottom edge - fence/border (except path)
    for (let c = 0; c < COLS; c++) {
        if (c !== midC && c !== midC - 1 && c !== midC + 1) m[ROWS - 1][c] = T.FENCE;
    }
    // Door back to town (south, center)
    m[ROWS - 2][midC] = T.DOOR;
    // Sign
    m[ROWS - 3][midC + 1] = T.SIGN;
    // Fishing spot sign near dock
    m[6][17] = T.SIGN;
    // Ferry dock on the left side (to island)
    for (let r = 3; r < 7; r++) m[r][2] = T.DOCK;
    m[3][1] = T.DOCK; m[3][3] = T.DOCK;
    m[6][2] = T.PATH;
    m[7][2] = T.SIGN; // ferry sign
    return m;
}

// Island map
function buildIslandMap() {
    const m = createMap(ROWS, COLS, T.SAND);
    // Ocean border (top and sides)
    for (let c = 0; c < COLS; c++) { m[0][c] = T.WATER; m[1][c] = T.WATER; }
    for (let r = 0; r < ROWS; r++) { m[r][0] = T.WATER; m[r][COLS - 1] = T.WATER; }
    for (let r = 0; r < ROWS; r++) { m[r][1] = T.WATER; m[r][COLS - 2] = T.WATER; }
    // Bottom ocean
    for (let c = 0; c < COLS; c++) { m[ROWS - 1][c] = T.WATER; m[ROWS - 2][c] = T.WATER; }
    // Wavy shoreline
    for (let c = 2; c < COLS - 2; c++) {
        if (Math.sin(c * 0.6) > 0.2) m[2][c] = T.WATER;
        if (Math.sin(c * 0.8 + 1) > 0.3) m[ROWS - 3][c] = T.WATER;
    }
    // Clear walkable island interior
    for (let r = 3; r < ROWS - 3; r++) for (let c = 3; c < COLS - 3; c++) m[r][c] = T.SAND;
    // Grass patches in center
    for (let r = 5; r < ROWS - 5; r++) for (let c = 6; c < COLS - 6; c++) {
        if (Math.random() < 0.4) m[r][c] = T.GRASS;
    }
    // Central path
    const midC = Math.floor(COLS / 2);
    const midR = Math.floor(ROWS / 2);
    for (let r = 3; r < ROWS - 3; r++) m[r][midC] = T.PATH;
    for (let c = 4; c < COLS - 4; c++) m[midR][c] = T.PATH;
    // Island village hut (top area)
    m[4][midC - 2] = T.HOUSE; m[4][midC - 1] = T.HOUSE; m[4][midC] = T.HOUSE;
    m[5][midC - 2] = T.HOUSE; m[5][midC] = T.HOUSE;
    m[5][midC - 1] = T.PATH; // door
    // Second hut (right)
    m[4][midC + 4] = T.HOUSE; m[4][midC + 5] = T.HOUSE;
    m[5][midC + 4] = T.HOUSE; m[5][midC + 5] = T.PATH;
    // Palm trees
    const palms = [[3,5],[3,18],[6,4],[6,19],[8,3],[8,20],[10,5],[10,18],[4,8],[4,15]];
    for (const [pr, pc] of palms) {
        if (pr < ROWS - 3 && pc < COLS - 2 && m[pr][pc] === T.SAND) m[pr][pc] = T.PALM;
    }
    // Flowers
    for (let i = 0; i < 8; i++) {
        const r = 4 + Math.floor(Math.random() * (ROWS - 8));
        const c = 4 + Math.floor(Math.random() * (COLS - 8));
        if (m[r][c] === T.SAND || m[r][c] === T.GRASS) m[r][c] = T.FLOWER;
    }
    // Seashells along shore
    for (let i = 0; i < 6; i++) {
        const c = 3 + Math.floor(Math.random() * (COLS - 6));
        if (m[3][c] === T.SAND) m[3][c] = T.SEASHELL;
        if (m[ROWS - 4][c] === T.SAND) m[ROWS - 4][c] = T.SEASHELL;
    }
    // Rocks
    m[midR + 2][6] = T.ROCK; m[midR - 1][17] = T.ROCK;
    // Fishing pond (small)
    m[8][midC + 3] = T.WATER; m[8][midC + 4] = T.WATER;
    m[9][midC + 3] = T.WATER; m[9][midC + 4] = T.WATER;
    m[8][midC + 2] = T.BRIDGE;
    // Ferry dock (top-left, arrival point)
    m[2][4] = T.DOCK; m[3][4] = T.DOCK; m[2][5] = T.DOCK;
    m[4][4] = T.PATH;
    m[4][3] = T.SIGN; // ferry back sign
    // Island Grocery Store
    m[midR - 2][midC + 6] = T.STORE; m[midR - 2][midC + 7] = T.STORE; m[midR - 2][midC + 8] = T.STORE;
    m[midR - 1][midC + 6] = T.STORE; m[midR - 1][midC + 8] = T.STORE;
    m[midR - 1][midC + 7] = T.PATH; // store entrance
    m[midR - 2][midC + 9] = T.SIGN;
    return m;
}

// Mountain map
function buildMountainMap() {
    const m = createMap(ROWS, COLS, T.MTN_GROUND);
    // Mountain walls along top and sides (craggy edges)
    for (let c = 0; c < COLS; c++) {
        m[0][c] = T.MTN_WALL;
        if (Math.sin(c * 0.7) > 0.2) m[1][c] = T.MTN_WALL;
    }
    for (let r = 0; r < ROWS; r++) {
        m[r][0] = T.MTN_WALL; m[r][COLS - 1] = T.MTN_WALL;
        if (Math.sin(r * 1.2) > 0.3) { m[r][1] = T.MTN_WALL; m[r][COLS - 2] = T.MTN_WALL; }
    }
    // Snow patches at the top
    for (let c = 2; c < COLS - 2; c++) {
        if (Math.random() < 0.5) m[2][c] = T.SNOW;
        if (Math.random() < 0.3) m[3][c] = T.SNOW;
    }
    // Rocky path winding through
    const midC = Math.floor(COLS / 2);
    for (let r = 2; r < ROWS; r++) m[r][midC] = T.PATH;
    // Horizontal path
    for (let c = 3; c < COLS - 3; c++) m[8][c] = T.PATH;
    // Pine trees
    const pineSpots = [[4,3],[4,9],[5,17],[6,4],[4,20],[7,10],[3,15],[6,20],[9,3],[9,20],[5,6]];
    for (const [pr, pc] of pineSpots) {
        if (pr < ROWS && pc < COLS && m[pr][pc] === T.MTN_GROUND) m[pr][pc] = T.PINE;
    }
    // Rocks scattered
    const rockSpots = [[5,8],[6,14],[7,3],[8,18],[10,6],[10,16],[5,22]];
    for (const [rr, rc] of rockSpots) {
        if (rr < ROWS && rc < COLS && m[rr][rc] === T.MTN_GROUND) m[rr][rc] = T.ROCK;
    }
    // Small mountain lake
    m[6][11] = T.WATER; m[6][12] = T.WATER; m[6][13] = T.WATER;
    m[7][12] = T.WATER;
    // Bottom edge
    for (let c = 0; c < COLS; c++) {
        if (c !== midC && c !== midC - 1 && c !== midC + 1) m[ROWS - 1][c] = T.MTN_WALL;
    }
    // Door to town (north, center)
    m[0][midC] = T.DOOR;
    for (let c = midC - 1; c <= midC + 1; c++) { m[0][c] = T.PATH; m[1][c] = T.PATH; }
    m[0][midC] = T.DOOR;
    // Sign
    m[2][midC + 1] = T.SIGN;
    // Sign deeper in
    m[8][midC + 2] = T.SIGN;
    // Door to peak climb (south, center) — through the bottom wall
    for (let c = midC - 1; c <= midC + 1; c++) { m[ROWS - 1][c] = T.PATH; m[ROWS - 2][c] = T.PATH; }
    m[ROWS - 1][midC] = T.DOOR;
    m[ROWS - 2][midC + 2] = T.SIGN;
    return m;
}

// --- PEAK CLIMB DEFINITIONS (5 floors up the mountain) ---
const PEAK_FLOORS = [
    { id: 'peak_1', name: 'Peak 1: Rocky Foothills',   groundColor: '#6a6a5a', wallColor: '#4a4a42' },
    { id: 'peak_2', name: 'Peak 2: Pine Ridge',        groundColor: '#5a6050', wallColor: '#3a4038' },
    { id: 'peak_3', name: 'Peak 3: Frozen Pass',       groundColor: '#8090a0', wallColor: '#505860' },
    { id: 'peak_4', name: 'Peak 4: Windswept Crag',    groundColor: '#909088', wallColor: '#606058' },
    { id: 'peak_5', name: 'Peak 5: The Summit',        groundColor: '#c0c8d0', wallColor: '#808890' }
];

function buildPeakFloor(floorNum) {
    const m = createMap(ROWS, COLS, T.MTN_GROUND);
    const midC = Math.floor(COLS / 2);
    const midR = Math.floor(ROWS / 2);

    // Walls around edges
    for (let c = 0; c < COLS; c++) { m[0][c] = T.MTN_WALL; m[ROWS-1][c] = T.MTN_WALL; }
    for (let r = 0; r < ROWS; r++) { m[r][0] = T.MTN_WALL; m[r][COLS-1] = T.MTN_WALL; }

    // Carve walkable interior
    for (let r = 2; r < ROWS - 2; r++) {
        for (let c = 2; c < COLS - 2; c++) {
            m[r][c] = T.MTN_GROUND;
        }
    }

    // Winding path up center
    for (let r = 2; r < ROWS - 1; r++) m[r][midC] = T.PATH;

    // Floor-specific layouts
    if (floorNum === 0) {
        // Rocky Foothills - scattered rocks, some pines
        for (let c = 4; c < COLS - 4; c++) m[midR][c] = T.PATH;
        const rocks = [[3,4],[4,8],[5,16],[6,20],[8,5],[9,18],[10,10],[3,14]];
        rocks.forEach(([r,c]) => { if (m[r][c] === T.MTN_GROUND) m[r][c] = T.ROCK; });
        const pines = [[4,3],[5,19],[3,10],[9,4],[10,20]];
        pines.forEach(([r,c]) => { if (m[r][c] === T.MTN_GROUND) m[r][c] = T.PINE; });
    } else if (floorNum === 1) {
        // Pine Ridge - dense pines with narrow paths
        for (let c = 3; c < COLS - 3; c++) m[5][c] = T.PATH;
        for (let c = 3; c < COLS - 3; c++) m[9][c] = T.PATH;
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
            if (m[r][c] === T.MTN_GROUND && Math.random() < 0.25) m[r][c] = T.PINE;
        }
        // Clear paths
        for (let r = 2; r < ROWS - 1; r++) m[r][midC] = T.PATH;
        for (let c = 3; c < COLS - 3; c++) { m[5][c] = T.PATH; m[9][c] = T.PATH; }
    } else if (floorNum === 2) {
        // Frozen Pass - ice and snow
        for (let c = 3; c < COLS - 3; c++) m[midR][c] = T.PATH;
        for (let r = 0; r < ROWS; r++) for (let c = 0; c < COLS; c++) {
            if (m[r][c] === T.MTN_GROUND && Math.random() < 0.35) m[r][c] = T.SNOW;
            if (m[r][c] === T.MTN_GROUND && Math.random() < 0.08) m[r][c] = T.ICE;
        }
        // Frozen lake
        for (let r = 4; r < 7; r++) for (let c = 15; c < 19; c++) m[r][c] = T.ICE;
    } else if (floorNum === 3) {
        // Windswept Crag - narrow ledges, lots of walls
        for (let c = 3; c < COLS - 3; c++) m[4][c] = T.PATH;
        for (let c = 3; c < COLS - 3; c++) m[10][c] = T.PATH;
        // Extra wall outcrops
        for (let i = 0; i < 8; i++) {
            const r = 3 + Math.floor(Math.random() * (ROWS - 6));
            const c = 3 + Math.floor(Math.random() * (COLS - 6));
            if (m[r][c] === T.MTN_GROUND) m[r][c] = T.MTN_WALL;
            if (r+1 < ROWS && m[r+1][c] === T.MTN_GROUND) m[r+1][c] = T.MTN_WALL;
        }
        // Snow patches
        for (let r = 2; r < ROWS-2; r++) for (let c = 2; c < COLS-2; c++) {
            if (m[r][c] === T.MTN_GROUND && Math.random() < 0.2) m[r][c] = T.SNOW;
        }
        // Ensure paths stay clear
        for (let r = 2; r < ROWS - 1; r++) m[r][midC] = T.PATH;
        for (let c = 3; c < COLS - 3; c++) { m[4][c] = T.PATH; m[10][c] = T.PATH; }
    } else if (floorNum === 4) {
        // The Summit - boss arena, wide open snowy area
        for (let r = 2; r < ROWS - 2; r++) for (let c = 2; c < COLS - 2; c++) {
            m[r][c] = T.SNOW;
        }
        // Central path
        for (let r = 2; r < ROWS - 1; r++) m[r][midC] = T.PATH;
        for (let c = 4; c < COLS - 4; c++) m[midR][c] = T.PATH;
        // Rock pillars framing the arena
        for (let c = 5; c < COLS - 5; c += 4) {
            m[3][c] = T.ROCK; m[ROWS-4][c] = T.ROCK;
        }
        // Lava vents breaking through the snow
        m[5][6] = T.LAVA; m[5][7] = T.LAVA;
        m[8][17] = T.LAVA; m[8][18] = T.LAVA;
    }

    // Stairs down (entrance) at bottom center
    m[ROWS - 2][midC] = T.STAIRS_DN;
    m[ROWS - 2][midC - 1] = T.MTN_GROUND; m[ROWS - 2][midC + 1] = T.MTN_GROUND;

    // Stairs up (to next floor) at top center (not on final floor)
    if (floorNum < 4) {
        m[2][midC] = T.STAIRS_UP;
        m[2][midC - 1] = T.MTN_GROUND; m[2][midC + 1] = T.MTN_GROUND;
    }

    // Sign on each floor
    m[ROWS - 3][midC + 1] = T.SIGN;

    return m;
}

// Zord Arena map
function buildZordArenaMap() {
    const m = createMap(ROWS, COLS, T.CARPET);
    // Walls around edges
    for (let c = 0; c < COLS; c++) { m[0][c] = T.TEMPLE_W; m[ROWS - 1][c] = T.TEMPLE_W; }
    for (let r = 0; r < ROWS; r++) { m[r][0] = T.TEMPLE_W; m[r][COLS - 1] = T.TEMPLE_W; }
    // Central path
    const midR = Math.floor(ROWS / 2);
    for (let c = 2; c < COLS - 2; c++) m[midR][c] = T.PATH;
    for (let r = 2; r < ROWS - 2; r++) m[r][Math.floor(COLS / 2)] = T.PATH;
    // Arena building (left side) - large structure
    for (let r = 3; r <= 5; r++) for (let c = 3; c <= 7; c++) m[r][c] = T.TEMPLE_W;
    m[5][5] = T.PATH; // arena entrance
    m[6][5] = T.SIGN;
    // Pillars flanking arena
    m[3][2] = T.PILLAR; m[3][8] = T.PILLAR;
    // Hospital building (right side)
    for (let r = 3; r <= 5; r++) for (let c = 16; c <= 20; c++) m[r][c] = T.TEMPLE_W;
    m[5][18] = T.PATH; // hospital entrance
    m[6][18] = T.SIGN;
    // Spa building (upper left, below arena)
    for (let r = 8; r <= 10; r++) for (let c = 3; c <= 7; c++) m[r][c] = T.TEMPLE_W;
    m[8][5] = T.PATH; // spa entrance
    m[7][5] = T.SIGN;
    // Decorative pillars
    m[midR - 1][4] = T.PILLAR; m[midR - 1][19] = T.PILLAR;
    m[midR + 1][4] = T.PILLAR; m[midR + 1][19] = T.PILLAR;
    // Statues at center
    m[midR - 2][Math.floor(COLS / 2) - 2] = T.STATUE;
    m[midR - 2][Math.floor(COLS / 2) + 2] = T.STATUE;
    // Flowers for decoration
    m[midR + 2][8] = T.FLOWER; m[midR + 2][15] = T.FLOWER;
    m[2][11] = T.FLOWER; m[2][12] = T.FLOWER;
    // Door back to town (bottom)
    m[ROWS - 1][Math.floor(COLS / 2)] = T.PATH;
    m[ROWS - 2][Math.floor(COLS / 2)] = T.DOOR;
    m[ROWS - 2][Math.floor(COLS / 2) + 1] = T.SIGN;
    return m;
}

// --- ARENA NPC TRAINERS (for Zord battles) ---
const ARENA_TRAINERS = [
    {
        name: 'Trainer Kai', sprite: '\u{1F9D1}\u200D\u{1F393}',
        dialogue: 'I am Trainer Kai! My Zords are ready! Think you can beat them?',
        zords: [
            { nickname: 'Blaze', species: 'Ember Wisp', sprite: '\u{1FA94}', maxHp: 50, attack: 9, element: 'fire', power: { name: 'Spark Burst', damage: 16, element: 'fire' }, level: 3 }
        ],
        reward: 15, minZords: 1
    },
    {
        name: 'Trainer Luna', sprite: '\u{1F9D9}\u200D\u2640\uFE0F',
        dialogue: 'The moon powers my Zords! Let us battle under its light!',
        zords: [
            { nickname: 'Shade', species: 'Paradox Bat', sprite: '\u{1F987}', maxHp: 60, attack: 10, element: 'shadow', power: { name: 'Echo Screech', damage: 18, element: 'shadow' }, level: 4 },
            { nickname: 'Glimmer', species: 'Crystal Spider', sprite: '\u{1F577}\uFE0F', maxHp: 45, attack: 8, element: 'light', power: { name: 'Prism Web', damage: 16, element: 'light' }, level: 3 }
        ],
        reward: 30, minZords: 2
    },
    {
        name: 'Trainer Rex', sprite: '\u{1F9D4}',
        dialogue: 'I have trained for years! My team is unbeatable!',
        zords: [
            { nickname: 'Boulder', species: 'Stone Sentinel', sprite: '\u{1F5FF}', maxHp: 80, attack: 12, element: 'earth', power: { name: 'Boulder Crush', damage: 22, element: 'earth' }, level: 5 },
            { nickname: 'Frostbite', species: 'Ice Wraith', sprite: '\u{1F9CA}', maxHp: 70, attack: 11, element: 'ice', power: { name: 'Frost Bite', damage: 20, element: 'ice' }, level: 5 },
            { nickname: 'Sparky', species: 'Wind Hawk', sprite: '\u{1F985}', maxHp: 55, attack: 13, element: 'electric', power: { name: 'Gale Bolt', damage: 22, element: 'electric' }, level: 6 }
        ],
        reward: 60, minZords: 3
    },
    {
        name: 'Champion Zara', sprite: '\u{1F451}',
        dialogue: 'I am the Arena Champion! Defeat me and prove your mastery!',
        zords: [
            { nickname: 'Inferno', species: 'Magma Beast', sprite: '\u{1F525}', maxHp: 100, attack: 16, element: 'fire', power: { name: 'Eruption', damage: 30, element: 'fire' }, level: 8 },
            { nickname: 'Abyss', species: 'Void Walker', sprite: '\u{1F573}\uFE0F', maxHp: 110, attack: 15, element: 'void', power: { name: 'Rift Tear', damage: 28, element: 'void' }, level: 8 },
            { nickname: 'Prism', species: 'Prismatic Drake', sprite: '\u{1F409}', maxHp: 120, attack: 18, element: 'light', power: { name: 'Prisma Beam', damage: 34, element: 'light' }, level: 10 }
        ],
        reward: 150, minZords: 3
    }
];

const MAPS = {
    cave: buildCaveMap(),
    town: buildTownMap(),
    forest: buildForestMap(),
    beach: buildBeachMap(),
    mountains: buildMountainMap(),
    zordarena: buildZordArenaMap(),
    island: buildIslandMap()
};

// Build peak floors
for (let i = 0; i < 5; i++) {
    MAPS['peak_' + (i + 1)] = buildPeakFloor(i);
}

// Build temple floors
for (let i = 0; i < 7; i++) {
    MAPS['temple_' + (i + 1)] = buildTempleFloor(i);
}

// --- AREA TRANSITIONS ---
const TRANSITIONS = {
    cave: [
        { col: COLS - 3, row: Math.floor(ROWS / 2), target: 'town', spawnCol: 2, spawnRow: Math.floor(ROWS / 2) }
    ],
    town: [
        { col: 1, row: Math.floor(ROWS / 2), target: 'cave', spawnCol: COLS - 4, spawnRow: Math.floor(ROWS / 2) },
        { col: COLS - 2, row: Math.floor(ROWS / 2), target: 'forest', spawnCol: 2, spawnRow: Math.floor(ROWS / 2) },
        { col: Math.floor(COLS / 2), row: 0, target: 'beach', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 3 },
        { col: Math.floor(COLS / 2), row: ROWS - 1, target: 'mountains', spawnCol: Math.floor(COLS / 2), spawnRow: 2 },
        { col: 19, row: 11, target: 'zordarena', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 3 }
    ],
    beach: [
        { col: Math.floor(COLS / 2), row: ROWS - 2, target: 'town', spawnCol: Math.floor(COLS / 2), spawnRow: 2 }
    ],
    mountains: [
        { col: Math.floor(COLS / 2), row: 0, target: 'town', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 2 },
        { col: Math.floor(COLS / 2), row: ROWS - 1, target: 'peak_1', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 3 }
    ],
    peak_1: [
        { col: Math.floor(COLS / 2), row: ROWS - 2, target: 'mountains', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'peak_2', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 3 }
    ],
    peak_2: [
        { col: Math.floor(COLS / 2), row: ROWS - 2, target: 'peak_1', spawnCol: Math.floor(COLS / 2), spawnRow: 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'peak_3', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 3 }
    ],
    peak_3: [
        { col: Math.floor(COLS / 2), row: ROWS - 2, target: 'peak_2', spawnCol: Math.floor(COLS / 2), spawnRow: 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'peak_4', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 3 }
    ],
    peak_4: [
        { col: Math.floor(COLS / 2), row: ROWS - 2, target: 'peak_3', spawnCol: Math.floor(COLS / 2), spawnRow: 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'peak_5', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 3 }
    ],
    peak_5: [
        { col: Math.floor(COLS / 2), row: ROWS - 2, target: 'peak_4', spawnCol: Math.floor(COLS / 2), spawnRow: 3 }
    ],
    zordarena: [
        { col: Math.floor(COLS / 2), row: ROWS - 2, target: 'town', spawnCol: 19, spawnRow: 10 }
    ],
    island: [
        // Ferry dock back to beach (top-left area)
    ],
    forest: [
        { col: 1, row: Math.floor(ROWS / 2), target: 'town', spawnCol: COLS - 3, spawnRow: Math.floor(ROWS / 2) },
        { col: COLS - 2, row: Math.floor(ROWS / 2), target: 'temple_1', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 4 }
    ],
    temple_1: [
        { col: Math.floor(COLS / 2), row: ROWS - 3, target: 'forest', spawnCol: COLS - 4, spawnRow: Math.floor(ROWS / 2) },
        { col: Math.floor(COLS / 2), row: 2, target: 'temple_2', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 4 }
    ],
    temple_2: [
        { col: Math.floor(COLS / 2), row: ROWS - 3, target: 'temple_1', spawnCol: Math.floor(COLS / 2), spawnRow: 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'temple_3', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 4 }
    ],
    temple_3: [
        { col: Math.floor(COLS / 2), row: ROWS - 3, target: 'temple_2', spawnCol: Math.floor(COLS / 2), spawnRow: 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'temple_4', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 4 }
    ],
    temple_4: [
        { col: Math.floor(COLS / 2), row: ROWS - 3, target: 'temple_3', spawnCol: Math.floor(COLS / 2), spawnRow: 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'temple_5', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 4 }
    ],
    temple_5: [
        { col: Math.floor(COLS / 2), row: ROWS - 3, target: 'temple_4', spawnCol: Math.floor(COLS / 2), spawnRow: 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'temple_6', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 4 }
    ],
    temple_6: [
        { col: Math.floor(COLS / 2), row: ROWS - 3, target: 'temple_5', spawnCol: Math.floor(COLS / 2), spawnRow: 3 },
        { col: Math.floor(COLS / 2), row: 2, target: 'temple_7', spawnCol: Math.floor(COLS / 2), spawnRow: ROWS - 4 }
    ],
    temple_7: [
        { col: Math.floor(COLS / 2), row: ROWS - 3, target: 'temple_6', spawnCol: Math.floor(COLS / 2), spawnRow: 3 }
    ]
};

// --- SIGN TEXTS ---
const SIGN_TEXTS = {
    cave: 'sign_cave',
    town_left: 'sign_town_left',
    town_right: 'sign_town_right',
    town_north: 'sign_town_north',
    town_south: 'sign_town_south',
    forest_left: 'sign_forest_left',
    forest_right: 'sign_forest_right',
    beach_south: 'sign_beach_south',
    beach_dock: 'sign_beach_dock',
    mtn_north: 'sign_mtn_north',
    mtn_deep: 'sign_mtn_deep',
    mtn_south: 'sign_mtn_south',
    peak_sign: 'sign_peak',
    beach_ferry: 'sign_beach_ferry',
    island_ferry: 'sign_island_ferry',
    island_sign: 'sign_island',
    town_arena: 'sign_town_arena',
    arena_battle: 'sign_arena_battle',
    arena_hospital: 'sign_arena_hospital',
    arena_spa: 'sign_arena_spa',
    arena_exit: 'sign_arena_exit'
};

// --- MAP NPC PLACEMENTS ---
const MAP_NPCS = {
    town: [
        { npcIndex: 0, col: 6, row: 8 },   // Elder Tautology
        { npcIndex: 1, col: 11, row: 6 },   // Merchant Mira (near store)
        { npcIndex: 2, col: 20, row: 8 },   // Scout Axiom
        { npcIndex: 3, col: 19, row: 6 },   // Al-Muṣawwir (near build site)
        { npcIndex: 4, col: 12, row: 11 },  // ZordTamer Kira (south of town)
        { npcIndex: 5, col: 15, row: 8 }    // Challenge Master Rho
    ],
    beach: [
        { npcIndex: 6, col: 16, row: 8 },  // Captain Coral (near dock)
        { npcIndex: 8, col: 3, row: 7 }    // Ferry Captain Finn (near ferry dock)
    ],
    island: [
        { npcIndex: 9, col: Math.floor(COLS / 2), row: 6 },  // Island Elder Kai
        { npcIndex: 8, col: 5, row: 5 }                       // Ferry Captain Finn (near ferry dock)
    ],
    mountains: [
        { npcIndex: 7, col: 14, row: 6 }   // Ranger Flint
    ]
};

// --- MAP ENEMY ZONES ---
// roam: max tiles from spawn the enemy wanders
const ENEMY_ZONES = {
    cave: [
        { col: 6, row: 5, enemyIndex: 0, roam: 2 },
        { col: 12, row: 9, enemyIndex: 1, roam: 2 },
        { col: 16, row: 5, enemyIndex: 3, roam: 2 },
        { col: 8, row: 10, enemyIndex: 4, roam: 2 },
        { col: 18, row: 8, enemyIndex: 2, roam: 3 },
        { col: 14, row: 6, enemyIndex: 5, roam: 3 }   // Fang Bat
    ],
    forest: [
        { col: 6, row: 5, enemyIndex: 8, roam: 3 },    // +1
        { col: 16, row: 9, enemyIndex: 6, roam: 2 },
        { col: 12, row: 4, enemyIndex: 9, roam: 3 },
        { col: 20, row: 6, enemyIndex: 7, roam: 2 },
        { col: 10, row: 10, enemyIndex: 10, roam: 3 },
        { col: 5, row: 8, enemyIndex: 11, roam: 2 },
        { col: 15, row: 11, enemyIndex: 12, roam: 3 }
    ],
    beach: [
        { col: 5, row: 7, enemyIndex: 30, roam: 2 },
        { col: 12, row: 9, enemyIndex: 31, roam: 3 },
        { col: 20, row: 7, enemyIndex: 32, roam: 2 },
        { col: 8, row: 5, enemyIndex: 33, roam: 3 },
        { col: 15, row: 10, enemyIndex: 34, roam: 2 },
        { col: 3, row: 10, enemyIndex: 35, roam: 2 }
    ],
    mountains: [
        { col: 5, row: 5, enemyIndex: 36, roam: 3 },
        { col: 18, row: 4, enemyIndex: 37, roam: 2 },
        { col: 8, row: 10, enemyIndex: 38, roam: 3 },
        { col: 16, row: 7, enemyIndex: 39, roam: 2 },
        { col: 4, row: 8, enemyIndex: 40, roam: 2 },
        { col: 19, row: 10, enemyIndex: 41, roam: 2 }
    ],
    island: [
        { col: 6, row: 8, enemyIndex: 50, roam: 2 },    // Coconut Crab
        { col: 14, row: 6, enemyIndex: 51, roam: 3 },   // Reef Serpent
        { col: 18, row: 9, enemyIndex: 52, roam: 2 },   // Tropic Parrot
        { col: 8, row: 10, enemyIndex: 53, roam: 2 },   // Lava Turtle
        { col: 16, row: 10, enemyIndex: 54, roam: 3 },  // Tiki Spirit
        { col: 11, row: 5, enemyIndex: 55, roam: 2 }    // Storm Manta
    ],
    peak_1: [
        { col: 6, row: 5, enemyIndex: 42, roam: 3 },
        { col: 16, row: 8, enemyIndex: 43, roam: 2 },
        { col: 10, row: 10, enemyIndex: 42, roam: 2 }
    ],
    peak_2: [
        { col: 6, row: 6, enemyIndex: 44, roam: 2 },
        { col: 18, row: 5, enemyIndex: 43, roam: 3 },
        { col: 10, row: 10, enemyIndex: 44, roam: 2 }
    ],
    peak_3: [
        { col: 6, row: 5, enemyIndex: 45, roam: 3 },
        { col: 16, row: 8, enemyIndex: 46, roam: 2 },
        { col: 10, row: 10, enemyIndex: 45, roam: 2 }
    ],
    peak_4: [
        { col: 6, row: 5, enemyIndex: 47, roam: 2 },
        { col: 18, row: 6, enemyIndex: 48, roam: 3 },
        { col: 8, row: 10, enemyIndex: 47, roam: 2 },
        { col: 16, row: 10, enemyIndex: 46, roam: 2 }
    ],
    peak_5: [
        { col: 8, row: 6, enemyIndex: 48, roam: 2 },
        { col: 16, row: 6, enemyIndex: 47, roam: 2 },
        { col: 12, row: 9, enemyIndex: 49, roam: 1 }
    ],
    temple_1: [
        { col: 6, row: 5, enemyIndex: 13, roam: 2 },
        { col: 16, row: 6, enemyIndex: 14, roam: 2 },
        { col: 11, row: 10, enemyIndex: 13, roam: 2 }
    ],
    temple_2: [
        { col: 6, row: 5, enemyIndex: 15, roam: 3 },
        { col: 18, row: 5, enemyIndex: 16, roam: 3 },
        { col: 12, row: 10, enemyIndex: 15, roam: 2 }
    ],
    temple_3: [
        { col: 12, row: 5, enemyIndex: 17, roam: 2 },
        { col: 6, row: 9, enemyIndex: 18, roam: 2 },
        { col: 18, row: 9, enemyIndex: 18, roam: 2 }
    ],
    temple_4: [
        { col: 6, row: 5, enemyIndex: 19, roam: 3 },
        { col: 16, row: 5, enemyIndex: 20, roam: 3 },
        { col: 12, row: 10, enemyIndex: 19, roam: 2 }
    ],
    temple_5: [
        { col: 6, row: 5, enemyIndex: 21, roam: 2 },
        { col: 18, row: 5, enemyIndex: 22, roam: 2 },
        { col: 12, row: 10, enemyIndex: 23, roam: 2 }
    ],
    temple_6: [
        { col: 6, row: 5, enemyIndex: 24, roam: 3 },
        { col: 18, row: 5, enemyIndex: 25, roam: 3 },
        { col: 8, row: 10, enemyIndex: 26, roam: 2 },
        { col: 16, row: 10, enemyIndex: 24, roam: 2 }
    ],
    temple_7: [
        { col: 8, row: 6, enemyIndex: 27, roam: 2 },
        { col: 16, row: 6, enemyIndex: 28, roam: 2 },
        { col: 12, row: 9, enemyIndex: 29, roam: 1 }  // Boss
    ]
};

// Bosses and gate guardians stay defeated; every other enemy respawns.
// Logic Lord, Arch-Logician Zephyr, Crystal Yeti, Titan Frostclaw
const BOSS_ENEMY_INDEXES = new Set([7, 29, 41, 49]);
const ENEMY_RESPAWN_MS = 60000;
const zoneRespawnAt = {}; // zone key -> timestamp when it comes back (not saved)

function isBossZone(key) {
    const cut = key.lastIndexOf('_');
    const zone = (ENEMY_ZONES[key.slice(0, cut)] || [])[Number(key.slice(cut + 1))];
    return !!zone && BOSS_ENEMY_INDEXES.has(zone.enemyIndex);
}

// Call on victory or catch. zonesCleared only ever goes up (forest gate).
function markZoneDefeated(key) {
    if (!key || state.defeatedZones.has(key)) return;
    state.defeatedZones.add(key);
    state.zonesCleared = (state.zonesCleared || 0) + 1;
    if (!isBossZone(key)) zoneRespawnAt[key] = Date.now() + ENEMY_RESPAWN_MS;
}

function updateEnemyRespawns() {
    const now = Date.now();
    for (const key of Object.keys(zoneRespawnAt)) {
        if (now < zoneRespawnAt[key]) continue;
        const cut = key.lastIndexOf('_');
        const loc = key.slice(0, cut);
        const ep = (enemyPos[loc] || [])[Number(key.slice(cut + 1))];
        if (ep && loc === state.location) {
            // Don't pop back in on top of the player; wait until they move off
            const px = state.playerCol * TILE + TILE / 2;
            const py = state.playerRow * TILE + TILE / 2;
            if (Math.hypot(px - ep.spawnX, py - ep.spawnY) < TILE * 3) continue;
        }
        if (ep) { ep.x = ep.spawnX; ep.y = ep.spawnY; }
        state.defeatedZones.delete(key);
        delete zoneRespawnAt[key];
    }
}

// Runtime enemy positions (pixel-based for smooth movement)
const enemyPos = {};

function findWalkableTile(map, startCol, startRow) {
    // Check if a tile and all its neighbors are walkable (no adjacent solids)
    function isSafeSpawn(r, c) {
        if (r < 1 || r >= ROWS - 1 || c < 1 || c >= COLS - 1) return false;
        if (SOLID.has(map[r][c])) return false;
        // Check all 4 cardinal neighbors
        if (SOLID.has(map[r-1][c]) || SOLID.has(map[r+1][c]) ||
            SOLID.has(map[r][c-1]) || SOLID.has(map[r][c+1])) return false;
        return true;
    }
    // If the start tile is safe, use it
    if (isSafeSpawn(startRow, startCol)) return { col: startCol, row: startRow };
    // Search outward for a safe tile
    for (let radius = 1; radius < 8; radius++) {
        for (let dr = -radius; dr <= radius; dr++) {
            for (let dc = -radius; dc <= radius; dc++) {
                const r = startRow + dr, c2 = startCol + dc;
                if (isSafeSpawn(r, c2)) return { col: c2, row: r };
            }
        }
    }
    // Fallback: just find any non-solid tile
    for (let radius = 1; radius < 6; radius++) {
        for (let dr = -radius; dr <= radius; dr++) {
            for (let dc = -radius; dc <= radius; dc++) {
                const r = startRow + dr, c2 = startCol + dc;
                if (r >= 1 && r < ROWS - 1 && c2 >= 1 && c2 < COLS - 1 && !SOLID.has(map[r][c2])) {
                    return { col: c2, row: r };
                }
            }
        }
    }
    return { col: startCol, row: startRow };
}

// Clear solid tiles near enemy spawn points so they don't get stuck
function clearEnemySpawnAreas() {
    for (const loc of Object.keys(ENEMY_ZONES)) {
        const map = MAPS[loc];
        if (!map) continue;
        const zones = ENEMY_ZONES[loc];
        // Determine the walkable floor tile for this location
        let floorTile = T.GRASS;
        if (loc === 'cave') floorTile = T.CAVE_FL;
        else if (loc.startsWith('temple_')) floorTile = T.TEMPLE_FL;
        else if (loc === 'beach') floorTile = T.SAND;
        else if (loc === 'mountains' || loc.startsWith('peak_')) floorTile = T.MTN_GROUND;
        else if (loc === 'zordarena') floorTile = T.CARPET;

        zones.forEach(z => {
            // Clear a 2-tile radius around each spawn point
            for (let dr = -2; dr <= 2; dr++) {
                for (let dc = -2; dc <= 2; dc++) {
                    const r = z.row + dr, c = z.col + dc;
                    if (r >= 1 && r < ROWS - 1 && c >= 1 && c < COLS - 1) {
                        if (SOLID.has(map[r][c]) && map[r][c] !== T.WALL && map[r][c] !== T.CAVE_W && map[r][c] !== T.TEMPLE_W && map[r][c] !== T.MTN_WALL && map[r][c] !== T.FENCE) {
                            map[r][c] = floorTile;
                        }
                    }
                }
            }
        });
    }
}
clearEnemySpawnAreas();

function initEnemyPositions() {
    const allLocs = ['cave', 'forest', 'beach', 'mountains', 'island', 'peak_1', 'peak_2', 'peak_3', 'peak_4', 'peak_5', 'temple_1', 'temple_2', 'temple_3', 'temple_4', 'temple_5', 'temple_6', 'temple_7'];
    for (const loc of allLocs) {
        if (!ENEMY_ZONES[loc] || !MAPS[loc]) continue;
        const map = MAPS[loc];
        enemyPos[loc] = ENEMY_ZONES[loc].map(z => {
            // Find a walkable tile near the specified position
            const safe = findWalkableTile(map, z.col, z.row);
            return {
                x: safe.col * TILE + TILE / 2,
                y: safe.row * TILE + TILE / 2,
                dx: (Math.random() < 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.4),
                dy: (Math.random() < 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.3),
                dirTimer: 60 + Math.floor(Math.random() * 120),
                spawnX: safe.col * TILE + TILE / 2,
                spawnY: safe.row * TILE + TILE / 2,
                roam: z.roam * TILE
            };
        });
    }
}
initEnemyPositions();

function updateEnemyMovement() {
    const positions = enemyPos[state.location];
    if (!positions) return;
    const map = MAPS[state.location];

    positions.forEach((ep, i) => {
        const key = `${state.location}_${i}`;
        if (state.defeatedZones.has(key)) return;

        // If currently on a solid tile, nudge toward spawn
        const curCol = Math.floor(ep.x / TILE);
        const curRow = Math.floor(ep.y / TILE);
        if (curCol >= 0 && curCol < COLS && curRow >= 0 && curRow < ROWS && SOLID.has(map[curRow][curCol])) {
            ep.x += (ep.spawnX - ep.x) * 0.1;
            ep.y += (ep.spawnY - ep.y) * 0.1;
            return;
        }

        // Direction change timer
        ep.dirTimer--;
        if (ep.dirTimer <= 0) {
            ep.dx = (Math.random() < 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.4);
            ep.dy = (Math.random() < 0.5 ? 1 : -1) * (0.3 + Math.random() * 0.3);
            ep.dirTimer = 60 + Math.floor(Math.random() * 120);
        }

        // Move
        let nx = ep.x + ep.dx;
        let ny = ep.y + ep.dy;

        // Stay within roam radius of spawn
        const distFromSpawn = Math.sqrt((nx - ep.spawnX) ** 2 + (ny - ep.spawnY) ** 2);
        if (distFromSpawn > ep.roam) {
            ep.dx = (ep.spawnX - ep.x) * 0.02;
            ep.dy = (ep.spawnY - ep.y) * 0.02;
            nx = ep.x + ep.dx;
            ny = ep.y + ep.dy;
        }

        // Check target tile and adjacent tiles for solids (buffer zone)
        const tileCol = Math.floor(nx / TILE);
        const tileRow = Math.floor(ny / TILE);
        const inBounds = tileCol >= 0 && tileCol < COLS && tileRow >= 0 && tileRow < ROWS;

        if (inBounds && !SOLID.has(map[tileRow][tileCol])) {
            // Also check if too close to a solid tile edge (buffer of 6px)
            const bufCol = Math.floor((nx + Math.sign(ep.dx) * 6) / TILE);
            const bufRow = Math.floor((ny + Math.sign(ep.dy) * 6) / TILE);
            const bufSolid = bufCol >= 0 && bufCol < COLS && bufRow >= 0 && bufRow < ROWS && SOLID.has(map[bufRow][bufCol]);
            if (!bufSolid) {
                ep.x = nx;
                ep.y = ny;
            } else {
                // Near a solid — pick new random direction away from it
                ep.dx = (ep.spawnX - ep.x) * 0.03 + (Math.random() - 0.5) * 0.4;
                ep.dy = (ep.spawnY - ep.y) * 0.03 + (Math.random() - 0.5) * 0.4;
                ep.dirTimer = 60 + Math.floor(Math.random() * 60);
            }
        } else {
            // Hit solid or out of bounds — pick new random direction biased toward spawn
            ep.dx = (ep.spawnX - ep.x) * 0.03 + (Math.random() - 0.5) * 0.4;
            ep.dy = (ep.spawnY - ep.y) * 0.03 + (Math.random() - 0.5) * 0.4;
            ep.dirTimer = 60 + Math.floor(Math.random() * 60);
        }
    });
}

// --- CHARACTER CLASSES ---
const CHARACTER_CLASSES = [
    {
        id: 'scholar', name: 'Scholar', sprite: '\u{1F9D9}',
        desc: '2x rubies from quizzes. Zords gain 2x XP.',
        hp: 90, attack: 9, defense: 7,
        perk: 'scholar', // double quiz ruby bonus + double Zord XP
        color: '#9b59b6', hair: '#1a1a2e', skin: '#c4956a', pants: '#3a2860', eyes: '#222'
    },
    {
        id: 'warrior', name: 'Warrior', sprite: '\u{1F9D1}\u200D\u2694\uFE0F',
        desc: 'Hits hard. 20% lifesteal on attacks.',
        hp: 100, attack: 13, defense: 7,
        perk: 'warrior', // heals 20% of damage dealt in battle
        color: '#e74c3c', hair: '#6b3a1f', skin: '#b8844a', pants: '#4a2020', eyes: '#222'
    },
    {
        id: 'guardian', name: 'Guardian', sprite: '\u{1F9DD}',
        desc: 'Tough. Takes 30% less damage.',
        hp: 110, attack: 9, defense: 10,
        perk: 'tank', // 30% damage reduction
        color: '#27ae60', hair: '#8b6914', hat: 'turban', skin: '#ffd5a3', pants: '#2a4a6a', eyes: '#1a3a80'
    },
    {
        id: 'tamer', name: 'Tamer', sprite: '\u{1F9DA}',
        desc: 'Fast. Moves faster. 2x catch rate.',
        hp: 85, attack: 10, defense: 6,
        perk: 'tamer', // faster movement + double ZordCage catch rate
        color: '#e67e22', hair: '#2c1810', cape: '#c03050', skin: '#c09060', pants: '#5a3018', eyes: '#222'
    }
];

// --- LOGIC LESSONS (based on Stanford intrologic concepts, written for kids!) ---
const LOGIC_LESSONS = [
    {
        id: 'propositional-basics',
        title: 'True or False? Statements in Logic',
        content: `In logic, we work with STATEMENTS - sentences that are either TRUE or FALSE. That's it! Every statement has to be one or the other.

Here are some examples:
- "Dogs are animals." --> This is TRUE!
- "The Sun is cold." --> This is FALSE!
- "2 + 3 = 5" --> This is TRUE!
- "Fish can fly." --> This is FALSE!

But watch out! Not everything is a statement:
- "What's your name?" is a QUESTION, not a statement.
- "Close the window!" is a COMMAND, not a statement.
- "Wow!" is just an exclamation.

Only sentences that can be TRUE or FALSE count as statements in logic.

We can also combine statements using special words:
- AND: Both things must be true. "It is sunny AND warm" is only true if BOTH parts are true.
- NOT: This flips the answer. If "It is raining" is TRUE, then "It is NOT raining" is FALSE.`,
        questions: [
            {
                q: 'Which of these is a statement (something that is true or false)?',
                choices: ['"How old are you?"', '"Please sit down!"', '"Cats have four legs."', '"Hooray!"'],
                answer: 2
            },
            {
                q: '"It is sunny AND it is Monday." When is this true?',
                choices: ['Only when it is sunny', 'Only when it is Monday', 'When BOTH are true', 'When either one is true'],
                answer: 2
            },
            {
                q: 'If "The dog is sleeping" is TRUE, what is "The dog is NOT sleeping"?',
                choices: ['TRUE', 'FALSE', 'Maybe', 'We can\'t tell'],
                answer: 1
            },
            {
                q: '"7 is greater than 10." Is this a statement?',
                choices: ['No, because it is wrong', 'Yes - it is FALSE but still a statement', 'No, it is a question', 'Only if you believe it'],
                answer: 1
            },
            {
                q: '"I like pizza AND I like tacos." I like pizza but hate tacos. Is this true?',
                choices: ['TRUE - pizza is enough', 'FALSE - both must be true for AND', 'Maybe', 'Only on Fridays'],
                answer: 1
            },
            {
                q: 'If "It is raining" is FALSE, what is "It is NOT raining"?',
                choices: ['FALSE', 'TRUE', 'Maybe', 'It depends on the weather'],
                answer: 1
            },
            {
                q: '"The sky is green." Is this a statement?',
                choices: ['No, because it is silly', 'No, because it is false', 'Yes - it can be TRUE or FALSE', 'Only sometimes'],
                answer: 2
            },
            {
                q: '"Go clean your room AND do your homework." What must you do?',
                choices: ['Just one of them', 'Either one', 'BOTH of them', 'Neither - it is not a statement'],
                answer: 2
            },
            {
                q: 'NOT NOT TRUE equals:',
                choices: ['TRUE', 'FALSE', 'MAYBE', 'ERROR'],
                answer: 0
            },
            {
                q: '"I am hungry AND I am thirsty AND I am tired." All three are true except I am NOT thirsty. Is the whole thing true?',
                choices: ['TRUE - two out of three is enough', 'FALSE - ALL must be true for AND', 'TRUE - majority wins', 'We cannot tell'],
                answer: 1
            },
            {
                q: 'Which of these is NOT a statement?',
                choices: ['"Elephants can fly."', '"2 + 2 = 4"', '"Open the window!"', '"The moon is made of rock."'],
                answer: 2
            },
            {
                q: '"The Earth is round AND water is wet." Is this true?',
                choices: ['FALSE - the Earth is not perfectly round', 'TRUE - both parts are true', 'We need more information', 'Only one is true'],
                answer: 1
            },
            {
                q: 'If NOT FALSE is TRUE, what is NOT TRUE?',
                choices: ['TRUE', 'NOT', 'FALSE', 'MAYBE'],
                answer: 2
            }
        ]
    },
    {
        id: 'truth-tables',
        title: 'AND and OR - Combining Ideas',
        content: `Let's learn two important ways to combine statements: AND and OR!

AND means BOTH things must be true:
- "I have a cat AND a dog" is TRUE only if you have BOTH a cat and a dog.
- If you only have a cat but no dog, the whole thing is FALSE.

Think of it like a checklist where EVERYTHING must be checked off!

OR means AT LEAST ONE thing must be true:
- "I'll have pizza OR pasta" is TRUE if you have pizza, or pasta, or even both!
- It's only FALSE if you have NEITHER pizza nor pasta.

Think of it like a checklist where you need at least ONE check!

Let's practice:
- "It is raining OR it is sunny"
  - Raining and sunny? TRUE (at least one is true - both are!)
  - Raining but not sunny? TRUE (raining counts!)
  - Not raining but sunny? TRUE (sunny counts!)
  - Not raining and not sunny? FALSE (neither one is true!)`,
        questions: [
            {
                q: '"I like chocolate OR I like vanilla." I like chocolate but not vanilla. Is this true?',
                choices: ['FALSE - I need to like both', 'TRUE - I like at least one of them', 'We can\'t tell', 'Only sometimes'],
                answer: 1
            },
            {
                q: '"I am tall AND I am fast." I am tall but I am not fast. Is this true?',
                choices: ['TRUE', 'FALSE', 'Maybe', 'Only on Tuesdays'],
                answer: 1
            },
            {
                q: '"I have a bike OR I have a scooter." I don\'t have either one. Is this true?',
                choices: ['TRUE', 'FALSE', 'Maybe', 'It depends'],
                answer: 1
            },
            {
                q: 'What does OR mean in logic?',
                choices: ['Both must be true', 'Exactly one must be true', 'At least one must be true', 'Neither is true'],
                answer: 2
            },
            {
                q: '"I like red OR I like blue." I like BOTH red and blue. Is this true?',
                choices: ['FALSE - you can only pick one', 'TRUE - at least one is true', 'FALSE - OR means only one', 'It depends'],
                answer: 1
            },
            {
                q: '"I have a dog AND a cat OR a fish." I have a dog and a fish but no cat. Is this true?',
                choices: ['TRUE', 'FALSE', 'We need more info', 'Only if AND comes first'],
                answer: 0
            },
            {
                q: '"It is raining OR it is snowing." It is doing neither. Is this true?',
                choices: ['TRUE', 'FALSE', 'Maybe later', 'Only in winter'],
                answer: 1
            },
            {
                q: 'Which is EASIER to make true: "A AND B" or "A OR B"?',
                choices: ['AND is easier', 'OR is easier - only one needs to be true', 'They are the same', 'Neither can be true'],
                answer: 1
            },
            {
                q: '"I will bring a jacket AND an umbrella." I bring a jacket but forget the umbrella. Did I do what I said?',
                choices: ['Yes, a jacket is enough', 'No - AND means I needed both', 'Yes, close enough', 'Only if it rains'],
                answer: 1
            },
            {
                q: '"The answer is 5 OR the answer is 7." The answer is 5. Is the statement true?',
                choices: ['FALSE - because it is not 7', 'TRUE - 5 is one of the options', 'FALSE - both must match', 'We need the question'],
                answer: 1
            },
            {
                q: 'TRUE AND TRUE equals:',
                choices: ['FALSE', 'TRUE', 'MAYBE', 'BOTH'],
                answer: 1
            },
            {
                q: 'FALSE AND TRUE equals:',
                choices: ['TRUE', 'FALSE', 'MAYBE', 'TRUE AND FALSE'],
                answer: 1
            },
            {
                q: 'FALSE OR FALSE equals:',
                choices: ['TRUE', 'FALSE', 'MAYBE', 'OR'],
                answer: 1
            },
            {
                q: '"I ate breakfast OR I ate lunch OR I ate dinner." I only ate lunch. Is this true?',
                choices: ['FALSE - I missed two meals', 'TRUE - at least one is true', 'FALSE - I need all three', 'Only if lunch was big'],
                answer: 1
            }
        ]
    },
    {
        id: 'implication',
        title: 'If-Then Statements',
        content: `One of the most powerful ideas in logic is the IF-THEN statement!

"IF it rains, THEN I will bring an umbrella."

The IF part is called the CONDITION. The THEN part is the RESULT.

Here's the tricky part - when is an if-then statement FALSE?

It's ONLY false when the IF part happens but the THEN part DOESN'T:
- It rains and I bring an umbrella = TRUE (I kept my promise!)
- It rains and I DON'T bring an umbrella = FALSE (I broke my promise!)
- It doesn't rain and I bring an umbrella = TRUE (I didn't break any promise!)
- It doesn't rain and I don't bring an umbrella = TRUE (No promise to break!)

Think of it like a PROMISE: "If you clean your room, then you get ice cream."
- You clean and get ice cream? Promise kept! TRUE!
- You clean but get NO ice cream? Promise broken! FALSE!
- You don't clean but get ice cream anyway? The promise wasn't broken! TRUE!
- You don't clean and no ice cream? The promise still wasn't broken! TRUE!

The promise is only broken when you DO the first thing but DON'T get the second thing.`,
        questions: [
            {
                q: '"If it snows, then school is cancelled." It snows and school IS cancelled. Is the statement true?',
                choices: ['TRUE', 'FALSE', 'We can\'t tell', 'Only sometimes'],
                answer: 0
            },
            {
                q: '"If it snows, then school is cancelled." It snows but school is NOT cancelled. Is the statement true?',
                choices: ['TRUE', 'FALSE', 'We can\'t tell', 'Only sometimes'],
                answer: 1
            },
            {
                q: '"If you eat your veggies, you get dessert." You DON\'T eat veggies but still get dessert. Is the promise broken?',
                choices: ['Yes, the promise is broken', 'No, the promise is NOT broken', 'We can\'t tell', 'That\'s not fair!'],
                answer: 1
            },
            {
                q: 'An if-then statement is only FALSE when:',
                choices: ['The IF part is false', 'The THEN part is true', 'The IF part is true but the THEN part is false', 'Both parts are false'],
                answer: 2
            },
            {
                q: '"If I study, I will pass." I don\'t study and I don\'t pass. Is the promise broken?',
                choices: ['Yes - I failed!', 'No - the promise only covers what happens IF I study', 'Yes - I should have studied', 'We cannot tell'],
                answer: 1
            },
            {
                q: '"If it is a square, then it has 4 sides." This is:',
                choices: ['FALSE - not all 4-sided shapes are squares', 'TRUE - every square does have 4 sides', 'Only sometimes true', 'FALSE - squares have corners not sides'],
                answer: 1
            },
            {
                q: '"If I press the button, the light turns on." The light is already on and I never pressed the button. Is this false?',
                choices: ['Yes - the light shouldn\'t be on', 'No - the promise is only broken if I press it and it stays off', 'Yes - something is wrong', 'We need more info'],
                answer: 1
            },
            {
                q: '"If you are a dog, then you are an animal." Max is a cat (an animal). Does this break the rule?',
                choices: ['Yes - Max is not a dog', 'No - the rule only talks about dogs, not cats', 'Yes - cats and dogs are different', 'Only if Max barks'],
                answer: 1
            },
            {
                q: '"If it rains, I bring an umbrella." It is sunny and I bring an umbrella anyway. TRUE or FALSE?',
                choices: ['FALSE - no rain means no umbrella', 'TRUE - I did not break my promise', 'FALSE - umbrellas are for rain', 'It depends on the weather'],
                answer: 1
            },
            {
                q: 'Which of these would make "If A then B" FALSE?',
                choices: ['A is false, B is false', 'A is false, B is true', 'A is true, B is true', 'A is true, B is false'],
                answer: 3
            },
            {
                q: '"If you finish dinner, you get dessert." You finish dinner. You MUST get:',
                choices: ['Nothing', 'Dessert', 'More dinner', 'A drink'],
                answer: 1
            },
            {
                q: '"If it is Saturday, then there is no school." Today is Wednesday and there IS school. Is the statement false?',
                choices: ['Yes - there is school today', 'No - the rule is about Saturday, not Wednesday', 'Yes - school is open', 'Only during summer'],
                answer: 1
            },
            {
                q: '"If I am taller than you, and you are taller than Sam, then I am taller than Sam." Is this good logic?',
                choices: ['No, height does not work that way', 'Yes - if A > B and B > C, then A > C', 'Only if everyone is standing up', 'We need to measure'],
                answer: 1
            },
            {
                q: 'How many ways can "If P then Q" be TRUE?',
                choices: ['Only 1 way', '2 ways', '3 ways', '4 ways'],
                answer: 2
            }
        ]
    },
    {
        id: 'equivalence',
        title: 'Saying the Same Thing Different Ways',
        content: `Sometimes two statements that LOOK different actually mean the SAME thing! When two statements always have the same answer (both true or both false), we say they are EQUIVALENT.

Here's a really useful trick called De Morgan's Rules:

Rule 1: "NOT (A AND B)" means the same as "NOT A, OR NOT B"

Example: "It is NOT true that I have a cat AND a dog."
This is the same as: "I don't have a cat, OR I don't have a dog."
(At least one of them is missing!)

Rule 2: "NOT (A OR B)" means the same as "NOT A, AND NOT B"

Example: "It is NOT true that it is raining OR snowing."
This is the same as: "It is NOT raining AND it is NOT snowing."
(Neither one is happening!)

Think about it:
- If someone says "It's not true that I like BOTH spinach and broccoli" - they're saying they dislike at least one of them.
- If someone says "It's not true that I like spinach OR broccoli" - they're saying they don't like either one!`,
        questions: [
            {
                q: '"It\'s NOT true that the light is on AND the fan is on." What does this mean?',
                choices: ['Both are off', 'At least one of them is off', 'Both are on', 'Neither is on'],
                answer: 1
            },
            {
                q: '"I do NOT have a cat OR a dog." What does this mean?',
                choices: ['I have one but not the other', 'I have both', 'I don\'t have a cat AND I don\'t have a dog', 'I have at least one'],
                answer: 2
            },
            {
                q: 'Two statements are "equivalent" when they:',
                choices: ['Sound the same', 'Are both short', 'Always give the same true/false answer', 'Are both about the same topic'],
                answer: 2
            },
            {
                q: '"NOT (I have a pen AND a pencil)" means:',
                choices: ['I have neither', 'I am missing at least one of them', 'I have both', 'I have a pen but not a pencil'],
                answer: 1
            },
            {
                q: '"NOT (I like math OR science)" means:',
                choices: ['I like at least one', 'I don\'t like math AND I don\'t like science', 'I like both', 'I only like one'],
                answer: 1
            },
            {
                q: '"It is NOT cold AND NOT rainy" is the same as:',
                choices: ['"It is NOT (cold OR rainy)"', '"It is cold AND rainy"', '"It is NOT cold OR NOT rainy"', '"It is cold OR rainy"'],
                answer: 0
            },
            {
                q: '"I don\'t have a cat OR I don\'t have a dog." This means:',
                choices: ['I am missing BOTH', 'I am missing at least one of them', 'I have both', 'I have neither pet'],
                answer: 1
            },
            {
                q: 'Are "NOT (A AND B)" and "NOT A AND NOT B" the same thing?',
                choices: ['Yes, always', 'No - the first means missing at least one, the second means missing both', 'Yes, if A and B are true', 'Only sometimes'],
                answer: 1
            },
            {
                q: '"It is NOT true that the movie is long AND boring." What do we know?',
                choices: ['The movie is short', 'The movie is fun', 'The movie is either not long OR not boring (or both)', 'Nothing'],
                answer: 2
            },
            {
                q: '"I will NOT eat cake AND I will NOT eat pie." How many desserts am I eating?',
                choices: ['Two', 'One', 'Zero', 'We cannot tell'],
                answer: 2
            },
            {
                q: '"NOT (the door is open OR the window is open)" means:',
                choices: ['At least one is open', 'Both are closed', 'Both are open', 'One is open and one is closed'],
                answer: 1
            },
            {
                q: 'Which pair says the SAME thing?',
                choices: ['"NOT (A OR B)" and "NOT A OR NOT B"', '"NOT (A AND B)" and "NOT A OR NOT B"', '"NOT A" and "A"', '"A AND B" and "A OR B"'],
                answer: 1
            },
            {
                q: '"It\'s not true that I finished my homework AND cleaned my room." My room is clean. What about homework?',
                choices: ['Homework is done too', 'Homework is NOT done', 'We cannot tell about homework', 'Both are done'],
                answer: 1
            }
        ]
    },
    {
        id: 'valid-reasoning',
        title: 'Good Reasoning vs. Bad Reasoning',
        content: `Let's learn how to tell GOOD reasoning from BAD reasoning!

GOOD reasoning (called "valid"): If the clues are true, the answer MUST be true.

Here's a pattern of good reasoning:
  Clue 1: "If it is a dog, then it is an animal."
  Clue 2: "Buddy is a dog."
  Answer: "Buddy is an animal."
This HAS to be right! If all dogs are animals and Buddy is a dog, Buddy MUST be an animal.

Now here's BAD reasoning (a TRICK to watch out for!):
  Clue 1: "If it is a dog, then it is an animal."
  Clue 2: "Mittens is an animal."
  Wrong answer: "Mittens is a dog."
This is WRONG! Mittens could be a cat, a fish, or any animal! Just because all dogs are animals doesn't mean all animals are dogs!

Another good pattern:
  Clue 1: "If it is a dog, then it is an animal."
  Clue 2: "Zorp is NOT an animal."
  Answer: "Zorp is NOT a dog."
This works! If all dogs are animals and Zorp ISN'T an animal, then Zorp CAN'T be a dog!`,
        questions: [
            {
                q: '"All birds can fly. Tweety is a bird. So Tweety can fly." Is this good reasoning?',
                choices: ['No, that\'s bad reasoning', 'Yes, that\'s good reasoning', 'We can\'t tell', 'Only if Tweety is small'],
                answer: 1
            },
            {
                q: '"All fish live in water. Nemo lives in water. So Nemo is a fish." Is this good reasoning?',
                choices: ['Yes, definitely!', 'No - Nemo could be something else that lives in water', 'Only if Nemo has fins', 'We need more clues'],
                answer: 1
            },
            {
                q: '"If you study, you pass the test. You did NOT pass. So you did NOT study." Is this good reasoning?',
                choices: ['No, that\'s wrong', 'Yes, that\'s good reasoning', 'Only sometimes', 'We can\'t tell'],
                answer: 1
            },
            {
                q: 'What makes reasoning "good" (valid)?',
                choices: ['The answer sounds right', 'You have lots of clues', 'If the clues are true, the answer MUST be true', 'Everyone agrees with it'],
                answer: 2
            },
            {
                q: '"All cats are animals. Whiskers is a cat. So Whiskers is an animal." Is this valid?',
                choices: ['No', 'Yes', 'Maybe', 'Only on weekdays'],
                answer: 1
            },
            {
                q: '"All apples are fruit. This is a fruit. So this is an apple." Is this good reasoning?',
                choices: ['Yes - fruit means apple', 'No - it could be an orange or banana', 'Yes - apples are common', 'Only if it is red'],
                answer: 1
            },
            {
                q: '"If you practice, you get better. Sam got better. So Sam must have practiced." Is this valid?',
                choices: ['Yes - getting better means practicing', 'No - Sam might have gotten better another way', 'Yes - practice always works', 'Only for sports'],
                answer: 1
            },
            {
                q: '"All squares are rectangles. This is not a rectangle. So this is not a square." Is this valid?',
                choices: ['No - squares and rectangles are different', 'Yes - if it is not a rectangle it cannot be a square', 'Only for shapes', 'We need to measure'],
                answer: 1
            },
            {
                q: '"Every time I wash my car, it rains. I washed my car today. So it will rain." What is wrong?',
                choices: ['Nothing - it will rain', 'Washing a car does not CAUSE rain - this is a coincidence', 'Cars don\'t cause weather', 'It depends on the season'],
                answer: 1
            },
            {
                q: '"No reptiles have fur. My pet has fur. So my pet is not a reptile." Is this valid?',
                choices: ['No - some reptiles might have fur', 'Yes - if no reptiles have fur and my pet has fur, it cannot be a reptile', 'Only if my pet is a dog', 'We need to see the pet'],
                answer: 1
            },
            {
                q: '"Students who study get As. Maria got an A." Can we conclude Maria studied?',
                choices: ['Yes - she got an A so she must have studied', 'No - maybe she already knew the material', 'Yes - As require studying', 'Only if the test was hard'],
                answer: 1
            },
            {
                q: '"All dogs bark. Rex does not bark. Therefore Rex is not a dog." This uses:',
                choices: ['Bad reasoning', 'Good reasoning - if all dogs bark and Rex doesn\'t, Rex can\'t be a dog', 'Guessing', 'Common sense only'],
                answer: 1
            },
            {
                q: '"If it is Tuesday, the store is closed. The store is open." What can we conclude?',
                choices: ['It is Tuesday', 'It is NOT Tuesday', 'The store is broken', 'Nothing'],
                answer: 1
            },
            {
                q: '"All my friends like music. Jake likes music." Can we conclude Jake is my friend?',
                choices: ['Yes - he likes music like my friends', 'No - lots of people like music who are not my friends', 'Yes - music lovers are friends', 'Only if Jake is nice'],
                answer: 1
            },
            {
                q: 'Which is the TRICK to watch out for in logic?',
                choices: ['Assuming the conclusion proves the clue', 'Reading the clues carefully', 'Using too many clues', 'Asking for help'],
                answer: 0
            }
        ]
    },
    {
        id: 'predicate-logic',
        title: 'Beyond True/False: Predicates & Quantifiers',
        content: `So far we have worked with simple statements like "it is raining." But logic gets even more powerful when we use PREDICATES and QUANTIFIERS!

A PREDICATE is like a test you can apply to things. "Is tall" is a predicate - you can test it on anyone!
- Is tall(Giraffe) = TRUE
- Is tall(Ant) = FALSE

Think of a predicate as a question with a blank: "___ is tall" or "___ can fly" or "___ is even."

Now for QUANTIFIERS - these let us talk about GROUPS of things:

FOR ALL (every): "For all dogs, they have four legs" means EVERY SINGLE dog has four legs. If even ONE dog does not have four legs, the statement is FALSE!

THERE EXISTS (some/at least one): "There exists a fruit that is yellow" means AT LEAST ONE fruit is yellow. Bananas are yellow, so this is TRUE! We only need to find ONE example.

Here is the key difference:
- "For all X, X is heavy" = EVERYTHING is heavy (hard to be true!)
- "There exists X, X is heavy" = SOMETHING is heavy (much easier to be true!)

To DISPROVE a "for all" statement, you just need ONE counterexample!
"All birds can fly." Penguins can't fly - so this is FALSE!

To PROVE a "there exists" statement, you just need ONE example!
"There exists an animal that lives in water." Fish! So this is TRUE!`,
        questions: [
            {
                q: 'What is a predicate in logic?',
                choices: ['A type of animal', 'A test or property you can apply to things', 'A number that is always true', 'A special kind of question'],
                answer: 1
            },
            {
                q: '"Is round" is a predicate. Which of these makes it TRUE?',
                choices: ['Is round(Basketball)', 'Is round(Book)', 'Is round(Box)', 'Is round(Pyramid)'],
                answer: 0
            },
            {
                q: '"For all birds, they have feathers." What does "for all" mean here?',
                choices: ['Some birds have feathers', 'At least one bird has feathers', 'EVERY bird has feathers', 'No birds have feathers'],
                answer: 2
            },
            {
                q: '"There exists a planet that has rings." What does this mean?',
                choices: ['Every planet has rings', 'No planets have rings', 'At least ONE planet has rings', 'Most planets have rings'],
                answer: 2
            },
            {
                q: 'How do you DISPROVE a "for all" statement?',
                choices: ['Show that everything fits', 'Find just ONE thing that does not fit', 'Ask a teacher', 'You cannot disprove it'],
                answer: 1
            },
            {
                q: '"For all animals, they can swim." A cat hates water and cannot swim. What does this tell us?',
                choices: ['The statement is TRUE', 'The statement is FALSE - we found a counterexample', 'Cats are not animals', 'We need more evidence'],
                answer: 1
            },
            {
                q: '"There exists a number greater than 100." Is this true?',
                choices: ['FALSE - 100 is the biggest number', 'TRUE - for example, 101', 'We cannot tell', 'Only in advanced math'],
                answer: 1
            },
            {
                q: 'Which is EASIER to make true?',
                choices: ['"For all X, X is blue" (everything is blue)', '"There exists X, X is blue" (something is blue)', 'They are equally hard', 'Neither can be true'],
                answer: 1
            },
            {
                q: '"For all students in the class, they passed the test." Three students failed. Is this true?',
                choices: ['TRUE - most students passed', 'FALSE - not ALL students passed', 'TRUE - the majority passed', 'We need the exact numbers'],
                answer: 1
            },
            {
                q: '"There exists a dog that is friendly." Buddy is a friendly dog. Is the statement proven?',
                choices: ['No - we need ALL dogs to be friendly', 'Yes - we only need ONE friendly dog and Buddy counts', 'No - one dog is not enough', 'Only if Buddy is always friendly'],
                answer: 1
            },
            {
                q: 'Which statement is the opposite of "For all X, X is red"?',
                choices: ['"For all X, X is blue"', '"There exists X, X is NOT red"', '"Nothing is red"', '"There exists X, X is red"'],
                answer: 1
            },
            {
                q: '"For all fish, they live in water." "For all things that live in water, they are fish." Are these the same?',
                choices: ['Yes, they say the same thing', 'No - whales live in water but are not fish', 'Yes - water animals are fish', 'Only in the ocean'],
                answer: 1
            },
            {
                q: '"There exists a shape with exactly 3 sides." What shape proves this true?',
                choices: ['A square', 'A circle', 'A triangle', 'A pentagon'],
                answer: 2
            },
            {
                q: '"For all vegetables, they are green." Carrots are orange. What can we say?',
                choices: ['The statement is TRUE', 'Carrots are not vegetables', 'The statement is FALSE - carrots are a counterexample', 'We need to check more vegetables'],
                answer: 2
            }
        ]
    },
    {
        id: 'logical-proofs',
        title: 'Proving Things Step by Step',
        content: `In logic, a PROOF is when you show that something MUST be true by following a chain of steps. It is like a chain of dominoes - if knocking one down always knocks down the next, you can predict exactly what will happen!

The most important proof technique is called MODUS PONENS:
  Step 1: "If P then Q" (We know this rule)
  Step 2: "P is true" (The condition happened)
  Conclusion: "Q must be true!" (So the result must happen)

Example:
  Rule: "If it is a school day, then I wear my uniform."
  Fact: "Today is a school day."
  Therefore: "I wear my uniform today."

Another powerful technique is MODUS TOLLENS (working backwards!):
  Step 1: "If P then Q" (We know this rule)
  Step 2: "Q is NOT true" (The result did NOT happen)
  Conclusion: "P must NOT be true!" (So the condition did not happen either)

Example:
  Rule: "If it is raining, the ground is wet."
  Fact: "The ground is NOT wet."
  Therefore: "It is NOT raining."

You can also build CHAINS (called syllogisms):
  "If A then B" and "If B then C" together give us "If A then C"!

Example:
  "If it is a poodle, then it is a dog."
  "If it is a dog, then it is an animal."
  Therefore: "If it is a poodle, then it is an animal."

Like linking chains together - the conclusion of one rule feeds into the next!`,
        questions: [
            {
                q: 'What is Modus Ponens?',
                choices: ['If P then Q, and Q is true, so P is true', 'If P then Q, and P is true, so Q is true', 'If P then Q, and Q is false, so P is false', 'If P then Q, and P is false, so Q is false'],
                answer: 1
            },
            {
                q: 'Rule: "If you press the button, the bell rings." You press the button. What happens?',
                choices: ['Nothing', 'The bell rings', 'The button breaks', 'We cannot tell'],
                answer: 1
            },
            {
                q: 'Rule: "If it is a cat, it has whiskers." Fluffy has NO whiskers. What can we conclude?',
                choices: ['Fluffy is a cat', 'Fluffy is NOT a cat', 'Fluffy is a dog', 'We cannot tell'],
                answer: 1
            },
            {
                q: 'What technique lets us reason BACKWARDS from a result NOT happening?',
                choices: ['Modus Ponens', 'Modus Tollens', 'Guessing', 'Random logic'],
                answer: 1
            },
            {
                q: '"If A then B" and "If B then C." What can we conclude?',
                choices: ['"If C then A"', '"If A then C"', '"If B then A"', 'Nothing new'],
                answer: 1
            },
            {
                q: '"If it rains, I bring an umbrella. If I bring an umbrella, I stay dry." It rains. What happens?',
                choices: ['I get wet', 'I stay dry', 'I forget my umbrella', 'We cannot tell'],
                answer: 1
            },
            {
                q: '"If you eat candy, your teeth hurt. If your teeth hurt, you go to the dentist." You ate candy. What happens?',
                choices: ['Nothing', 'Your teeth are fine', 'You go to the dentist', 'You eat more candy'],
                answer: 2
            },
            {
                q: '"If it is a rose, it is a flower. If it is a flower, it is a plant." Daisy is NOT a plant. What do we know?',
                choices: ['Daisy is a rose', 'Daisy is a flower', 'Daisy is NOT a rose and NOT a flower', 'We cannot tell'],
                answer: 2
            },
            {
                q: 'Rule: "If the alarm goes off, everyone leaves the building." Nobody left. What can we conclude?',
                choices: ['The alarm went off but nobody heard it', 'The alarm did NOT go off', 'Everyone is deaf', 'The building is empty'],
                answer: 1
            },
            {
                q: '"If I study, I pass. I passed." Can we conclude I studied?',
                choices: ['Yes - Modus Ponens says so', 'No - I might have passed another way. This would be bad reasoning!', 'Yes - passing proves studying', 'Only if the test was hard'],
                answer: 1
            },
            {
                q: '"If A then B. If B then C. If C then D." A is true. What do we know about D?',
                choices: ['D is false', 'D is true', 'D might be true', 'We cannot tell'],
                answer: 1
            },
            {
                q: '"If you are a penguin, you are a bird. Tweety is a bird." Can we say Tweety is a penguin?',
                choices: ['Yes, all birds are penguins', 'No - Tweety could be any kind of bird', 'Yes, by Modus Ponens', 'Only if Tweety cannot fly'],
                answer: 1
            },
            {
                q: 'A proof in logic is like:',
                choices: ['A guess that might be right', 'A chain of steps where each step MUST follow from the last', 'An opinion everyone agrees with', 'A really hard math problem'],
                answer: 1
            },
            {
                q: '"If the battery is dead, the phone will not turn on. The phone turned on." What do we know?',
                choices: ['The battery is dead', 'The battery is NOT dead', 'The phone is broken', 'We need to charge it'],
                answer: 1
            },
            {
                q: '"If X then Y. If Y then Z." Z is false. What can we say about X?',
                choices: ['X is true', 'X is false', 'X could be either', 'We need more information'],
                answer: 1
            }
        ]
    },
    {
        id: 'set-theory',
        title: 'Collections & Groups: Set Theory',
        content: `A SET is just a collection or group of things. You can make a set out of anything!

Examples of sets:
- The set of all fruits: {apple, banana, orange, grape, ...}
- The set of even numbers: {2, 4, 6, 8, 10, ...}
- The set of colors in a rainbow: {red, orange, yellow, green, blue, indigo, violet}

MEMBERSHIP means whether something is IN a set or not:
- Apple IS in the set of fruits (we say apple is a "member")
- Car is NOT in the set of fruits

UNION means COMBINING two sets (everything in either set):
- Set A = {cat, dog}  Set B = {fish, dog}
- Union of A and B = {cat, dog, fish}  (We put them all together! No repeats!)
- Think of it like putting two toy boxes together.

INTERSECTION means the OVERLAP (only things in BOTH sets):
- Set A = {cat, dog}  Set B = {fish, dog}
- Intersection of A and B = {dog}  (Only dog is in both!)
- Think of the middle part of a Venn diagram!

SUBSET means one set fits ENTIRELY inside another:
- {cat, dog} is a subset of {cat, dog, fish, bird}
- Every item in the first set is also in the second set
- Think of it like a small box inside a bigger box!

The EMPTY SET {} is a set with NOTHING in it. It is a subset of every set!`,
        questions: [
            {
                q: 'What is a set?',
                choices: ['A type of math problem', 'A collection or group of things', 'A number that is always true', 'A special kind of statement'],
                answer: 1
            },
            {
                q: 'Set A = {apple, banana, cherry}. Is "banana" a member of Set A?',
                choices: ['No', 'Yes', 'Only sometimes', 'We cannot tell'],
                answer: 1
            },
            {
                q: 'Set A = {1, 2, 3} and Set B = {3, 4, 5}. What is the UNION of A and B?',
                choices: ['{3}', '{1, 2, 3, 4, 5}', '{1, 2, 4, 5}', '{3, 3}'],
                answer: 1
            },
            {
                q: 'Set A = {1, 2, 3} and Set B = {3, 4, 5}. What is the INTERSECTION of A and B?',
                choices: ['{1, 2, 3, 4, 5}', '{1, 2, 4, 5}', '{3}', '{}'],
                answer: 2
            },
            {
                q: 'Is {cat, dog} a subset of {cat, dog, fish}?',
                choices: ['No - they are different sets', 'Yes - every item in the first set is in the second', 'Only if we add fish', 'We cannot tell'],
                answer: 1
            },
            {
                q: 'Set A = {red, blue} and Set B = {green, yellow}. What is their intersection?',
                choices: ['{red, blue, green, yellow}', '{red, green}', '{}  (the empty set - nothing in common!)', '{blue, yellow}'],
                answer: 2
            },
            {
                q: 'The empty set {} has how many items?',
                choices: ['One', 'Two', 'Zero', 'Infinity'],
                answer: 2
            },
            {
                q: 'In a Venn diagram, the overlapping middle part represents:',
                choices: ['The union', 'The intersection', 'The empty set', 'Everything outside both sets'],
                answer: 1
            },
            {
                q: 'Set A = {apple, banana}. Set B = {banana, cherry}. Set C = {cherry, date}. What is in the intersection of A and B?',
                choices: ['{apple}', '{cherry}', '{banana}', '{apple, banana, cherry}'],
                answer: 2
            },
            {
                q: 'Is {1, 2, 3} a subset of {1, 2, 3}?',
                choices: ['No - they are the same set, not a subset', 'Yes - every element of the first is in the second', 'Only if we add more numbers', 'That is not allowed'],
                answer: 1
            },
            {
                q: 'Set A = {dog, cat, bird}. Set B = {dog, fish, cat, bird, snake}. What is A in relation to B?',
                choices: ['A is a superset of B', 'A is a subset of B', 'A and B are completely different', 'A is the intersection of B'],
                answer: 1
            },
            {
                q: 'If Set X = {a, b, c} and Set Y = {a, b, c, d, e}, what is the intersection?',
                choices: ['{d, e}', '{a, b, c, d, e}', '{a, b, c}', '{}'],
                answer: 2
            },
            {
                q: 'The union of ANY set with the empty set {} gives you:',
                choices: ['The empty set', 'The original set unchanged', 'A bigger set', 'An error'],
                answer: 1
            },
            {
                q: 'Set A = {1, 2, 3, 4, 5} and Set B = {2, 4, 6, 8}. How many items are in their intersection?',
                choices: ['0', '2  (the numbers 2 and 4)', '5', '9'],
                answer: 1
            }
        ]
    },
    {
        id: 'boolean-algebra',
        title: 'Math with TRUE and FALSE',
        content: `Just like regular math has shortcuts and rules (5 x 1 = 5, or 0 + 7 = 7), logic has shortcuts too! These rules are called BOOLEAN ALGEBRA and they help us simplify complicated logic expressions.

Here are the most useful rules:

IDENTITY RULES (things that don't change anything):
- A AND TRUE = A  (AND-ing with TRUE changes nothing!)
- A OR FALSE = A  (OR-ing with FALSE changes nothing!)

DOMINATION RULES (things that take over):
- A AND FALSE = FALSE  (AND with FALSE always kills it!)
- A OR TRUE = TRUE  (OR with TRUE always wins!)

DOUBLE NEGATION (two negatives cancel out):
- NOT NOT A = A  (flipping twice gets you back!)

IDEMPOTENT RULES (repeating does nothing):
- A AND A = A  (saying it twice doesn't change it!)
- A OR A = A  (same thing here!)

COMPLEMENT RULES (opposites):
- A AND NOT A = FALSE  (something can't be true AND false!)
- A OR NOT A = TRUE  (something is ALWAYS either true or false!)

ABSORPTION (one part swallows the other):
- A OR (A AND B) = A  (if A is true, the rest doesn't matter!)
- A AND (A OR B) = A  (if A is false, the whole thing is false!)

These rules let us take long, messy logic and make it short and clean!`,
        questions: [
            {
                q: 'What does "A AND TRUE" simplify to?',
                choices: ['TRUE', 'FALSE', 'A', 'NOT A'],
                answer: 2
            },
            {
                q: 'What does "A OR FALSE" simplify to?',
                choices: ['FALSE', 'A', 'TRUE', 'NOT A'],
                answer: 1
            },
            {
                q: 'What does "A AND FALSE" simplify to?',
                choices: ['A', 'TRUE', 'FALSE', 'NOT A'],
                answer: 2
            },
            {
                q: 'What does "A OR TRUE" simplify to?',
                choices: ['A', 'TRUE', 'FALSE', 'NOT A'],
                answer: 1
            },
            {
                q: 'What does "NOT NOT A" simplify to?',
                choices: ['NOT A', 'FALSE', 'TRUE', 'A'],
                answer: 3
            },
            {
                q: 'What does "A AND A" simplify to?',
                choices: ['A AND A', 'TRUE', 'A', 'FALSE'],
                answer: 2
            },
            {
                q: 'What does "A AND NOT A" simplify to?',
                choices: ['A', 'TRUE', 'NOT A', 'FALSE'],
                answer: 3
            },
            {
                q: 'What does "A OR NOT A" simplify to?',
                choices: ['A', 'NOT A', 'FALSE', 'TRUE'],
                answer: 3
            },
            {
                q: '"It is raining AND TRUE." What does this simplify to?',
                choices: ['TRUE', '"It is raining"', 'FALSE', '"It is not raining"'],
                answer: 1
            },
            {
                q: '"A OR (A AND B)" simplifies to what? (Absorption rule)',
                choices: ['B', 'A AND B', 'A', 'A OR B'],
                answer: 2
            },
            {
                q: '"A AND (A OR B)" simplifies to what? (Absorption rule)',
                choices: ['A OR B', 'B', 'A AND B', 'A'],
                answer: 3
            },
            {
                q: 'Which rule says "flipping something twice gets you back to the start"?',
                choices: ['Identity', 'Double Negation', 'Domination', 'Complement'],
                answer: 1
            },
            {
                q: '"(P AND TRUE) OR FALSE" simplifies to:',
                choices: ['TRUE', 'FALSE', 'P', 'NOT P'],
                answer: 2
            },
            {
                q: '"X OR X OR X" simplifies to:',
                choices: ['3X', 'TRUE', 'X', 'FALSE'],
                answer: 2
            },
            {
                q: 'Why is Boolean algebra useful?',
                choices: ['It makes logic more complicated', 'It lets us simplify messy logic into shorter expressions', 'It only works on computers', 'It replaces regular math'],
                answer: 1
            }
        ]
    },
    {
        id: 'modal-logic',
        title: 'Possibility & Necessity',
        content: `So far, everything has been TRUE or FALSE. But what about things that COULD be true, or things that MUST be true? Welcome to MODAL LOGIC!

NECESSARY means something MUST be true - there is no way it could be false:
- "2 + 2 = 4" is NECESSARILY true. It is always 4, no matter what!
- "A square has 4 sides" is NECESSARILY true. That is what makes it a square!

POSSIBLE means something COULD be true - it is not guaranteed, but it is not impossible either:
- "It might rain tomorrow" is POSSIBLE. It could happen or it might not.
- "You could roll a 6 on a die" is POSSIBLE. It is not guaranteed, but it can happen.

IMPOSSIBLE means something CANNOT be true - there is no way it could happen:
- "2 + 2 = 7" is IMPOSSIBLE. It will never be true!
- "A circle has corners" is IMPOSSIBLE. Circles are round!

Here is how they connect:
- If something is NECESSARY, it is also POSSIBLE (if it must happen, it certainly could happen!)
- If something is IMPOSSIBLE, it is NOT possible.
- NOT NECESSARY does not mean IMPOSSIBLE! "It will rain tomorrow" is not necessary, but it is not impossible either.

Think of it like this:
- NECESSARY = guaranteed to happen, no exceptions
- POSSIBLE = could happen, not ruled out
- IMPOSSIBLE = can never happen, totally ruled out
- CONTINGENT = could go either way (possible but not necessary)`,
        questions: [
            {
                q: '"2 + 2 = 4." Is this necessary, possible, or impossible?',
                choices: ['Possible but not necessary', 'Necessary - it MUST be true', 'Impossible', 'Contingent'],
                answer: 1
            },
            {
                q: '"It will snow in July in Hawaii." Is this:',
                choices: ['Necessary', 'Impossible - it cannot snow in tropical Hawaii', 'Possible but very unlikely', 'Contingent'],
                answer: 2
            },
            {
                q: '"A triangle has 5 sides." Is this:',
                choices: ['Necessary', 'Possible', 'Impossible - a triangle always has 3 sides', 'Contingent'],
                answer: 2
            },
            {
                q: 'If something is NECESSARY, is it also POSSIBLE?',
                choices: ['No - necessary and possible are opposites', 'Yes - if it must happen then it certainly could happen', 'Only sometimes', 'Only in math'],
                answer: 1
            },
            {
                q: '"I might get a puppy for my birthday." This is:',
                choices: ['Necessary', 'Impossible', 'Possible but not necessary', 'Necessarily false'],
                answer: 2
            },
            {
                q: '"All bachelors are unmarried." Is this:',
                choices: ['Possible but not necessary', 'Necessary - it is true by definition', 'Impossible', 'Contingent'],
                answer: 1
            },
            {
                q: 'What does CONTINGENT mean?',
                choices: ['It must be true', 'It cannot be true', 'It could be true or false - it could go either way', 'It is always false'],
                answer: 2
            },
            {
                q: '"A number is even AND odd at the same time." Is this:',
                choices: ['Necessary', 'Possible', 'Impossible - a number cannot be both', 'Contingent'],
                answer: 2
            },
            {
                q: '"The next coin flip will be heads." Is this:',
                choices: ['Necessary', 'Impossible', 'Possible but not necessary', 'Necessarily true'],
                answer: 2
            },
            {
                q: 'Something is NOT necessary. Does that mean it is impossible?',
                choices: ['Yes - if it is not necessary it cannot happen', 'No - it could still be possible, just not guaranteed', 'Yes - not necessary means false', 'Only in logic'],
                answer: 1
            },
            {
                q: '"If something is impossible, it is not possible." Is this correct?',
                choices: ['No - impossible things can still happen', 'Yes - impossible means it cannot happen, so it is not possible', 'Only sometimes', 'It depends on the situation'],
                answer: 1
            },
            {
                q: '"Water boils at 100 degrees Celsius at sea level." Is this:',
                choices: ['Impossible', 'Contingent', 'Necessary - it is a law of nature under those conditions', 'Possible but unlikely'],
                answer: 2
            },
            {
                q: 'Which statement is NECESSARILY true?',
                choices: ['"The weather is nice today"', '"All circles are round"', '"My favorite color is blue"', '"Tomorrow is Friday"'],
                answer: 1
            },
            {
                q: '"There is a cat on Mars right now." This is:',
                choices: ['Necessary', 'Impossible in principle', 'Possible but extremely unlikely', 'Necessarily true'],
                answer: 2
            }
        ]
    },
    {
        id: 'paradoxes',
        title: 'Mind-Bending Puzzles: Paradoxes',
        content: `What happens when a statement talks about ITSELF? Sometimes really weird things happen! These are called PARADOXES.

THE LIAR'S PARADOX:
"This statement is false."
Think about it: If the statement is TRUE, then what it says must be correct... but it says it is false. So it is false?
But if it is FALSE, then "this statement is false" is wrong, which means the statement is actually true!
It flip-flops forever! TRUE leads to FALSE, which leads to TRUE, which leads to FALSE...

THE BARBER PARADOX:
In a town, a barber shaves everyone who does not shave themselves, and ONLY those people.
Question: Who shaves the barber?
- If the barber shaves himself, then he DOES shave himself, so the barber should NOT shave him (the barber only shaves people who don't shave themselves).
- If the barber does NOT shave himself, then he is someone who doesn't shave himself, so the barber SHOULD shave him!
There is no good answer!

WHY DO PARADOXES MATTER?
Paradoxes are not just fun puzzles - they helped mathematicians discover important things:
- Some statements cannot be simply true or false
- Self-reference (when something refers to itself) can cause problems
- We need careful rules to avoid contradictions

THE PINOCCHIO PARADOX:
"My nose will grow NOW." If Pinocchio says this, what happens? His nose grows only when he lies!

Paradoxes teach us to think carefully about the RULES of logic itself!`,
        questions: [
            {
                q: 'What is a paradox?',
                choices: ['A statement that is always true', 'A statement that is always false', 'A statement that leads to a contradiction or impossible situation', 'A type of math equation'],
                answer: 2
            },
            {
                q: '"This statement is false." If we assume it is TRUE, what happens?',
                choices: ['It stays true', 'It must be false (because it says it is false)', 'Nothing happens', 'It becomes a question'],
                answer: 1
            },
            {
                q: '"This statement is false." If we assume it is FALSE, what happens?',
                choices: ['It stays false', 'It must be true (because saying it is false would be wrong)', 'Nothing happens', 'It disappears'],
                answer: 1
            },
            {
                q: 'In the Barber Paradox, who shaves the barber?',
                choices: ['The barber shaves himself', 'Someone else shaves him', 'There is no consistent answer - that is the paradox!', 'He does not need to shave'],
                answer: 2
            },
            {
                q: 'What causes most paradoxes?',
                choices: ['Bad math', 'Self-reference - when something refers to itself', 'Asking too many questions', 'Using big numbers'],
                answer: 1
            },
            {
                q: '"The next sentence is true. The previous sentence is false." This is:',
                choices: ['Both true', 'Both false', 'A paradox - they contradict each other', 'Just confusing but not a paradox'],
                answer: 2
            },
            {
                q: 'If Pinocchio says "My nose will grow now," what happens?',
                choices: ['His nose grows because he always lies', 'His nose does not grow because he is telling the truth', 'It is a paradox - neither answer works', 'His nose falls off'],
                answer: 2
            },
            {
                q: 'Why are paradoxes important in logic?',
                choices: ['They are just fun games', 'They show us where the rules of logic need to be more careful', 'They prove that logic does not work', 'They are not important at all'],
                answer: 1
            },
            {
                q: '"I always lie." Is this a paradox?',
                choices: ['No - the person is just dishonest', 'Yes - if they always lie, then this statement is a lie, meaning they don\'t always lie', 'No - some people do always lie', 'Only if they are Pinocchio'],
                answer: 1
            },
            {
                q: 'Which of these is a paradox?',
                choices: ['"The sky is blue"', '"2 + 2 = 5"', '"This sentence has five words"', '"The set of all sets that don\'t contain themselves"'],
                answer: 3
            },
            {
                q: 'The Barber Paradox is related to which famous paradox in mathematics?',
                choices: ['The Pinocchio Paradox', 'Russell\'s Paradox about sets', 'The Birthday Paradox', 'The Fermi Paradox'],
                answer: 1
            },
            {
                q: '"Everything I say is wrong." If this statement is right, then:',
                choices: ['Everything else they say is also right', 'The statement itself must be wrong, creating a contradiction', 'They are a good person', 'We should believe them'],
                answer: 1
            },
            {
                q: 'A sign says "IGNORE THIS SIGN." What is paradoxical about it?',
                choices: ['Signs cannot talk', 'To follow the instruction you must read it, but it tells you to ignore it', 'Nothing is paradoxical', 'The sign is too small'],
                answer: 1
            },
            {
                q: 'How did mathematicians respond to paradoxes like Russell\'s Paradox?',
                choices: ['They gave up on math', 'They created more careful rules to prevent contradictions', 'They decided paradoxes are not real', 'They banned self-reference completely'],
                answer: 1
            }
        ]
    },
    // === NEW LESSONS (from Copi/Cohen/McMahon) ===
    {
        id: 'analyzing-arguments',
        title: 'Building Blocks: Premises & Conclusions',
        content: `Every argument has two parts: PREMISES (the reasons) and a CONCLUSION (what you are trying to prove).

Think of it like building blocks:
- PREMISES are the blocks at the bottom - they support everything
- The CONCLUSION is the block on top - it is what the premises hold up

Example:
  Premise: All dogs are animals.
  Premise: Rex is a dog.
  Conclusion: Therefore, Rex is an animal.

How to spot them:
- CONCLUSION WORDS: therefore, so, thus, hence, it follows that
- PREMISE WORDS: because, since, for, given that, as

Not everything with sentences is an argument! A report, a description, or a list of facts is NOT an argument unless one claim is supported by others.

"It is raining and I am wet" = just two facts (NOT an argument)
"It is raining, THEREFORE I am wet" = an argument! (rain supports wetness)`,
        questions: [
            { q: 'In an argument, the CONCLUSION is:', choices: ['The reason given', 'What you are trying to prove', 'A question', 'A feeling'], answer: 1 },
            { q: 'In an argument, PREMISES are:', choices: ['The final answer', 'The reasons that support the conclusion', 'Questions about the topic', 'Opinions only'], answer: 1 },
            { q: '"All cats are animals. Whiskers is a cat. Therefore Whiskers is an animal." What is the conclusion?', choices: ['All cats are animals', 'Whiskers is a cat', 'Whiskers is an animal', 'Cats and animals are the same'], answer: 2 },
            { q: 'Which word signals a CONCLUSION?', choices: ['Because', 'Since', 'Therefore', 'Given that'], answer: 2 },
            { q: 'Which word signals a PREMISE?', choices: ['Therefore', 'So', 'Hence', 'Because'], answer: 3 },
            { q: '"I am tired because I stayed up late." Which is the premise?', choices: ['I am tired', 'I stayed up late', 'Both', 'Neither'], answer: 1 },
            { q: '"It is sunny today. I like pizza." Is this an argument?', choices: ['Yes - two statements', 'No - one does not support the other', 'Yes - both are true', 'Only on sunny days'], answer: 1 },
            { q: '"Since all birds have feathers, and penguins are birds, penguins have feathers." How many premises?', choices: ['One', 'Two', 'Three', 'Zero'], answer: 1 },
            { q: 'A news report listing facts without drawing a conclusion is:', choices: ['A strong argument', 'Not an argument', 'A weak argument', 'A hidden argument'], answer: 1 },
            { q: '"You should wear a coat, for it is very cold outside." The conclusion is:', choices: ['It is very cold outside', 'You should wear a coat', 'Coats are warm', 'It is winter'], answer: 1 },
            { q: 'An argument must have:', choices: ['At least one premise and a conclusion', 'Exactly two premises', 'Only facts', 'A question and answer'], answer: 0 },
            { q: '"Dogs are loyal. Dogs are friendly. Dogs make great pets." The conclusion is most likely:', choices: ['Dogs are loyal', 'Dogs are friendly', 'Dogs make great pets', 'All three are conclusions'], answer: 2 },
            { q: '"Thus, the experiment proves the theory." The word "thus" tells us this is:', choices: ['A premise', 'A conclusion', 'A question', 'A definition'], answer: 1 },
            { q: 'Can a single sentence be an argument?', choices: ['Never', 'Yes, if it contains a premise and conclusion connected by a word like "because"', 'Only if it is very long', 'Only in writing'], answer: 1 }
        ]
    },
    {
        id: 'language-ambiguity',
        title: 'Tricky Words: Language & Ambiguity',
        content: `Words can be TRICKY! Sometimes the same words can mean completely different things. This causes confusion in logic.

AMBIGUITY means a word or sentence has MORE THAN ONE meaning:
- "I saw the man with the telescope" - Who has the telescope? You or the man?
- "Flying planes can be dangerous" - Is flying them dangerous, or are the planes themselves dangerous?

VAGUENESS means a word is not precise enough:
- "She is tall" - How tall? Tall for a 5-year-old or tall for a basketball player?
- "That is a lot of money" - $100? $1,000? $1,000,000?

EQUIVOCATION is when someone uses the same word with TWO different meanings in an argument:
- "A bank is beside a river. I keep money in a bank. Therefore I keep money beside a river." WRONG! Two different meanings of "bank"!

DEFINITIONS help us be precise:
- A good definition tells you EXACTLY what a word means
- It should not be too broad (includes too much) or too narrow (leaves things out)
- "A dog is an animal" is too BROAD - cats are animals too!
- "A dog is a golden retriever" is too NARROW - what about poodles?`,
        questions: [
            { q: '"I saw the man with the telescope." This sentence is:', choices: ['Clear and precise', 'Ambiguous - it has two meanings', 'Vague', 'A definition'], answer: 1 },
            { q: 'What is AMBIGUITY?', choices: ['When a word is too precise', 'When a word has more than one meaning', 'When a word is unknown', 'When a sentence is long'], answer: 1 },
            { q: 'What is VAGUENESS?', choices: ['Having two meanings', 'Being too precise', 'Not being precise enough', 'Using big words'], answer: 2 },
            { q: '"She is young." This is an example of:', choices: ['Ambiguity', 'Vagueness - how young?', 'A definition', 'An argument'], answer: 1 },
            { q: '"A plane is something that flies. A carpenter uses a plane. So a carpenter uses something that flies." This error is called:', choices: ['Ambiguity', 'Vagueness', 'Equivocation', 'A paradox'], answer: 2 },
            { q: '"A dog is a golden retriever." This definition is:', choices: ['Too broad', 'Too narrow - leaves out other dog breeds', 'Perfect', 'Ambiguous'], answer: 1 },
            { q: '"A dog is a living thing." This definition is:', choices: ['Too broad - cats and trees are living things too', 'Too narrow', 'Perfect', 'Vague'], answer: 0 },
            { q: '"Nothing is better than pizza. A sandwich is better than nothing. So a sandwich is better than pizza." What went wrong?', choices: ['The logic is correct', '"Nothing" means two different things (equivocation)', 'Sandwiches are better', 'Pizza is not food'], answer: 1 },
            { q: '"Visiting relatives can be boring." How many meanings does this have?', choices: ['One', 'Two - visiting them OR relatives who visit', 'Three', 'None - it is clear'], answer: 1 },
            { q: 'A good definition should be:', choices: ['As short as possible', 'Neither too broad nor too narrow', 'As long as possible', 'The same as an example'], answer: 1 },
            { q: '"That movie was cool." Is this precise enough for a logical argument?', choices: ['Yes - everyone knows what cool means', 'No - "cool" is vague and means different things', 'Only for action movies', 'Yes - it means the temperature was low'], answer: 1 },
            { q: '"All stars are famous people." Is this true?', choices: ['Yes', 'No - "star" is ambiguous (celestial objects vs celebrities)', 'Only at night', 'Only in Hollywood'], answer: 1 },
            { q: 'To avoid ambiguity in an argument, you should:', choices: ['Use the shortest words possible', 'Define your key terms clearly', 'Use as many words as possible', 'Avoid using any nouns'], answer: 1 }
        ]
    },
    {
        id: 'categorical-syllogisms',
        title: 'All, No, Some: Categorical Syllogisms',
        content: `A CATEGORICAL SYLLOGISM is an argument with exactly two premises and a conclusion, using words like ALL, NO, and SOME.

The four types of categorical statements:
- ALL S are P (Universal Affirmative): "All dogs are animals"
- NO S are P (Universal Negative): "No fish are birds"
- SOME S are P (Particular Affirmative): "Some students are athletes"
- SOME S are not P (Particular Negative): "Some animals are not pets"

A valid syllogism follows rules. Here is a classic one:
  All humans are mortal. (All M are P)
  All Greeks are humans. (All S are M)
  Therefore, all Greeks are mortal. (All S are P)

The MIDDLE TERM (humans/M) connects the two premises but does NOT appear in the conclusion.

INVALID example (the "undistributed middle"):
  All dogs are animals.
  All cats are animals.
  Therefore, all cats are dogs. WRONG!

The middle term "animals" is never used for ALL animals, so it fails to connect properly.

Venn diagrams help us SEE whether a syllogism is valid by drawing circles for each category.`,
        questions: [
            { q: '"All dogs are animals" is which type?', choices: ['Universal Negative', 'Universal Affirmative', 'Particular Affirmative', 'Particular Negative'], answer: 1 },
            { q: '"No fish are mammals" is which type?', choices: ['Universal Affirmative', 'Universal Negative', 'Particular Affirmative', 'Particular Negative'], answer: 1 },
            { q: '"Some birds can swim" is which type?', choices: ['Universal Affirmative', 'Universal Negative', 'Particular Affirmative', 'Particular Negative'], answer: 2 },
            { q: '"Some animals are not pets" is which type?', choices: ['Universal Affirmative', 'Universal Negative', 'Particular Affirmative', 'Particular Negative'], answer: 3 },
            { q: 'A categorical syllogism has how many premises?', choices: ['One', 'Two', 'Three', 'Any number'], answer: 1 },
            { q: '"All M are P. All S are M. Therefore all S are P." This is:', choices: ['Invalid', 'Valid', 'Only sometimes valid', 'A paradox'], answer: 1 },
            { q: 'The MIDDLE TERM in a syllogism:', choices: ['Appears in the conclusion', 'Connects the two premises but not the conclusion', 'Is always the subject', 'Is optional'], answer: 1 },
            { q: '"All dogs are animals. All cats are animals. So all cats are dogs." This is:', choices: ['Valid', 'Invalid - the middle term is undistributed', 'Valid but false', 'A tautology'], answer: 1 },
            { q: '"No reptiles have fur. Dogs have fur. So dogs are not reptiles." Is this valid?', choices: ['No', 'Yes', 'Only for dogs', 'We need more information'], answer: 1 },
            { q: '"Some students are athletes. Some athletes are tall. So some students are tall." Is this valid?', choices: ['Yes - it makes sense', 'No - "some" does not guarantee overlap', 'Only in sports', 'Always valid'], answer: 1 },
            { q: '"All A are B. No B are C. Therefore no A are C." Is this valid?', choices: ['No', 'Yes', 'Only if A exists', 'It depends'], answer: 1 },
            { q: 'Venn diagrams help us with syllogisms by:', choices: ['Making them look pretty', 'Showing visually whether categories overlap correctly', 'Replacing the need for logic', 'Only working with numbers'], answer: 1 },
            { q: '"All heroes are brave. Some firefighters are heroes. Therefore some firefighters are brave." Valid?', choices: ['No', 'Yes', 'Only in emergencies', 'We cannot tell'], answer: 1 },
            { q: 'If "All A are B" is true, what must also be true?', choices: ['"Some A are B"', '"All B are A"', '"No A are B"', '"Some B are not A"'], answer: 0 }
        ]
    },
    {
        id: 'causal-reasoning',
        title: 'Cause or Coincidence?',
        content: `Just because two things happen together does NOT mean one CAUSES the other! This is one of the most important lessons in logic.

CORRELATION means two things tend to happen together:
- Ice cream sales go up AND drowning rates go up in summer
- Does ice cream CAUSE drowning? NO! Both are caused by hot weather!

CAUSATION means one thing actually MAKES another happen:
- Dropping a glass CAUSES it to break
- Pressing a light switch CAUSES the light to turn on

Common mistakes:
POST HOC FALLACY: "After X happened, Y happened, so X caused Y"
- "I wore my lucky socks and we won the game!" Did the socks cause the win? No!
- "A rooster crows before sunrise, so the rooster causes the sun to rise!" Obviously not!

CONFOUNDING VARIABLES: A hidden third thing causes both:
- Kids who eat breakfast do better in school. Does breakfast cause good grades?
- Maybe: families that provide breakfast ALSO provide study support (the hidden cause)

To prove causation you need:
1. The cause comes BEFORE the effect
2. Changing the cause CHANGES the effect
3. No other explanation works better`,
        questions: [
            { q: 'Correlation means:', choices: ['One thing causes another', 'Two things happen together', 'Nothing is related', 'Everything is random'], answer: 1 },
            { q: 'Causation means:', choices: ['Two things are unrelated', 'One thing actually makes another happen', 'Things happen at the same time', 'A coincidence'], answer: 1 },
            { q: '"Ice cream sales and drowning both increase in summer." This is an example of:', choices: ['Causation', 'Correlation without causation', 'Pure coincidence', 'A paradox'], answer: 1 },
            { q: '"I wore my lucky socks and we won!" This is an example of:', choices: ['Good reasoning', 'Post hoc fallacy', 'Causation', 'Science'], answer: 1 },
            { q: 'The POST HOC fallacy is:', choices: ['Assuming something that happened after X was caused by X', 'Proving causation correctly', 'A type of argument', 'Always correct'], answer: 0 },
            { q: 'A CONFOUNDING VARIABLE is:', choices: ['A variable that proves causation', 'A hidden third factor that causes both things', 'The effect in an experiment', 'An unrelated fact'], answer: 1 },
            { q: '"Countries that eat more chocolate win more Nobel Prizes." Does chocolate cause genius?', choices: ['Yes - chocolate is brain food', 'No - wealthy countries have both more chocolate AND more research funding', 'Only dark chocolate', 'We need more data'], answer: 1 },
            { q: 'To prove causation, the cause must come:', choices: ['After the effect', 'Before the effect', 'At the same time', 'It does not matter'], answer: 1 },
            { q: '"A rooster crows, then the sun rises. The rooster causes sunrise." What is wrong?', choices: ['Nothing - roosters do cause sunrise', 'The rooster crowing and sunrise are both caused by the time of day', 'Roosters are not loud enough', 'The sun causes the rooster'], answer: 1 },
            { q: '"Students who read more get better grades." To prove reading CAUSES better grades, what would you need?', choices: ['Just the correlation', 'A controlled experiment where some students read more and others do not', 'Ask the students', 'Nothing - it is obvious'], answer: 1 },
            { q: '"Crime increases when ice cream sales increase." The hidden variable is probably:', choices: ['Ice cream', 'Crime', 'Hot weather (summer)', 'The police'], answer: 2 },
            { q: '"Every time I wash my car, it rains the next day." This is:', choices: ['Causation', 'Probably coincidence or selective memory', 'Proof that car washing causes rain', 'Science'], answer: 1 },
            { q: 'Which is the STRONGEST evidence for causation?', choices: ['Two things happen together once', 'Two things always happen together', 'A controlled experiment shows changing one reliably changes the other', 'Many people believe it'], answer: 2 },
            { q: '"Kids who play video games are more aggressive." A possible confounding variable is:', choices: ['The video games themselves', 'Kids who are already aggressive may prefer violent games', 'The TV screen', 'Nothing - games cause aggression'], answer: 1 }
        ]
    }

];

// --- ELEMENT SYSTEM ---
// Fire > Nature > Ice > Fire, Shadow > Light > Shadow, Arcane is neutral
const ELEMENTS = {
    fire:    { name: 'Fire',    color: '#e74c3c', icon: '\u{1F525}', strong: 'nature', weak: 'ice' },
    ice:     { name: 'Ice',     color: '#5dade2', icon: '\u{2744}\uFE0F', strong: 'fire', weak: 'nature' },
    nature:  { name: 'Nature',  color: '#27ae60', icon: '\u{1F33F}', strong: 'ice', weak: 'fire' },
    shadow:  { name: 'Shadow',  color: '#8e44ad', icon: '\u{1F311}', strong: 'light', weak: 'light' },
    light:   { name: 'Light',   color: '#f5c842', icon: '\u{2728}', strong: 'shadow', weak: 'shadow' },
    arcane:  { name: 'Arcane',  color: '#9b59b6', icon: '\u{1F52E}', strong: null, weak: null },
    earth:   { name: 'Earth',   color: '#a0522d', icon: '\u{1FAA8}', strong: 'electric', weak: 'nature' },
    electric:{ name: 'Electric',color: '#f1c40f', icon: '\u{26A1}', strong: 'ice', weak: 'earth' },
    void:    { name: 'Void',    color: '#1a1a3e', icon: '\u{1F30C}', strong: 'arcane', weak: 'light' },
    water:   { name: 'Water',   color: '#2980b9', icon: '\u{1F4A7}', strong: 'fire', weak: 'electric' }
};

function getElementMultiplier(attackEl, defendEl) {
    const atk = ELEMENTS[attackEl];
    if (!atk) return 1;
    if (atk.strong === defendEl) return 1.5;  // super effective
    if (atk.weak === defendEl) return 0.6;    // not very effective
    return 1;
}

// --- ZORDS (enemies / tameable creatures) ---
// moveType: vertical, fly, roam, slow | attackType: fireball, icebeam, electric, shadow, spread, bomb, laser | speed: movement multiplier
const ENEMIES = [
    // === CAVE ZORDS (0-5) ===
    { name: 'Glitch Goblin',  sprite: '\u{1F47A}', hp: 40, attack: 6,  rubies: 3,  lessonId: 'propositional-basics', catchRate: 0.6,  element: 'arcane',  power: { name: 'Glitch Pulse', damage: 12, element: 'arcane' },   moveType: 'vertical', attackType: 'fireball', speed: 0.8 },
    { name: 'Paradox Bat',    sprite: '\u{1F987}', hp: 50, attack: 8,  rubies: 5,  lessonId: 'truth-tables',         catchRate: 0.5,  element: 'shadow',  power: { name: 'Echo Screech', damage: 15, element: 'shadow' },   moveType: 'fly', attackType: 'shadow', speed: 1.2 },
    { name: 'Fallacy Fox',    sprite: '\u{1F98A}', hp: 60, attack: 10, rubies: 7,  lessonId: 'implication',          catchRate: 0.4,  element: 'fire',    power: { name: 'Trick Flame', damage: 18, element: 'fire' },     moveType: 'roam', attackType: 'bite', speed: 1.5 },
    { name: 'Cave Slug',      sprite: '\u{1F40C}', hp: 25, attack: 4,  rubies: 2,  lessonId: 'propositional-basics', catchRate: 0.8,  element: 'earth',   power: { name: 'Slime Shield', damage: 8, element: 'earth' },    moveType: 'slow', attackType: 'bomb', speed: 0.3 },
    { name: 'Crystal Spider', sprite: '\u{1F577}\uFE0F', hp: 35, attack: 7,  rubies: 4,  lessonId: 'truth-tables',  catchRate: 0.55, element: 'light',   power: { name: 'Prism Web', damage: 14, element: 'light' },      moveType: 'roam', attackType: 'spread', speed: 1.0 },
    { name: 'Fang Bat',      sprite: '\u{1F987}', hp: 45, attack: 9,  rubies: 5,  lessonId: 'propositional-basics', catchRate: 0.5,  element: 'shadow',  power: { name: 'Venom Bite', damage: 16, element: 'shadow' },    moveType: 'fly', attackType: 'bite', speed: 1.8 },
    // === FOREST ZORDS (6-12) ===
    { name: 'Riddle Wraith',  sprite: '\u{1F47B}', hp: 75, attack: 12, rubies: 10, lessonId: 'equivalence',          catchRate: 0.3,  element: 'shadow',  power: { name: 'Mind Warp', damage: 22, element: 'shadow' },     moveType: 'fly', attackType: 'shadow', speed: 1.0 },
    { name: 'Logic Lord',     sprite: '\u{1F432}', hp: 100,attack: 15, rubies: 20, lessonId: 'valid-reasoning',      catchRate: 0.1,  element: 'arcane',  power: { name: 'Proof Strike', damage: 30, element: 'arcane' },   moveType: 'roam', attackType: 'laser', speed: 1.2, escapeRate: 0.4 },
    { name: 'Thorn Sprite',   sprite: '\u{1F33F}', hp: 55, attack: 9,  rubies: 6,  lessonId: 'implication',          catchRate: 0.5,  element: 'nature',  power: { name: 'Vine Lash', damage: 16, element: 'nature' },     moveType: 'vertical', attackType: 'spread', speed: 0.7 },
    { name: 'Moss Troll',     sprite: '\u{1F9CC}', hp: 80, attack: 11, rubies: 8,  lessonId: 'equivalence',          catchRate: 0.35, element: 'nature',  power: { name: 'Root Slam', damage: 20, element: 'nature' },     moveType: 'slow', attackType: 'bomb', speed: 0.5 },
    { name: 'Ember Wisp',     sprite: '\u{1FA94}', hp: 45, attack: 8,  rubies: 5,  lessonId: 'propositional-basics', catchRate: 0.6,  element: 'fire',    power: { name: 'Spark Burst', damage: 14, element: 'fire' },     moveType: 'fly', attackType: 'fireball', speed: 1.4 },
    { name: 'Shadow Lynx',    sprite: '\u{1F408}', hp: 65, attack: 13, rubies: 9,  lessonId: 'truth-tables',         catchRate: 0.3,  element: 'shadow',  power: { name: 'Dark Pounce', damage: 24, element: 'shadow' },   moveType: 'roam', attackType: 'bite', speed: 2.0 },
    { name: 'Wind Hawk',      sprite: '\u{1F985}', hp: 50, attack: 10, rubies: 7,  lessonId: 'implication',          catchRate: 0.45, element: 'electric',power: { name: 'Gale Bolt', damage: 18, element: 'electric' },    moveType: 'fly', attackType: 'electric', speed: 1.6 },
    // === TEMPLE FLOOR 1-2 (13-16) ===
    { name: 'Stone Sentinel', sprite: '\u{1F5FF}', hp: 70, attack: 10, rubies: 8,  lessonId: 'propositional-basics', catchRate: 0.35, element: 'earth',   power: { name: 'Boulder Crush', damage: 20, element: 'earth' },  moveType: 'slow', attackType: 'bomb', speed: 0.4 },
    { name: 'Rune Beetle',    sprite: '\u{1FAB2}', hp: 55, attack: 9,  rubies: 7,  lessonId: 'truth-tables',         catchRate: 0.5,  element: 'arcane',  power: { name: 'Rune Blast', damage: 16, element: 'arcane' },    moveType: 'roam', attackType: 'fireball', speed: 1.1 },
    { name: 'Shadow Negator', sprite: '\u{1F311}', hp: 80, attack: 12, rubies: 10, lessonId: 'truth-tables',         catchRate: 0.3,  element: 'shadow',  power: { name: 'Negate Force', damage: 22, element: 'shadow' },  moveType: 'fly', attackType: 'shadow', speed: 0.9 },
    { name: 'Gloom Moth',     sprite: '\u{1FAB3}', hp: 45, attack: 8,  rubies: 6,  lessonId: 'propositional-basics', catchRate: 0.55, element: 'shadow',  power: { name: 'Dust Cloud', damage: 14, element: 'shadow' },    moveType: 'fly', attackType: 'spread', speed: 1.3 },
    // === TEMPLE FLOOR 3-4 (17-20) ===
    { name: 'Ink Phantom',    sprite: '\u{1F4D6}', hp: 85, attack: 11, rubies: 10, lessonId: 'implication',          catchRate: 0.3,  element: 'arcane',  power: { name: 'Ink Torrent', damage: 20, element: 'arcane' },   moveType: 'fly', attackType: 'spread', speed: 1.0 },
    { name: 'Page Golem',     sprite: '\u{1F4DA}', hp: 90, attack: 13, rubies: 12, lessonId: 'truth-tables',         catchRate: 0.25, element: 'earth',   power: { name: 'Paper Storm', damage: 24, element: 'earth' },    moveType: 'slow', attackType: 'bomb', speed: 0.6 },
    { name: 'Frost Construct',sprite: '\u{2744}\uFE0F', hp: 95, attack: 14, rubies: 12, lessonId: 'equivalence',     catchRate: 0.25, element: 'ice',     power: { name: 'Blizzard', damage: 26, element: 'ice' },         moveType: 'vertical', attackType: 'icebeam', speed: 0.8 },
    { name: 'Ice Wraith',     sprite: '\u{1F9CA}', hp: 85, attack: 13, rubies: 11, lessonId: 'implication',          catchRate: 0.3,  element: 'ice',     power: { name: 'Frost Bite', damage: 22, element: 'ice' },       moveType: 'fly', attackType: 'icebeam', speed: 1.1 },
    // === TEMPLE FLOOR 5-6 (21-26) ===
    { name: 'Magma Beast',    sprite: '\u{1F525}', hp: 110,attack: 16, rubies: 15, lessonId: 'valid-reasoning',      catchRate: 0.2,  element: 'fire',    power: { name: 'Eruption', damage: 30, element: 'fire' },       moveType: 'roam', attackType: 'spread', speed: 1.0 },
    { name: 'Lava Serpent',   sprite: '\u{1F40D}', hp: 100,attack: 15, rubies: 14, lessonId: 'equivalence',          catchRate: 0.25, element: 'fire',    power: { name: 'Magma Coil', damage: 28, element: 'fire' },     moveType: 'roam', attackType: 'fireball', speed: 1.3 },
    { name: 'Cinder Scorpion',sprite: '\u{1F982}', hp: 90, attack: 14, rubies: 12, lessonId: 'implication',          catchRate: 0.3,  element: 'fire',    power: { name: 'Ember Sting', damage: 24, element: 'fire' },    moveType: 'roam', attackType: 'electric', speed: 1.5 },
    { name: 'Void Walker',    sprite: '\u{1F573}\uFE0F', hp: 120,attack: 17, rubies: 18, lessonId: 'valid-reasoning',catchRate: 0.15, element: 'void',    power: { name: 'Rift Tear', damage: 32, element: 'void' },      moveType: 'fly', attackType: 'laser', speed: 0.8 },
    { name: 'Null Entity',    sprite: '\u{1F47E}', hp: 115,attack: 16, rubies: 16, lessonId: 'equivalence',          catchRate: 0.2,  element: 'void',    power: { name: 'Null Wave', damage: 28, element: 'void' },      moveType: 'fly', attackType: 'shadow', speed: 1.0 },
    { name: 'Phase Jellyfish', sprite: '\u{1FABC}', hp: 70, attack: 12, rubies: 10, lessonId: 'truth-tables',        catchRate: 0.35, element: 'electric',power: { name: 'Phase Shock', damage: 20, element: 'electric' },  moveType: 'fly', attackType: 'electric', speed: 0.7 },
    // === TEMPLE FLOOR 7 (27-28) ===
    { name: 'Temple Guardian',sprite: '\u{1F916}', hp: 130,attack: 18, rubies: 20, lessonId: 'valid-reasoning',      catchRate: 0.1,  element: 'light',   power: { name: 'Holy Smite', damage: 34, element: 'light' },    moveType: 'roam', attackType: 'laser', speed: 1.2 },
    { name: 'Prismatic Drake',sprite: '\u{1F409}', hp: 140,attack: 19, rubies: 22, lessonId: 'equivalence',          catchRate: 0.08, element: 'light',   power: { name: 'Prisma Beam', damage: 36, element: 'light' },   moveType: 'fly', attackType: 'laser', speed: 1.5 },
    // === BOSSES (uncatchable) (29) ===
    { name: 'Arch-Logician Zephyr', sprite: '\u{1F9D9}\u200D\u2642\uFE0F', hp: 200, attack: 22, rubies: 50, lessonId: 'valid-reasoning', catchRate: 0, element: 'arcane', power: { name: 'Axiom Annihilation', damage: 45, element: 'arcane' }, moveType: 'fly', attackType: 'laser', speed: 1.8, escapeRate: 0.15 },
    // === BEACH ZORDS (30-35) ===
    { name: 'Tide Crab',      sprite: '\u{1F980}', hp: 45, attack: 7,  rubies: 4,  lessonId: 'propositional-basics', catchRate: 0.6,  element: 'water',   power: { name: 'Pinch Tide', damage: 12, element: 'water' },     moveType: 'roam', attackType: 'bite', speed: 0.8 },
    { name: 'Sand Serpent',   sprite: '\u{1F40D}', hp: 60, attack: 9,  rubies: 6,  lessonId: 'truth-tables',         catchRate: 0.45, element: 'earth',   power: { name: 'Sand Blast', damage: 16, element: 'earth' },     moveType: 'roam', attackType: 'spread', speed: 1.2 },
    { name: 'Coral Sprite',   sprite: '\u{1FAB8}', hp: 50, attack: 8,  rubies: 5,  lessonId: 'implication',          catchRate: 0.5,  element: 'water',   power: { name: 'Reef Pulse', damage: 14, element: 'water' },     moveType: 'vertical', attackType: 'fireball', speed: 0.9 },
    { name: 'Gull Phantom',   sprite: '\u{1F426}', hp: 40, attack: 7,  rubies: 4,  lessonId: 'propositional-basics', catchRate: 0.55, element: 'electric',power: { name: 'Squall Dive', damage: 13, element: 'electric' },  moveType: 'fly', attackType: 'shadow', speed: 1.6 },
    { name: 'Jellyfish Drift',sprite: '\u{1FABC}', hp: 55, attack: 10, rubies: 7,  lessonId: 'equivalence',          catchRate: 0.4,  element: 'electric',power: { name: 'Shock Sting', damage: 18, element: 'electric' },  moveType: 'fly', attackType: 'electric', speed: 0.7 },
    { name: 'Shell Golem',    sprite: '\u{1F41A}', hp: 80, attack: 11, rubies: 8,  lessonId: 'truth-tables',         catchRate: 0.3,  element: 'earth',   power: { name: 'Shell Slam', damage: 20, element: 'earth' },     moveType: 'slow', attackType: 'bomb', speed: 0.4 },
    // === MOUNTAIN ZORDS (36-41) ===
    { name: 'Frost Wolf',     sprite: '\u{1F43A}', hp: 70, attack: 12, rubies: 8,  lessonId: 'implication',          catchRate: 0.35, element: 'ice',     power: { name: 'Howling Blizzard', damage: 20, element: 'ice' },  moveType: 'roam', attackType: 'icebeam', speed: 1.4 },
    { name: 'Boulder Beetle', sprite: '\u{1FAB2}', hp: 90, attack: 10, rubies: 7,  lessonId: 'truth-tables',         catchRate: 0.4,  element: 'earth',   power: { name: 'Rock Roll', damage: 18, element: 'earth' },      moveType: 'slow', attackType: 'bomb', speed: 0.5 },
    { name: 'Peak Eagle',     sprite: '\u{1F985}', hp: 55, attack: 11, rubies: 7,  lessonId: 'equivalence',          catchRate: 0.4,  element: 'electric',power: { name: 'Storm Talon', damage: 19, element: 'electric' },  moveType: 'fly', attackType: 'electric', speed: 1.8 },
    { name: 'Snow Wraith',    sprite: '\u{1F47B}', hp: 65, attack: 13, rubies: 9,  lessonId: 'valid-reasoning',      catchRate: 0.3,  element: 'ice',     power: { name: 'Frost Wail', damage: 22, element: 'ice' },       moveType: 'fly', attackType: 'shadow', speed: 1.0 },
    { name: 'Iron Ram',       sprite: '\u{1F40F}', hp: 95, attack: 14, rubies: 10, lessonId: 'propositional-basics', catchRate: 0.25, element: 'earth',   power: { name: 'Horn Charge', damage: 24, element: 'earth' },    moveType: 'roam', attackType: 'bite', speed: 1.2 },
    { name: 'Crystal Yeti',   sprite: '\u{1F9CC}', hp: 110,attack: 15, rubies: 12, lessonId: 'equivalence',          catchRate: 0.2,  element: 'ice',     power: { name: 'Avalanche', damage: 28, element: 'ice' },        moveType: 'slow', attackType: 'spread', speed: 0.6 },
    // === PEAK CLIMB ZORDS (42-49) ===
    { name: 'Granite Hound',  sprite: '\u{1F43A}', hp: 80, attack: 13, rubies: 9,  lessonId: 'propositional-basics', catchRate: 0.35, element: 'earth',   power: { name: 'Stone Fang', damage: 22, element: 'earth' },     moveType: 'roam', attackType: 'bite', speed: 1.3 },
    { name: 'Gale Hawk',      sprite: '\u{1F985}', hp: 60, attack: 12, rubies: 8,  lessonId: 'truth-tables',         catchRate: 0.4,  element: 'electric',power: { name: 'Wind Slash', damage: 20, element: 'electric' },   moveType: 'fly', attackType: 'electric', speed: 1.8 },
    { name: 'Rime Spider',    sprite: '\u{1F577}\uFE0F', hp: 75, attack: 14, rubies: 10, lessonId: 'implication',    catchRate: 0.3,  element: 'ice',     power: { name: 'Ice Web', damage: 24, element: 'ice' },          moveType: 'roam', attackType: 'icebeam', speed: 1.0 },
    { name: 'Blizzard Wraith',sprite: '\u{1F47B}', hp: 90, attack: 15, rubies: 12, lessonId: 'equivalence',          catchRate: 0.25, element: 'ice',     power: { name: 'Whiteout', damage: 26, element: 'ice' },         moveType: 'fly', attackType: 'shadow', speed: 0.9 },
    { name: 'Magma Mole',     sprite: '\u{1F9AB}', hp: 85, attack: 14, rubies: 11, lessonId: 'truth-tables',         catchRate: 0.3,  element: 'fire',    power: { name: 'Lava Dig', damage: 24, element: 'fire' },        moveType: 'slow', attackType: 'bomb', speed: 0.6 },
    { name: 'Storm Condor',   sprite: '\u{1F985}', hp: 100,attack: 16, rubies: 14, lessonId: 'valid-reasoning',      catchRate: 0.2,  element: 'electric',power: { name: 'Thunder Dive', damage: 28, element: 'electric' },moveType: 'fly', attackType: 'laser', speed: 1.6 },
    { name: 'Obsidian Golem', sprite: '\u{1F5FF}', hp: 130,attack: 17, rubies: 16, lessonId: 'equivalence',          catchRate: 0.15, element: 'earth',   power: { name: 'Tectonic Slam', damage: 30, element: 'earth' },  moveType: 'slow', attackType: 'bomb', speed: 0.5 },
    // === PEAK BOSS (49) ===
    { name: 'Titan Frostclaw', sprite: '\u{1F409}', hp: 250, attack: 24, rubies: 60, lessonId: 'valid-reasoning', catchRate: 0, element: 'ice', power: { name: 'Glacial Annihilation', damage: 50, element: 'ice' }, moveType: 'fly', attackType: 'laser', speed: 1.6, escapeRate: 0.1 },
    // === ISLAND ZORDS (50-55) ===
    { name: 'Coconut Crab',   sprite: '\u{1F980}', hp: 55, attack: 9,  rubies: 6,  lessonId: 'propositional-basics', catchRate: 0.55, element: 'earth',   power: { name: 'Shell Crush', damage: 16, element: 'earth' },     moveType: 'roam', attackType: 'bite', speed: 0.7 },
    { name: 'Reef Serpent',   sprite: '\u{1F40D}', hp: 65, attack: 11, rubies: 8,  lessonId: 'truth-tables',         catchRate: 0.45, element: 'water',   power: { name: 'Tidal Fang', damage: 20, element: 'water' },      moveType: 'roam', attackType: 'spread', speed: 1.2 },
    { name: 'Tropic Parrot',  sprite: '\u{1F99C}', hp: 45, attack: 10, rubies: 7,  lessonId: 'implication',          catchRate: 0.5,  element: 'electric',power: { name: 'Squawk Bolt', damage: 18, element: 'electric' },  moveType: 'fly', attackType: 'electric', speed: 1.6 },
    { name: 'Lava Turtle',    sprite: '\u{1F422}', hp: 85, attack: 12, rubies: 10, lessonId: 'equivalence',          catchRate: 0.35, element: 'fire',    power: { name: 'Magma Shell', damage: 22, element: 'fire' },      moveType: 'slow', attackType: 'fireball', speed: 0.4 },
    { name: 'Tiki Spirit',    sprite: '\u{1F3AD}', hp: 70, attack: 13, rubies: 9,  lessonId: 'valid-reasoning',      catchRate: 0.4,  element: 'arcane',  power: { name: 'Tribal Hex', damage: 24, element: 'arcane' },     moveType: 'fly', attackType: 'shadow', speed: 1.0 },
    { name: 'Storm Manta',    sprite: '\u{1F41F}', hp: 95, attack: 14, rubies: 12, lessonId: 'predicate-logic',      catchRate: 0.3,  element: 'water',   power: { name: 'Tempest Wave', damage: 26, element: 'water' },    moveType: 'fly', attackType: 'spread', speed: 1.4 }
];

// --- NPCs ---
const NPCS = [
    {
        name: 'Elder Tautology', sprite: '\u{1F9D3}',
        dialogue: [
            'Welcome to Logic Land, traveler! Here, truth and reason are your greatest weapons.',
            'Remember: a statement is either TRUE or FALSE. There is no in-between in classical logic!',
            'If you want to defeat the Logic Lord, you must master all five lessons. Study hard!'
        ]
    },
    {
        name: 'Merchant Mira', sprite: '\u{1F9D5}',
        dialogue: [
            'Looking to buy something? Head to the store!',
            'I heard the Paradox Bat drops lots of rubies if you can beat its quiz.',
            'Building a home in Logic Land? You will need wood, stone, and nails from the store.'
        ]
    },
    {
        name: 'Scout Axiom', sprite: '\u{1F575}\uFE0F',
        dialogue: [
            'I have been exploring the caves nearby. There are enemies lurking in every corner!',
            'Before each battle, you will need to study a logic lesson and answer questions about it.',
            'The harder the enemy, the more rubies you earn. But the quizzes get tougher too!'
        ]
    },
    {
        name: 'Al-Muṣawwir', sprite: '\u{1F477}',
        dialogue: [
            'Ah, a fellow builder! Once you have enough materials, come talk to me about construction.',
            'A small cabin needs 5 wood and 3 stone. A workshop needs even more!',
            'Rubies are nice, but materials are what build civilizations!'
        ]
    },
    {
        name: 'ZordTamer Kira', sprite: '\u{1F9D1}\u200D\u{1F3A4}',
        isZordTamer: true,
        dialogue: [
            'Welcome, young tamer! Zords are the creatures that roam these lands. With a ZordCage, you can tame them!',
            'Weaken a Zord in battle, then press C to throw a ZordCage. The weaker it is, the easier to catch!',
            'I can sell you ZordCages and heal your Zords. Press Z anytime to see your ZordList!',
            'Some Zords are very rare. The Prismatic Drake in the temple is nearly impossible to catch!',
            'Collect them all and become the greatest ZordTamer in Logic Land!'
        ]
    },
    {
        name: 'Challenge Master Rho', sprite: '\u{1F3C6}',
        isChallengeMaster: true,
        dialogue: [
            'I am the Challenge Master! Think you know your logic? Prove it!',
            'In Challenge Mode, you answer question after question. Build up your multiplier by getting streaks!',
            'But be careful — three wrong answers and it is OVER. Bank your points as rubies when you quit!',
            'The longer you last, the better your badge. Can you earn the LEGENDARY badge?'
        ]
    },
    {
        name: 'Captain Coral', sprite: '\u{1F9D4}',
        dialogue: [
            'Ahoy! Welcome to Coral Cove Beach! The sea breeze clears the mind for logical thinking.',
            'Watch out for the Tide Crabs — they pinch hard! And the Shell Golems are tough as barnacles.',
            'The dock over there is great for fishing. Bigger fish swim in the ocean than the town pond!',
            'If you see a Jellyfish Drift, be careful of its Shock Sting. Electric attacks hurt!'
        ]
    },
    {
        name: 'Ranger Flint', sprite: '\u{1F9D1}\u200D\u{1F3ED}',
        dialogue: [
            'Welcome to Iron Peak Mountains! The air is thin up here, but the views are worth it.',
            'The Crystal Yeti is the mightiest creature in these peaks. Few have caught one!',
            'Frost Wolves hunt in the snowfields. They are fast and hit hard with ice attacks.',
            'There is a small alpine lake deeper in — good for fishing if you have a pole.'
        ]
    },
    {
        name: 'Ferry Captain Finn', sprite: '\u{26F5}',
        isFerry: true,
        dialogue: [
            'Ahoy! I sail the ferry to the mysterious island across the sea!',
            'The island has creatures you will not find anywhere else on the mainland.',
            'Some say a Storm Manta lurks in the deep waters around the island. Very rare!',
            'The island folk are friendly. They have their own store and fishing spots.'
        ]
    },
    {
        name: 'Island Elder Kai', sprite: '\u{1F9D3}',
        dialogue: [
            'Welcome to our island, traveler! Few from the mainland find their way here.',
            'The creatures here are unique — Coconut Crabs, Reef Serpents, and the legendary Storm Manta.',
            'Our Tiki Spirits guard ancient knowledge. Defeat them to learn the deepest logic!',
            'The ferry dock is to the north if you wish to return to the beach.'
        ]
    }
];

// --- STORE ITEMS ---
const STORE_ITEMS = [
    // Equipment
    { id: 'potion', name: 'Health Potion', desc: 'Restores 30 HP', price: 40, icon: '\u{1F9EA}', stock: 10, cat: 'equip' },
    { id: 'shield', name: 'Wooden Shield', desc: '+3 Def, block in battle (Shift)', price: 80, icon: '\u{1F6E1}\uFE0F', stock: 1, cat: 'equip' },
    { id: 'sword', name: 'Iron Sword', desc: '+5 Atk, faster slash in battle', price: 100, icon: '\u{2694}\uFE0F', stock: 1, cat: 'equip' },
    { id: 'staff', name: 'Magic Staff', desc: 'Shoot fireballs in battle!', price: 150, icon: '\u{1FA84}', stock: 1, cat: 'equip' },
    { id: 'fishpole', name: 'Fishing Pole', desc: 'Fish at the lake! Eat or sell fish.', price: 60, icon: '\u{1F3A3}', stock: 1, cat: 'equip' },
    // Building Materials
    { id: 'wood', name: 'Wood Planks', desc: 'Basic building material', price: 20, icon: '\u{1FAB5}', stock: 20, cat: 'build' },
    { id: 'stone', name: 'Stone Blocks', desc: 'Sturdy building material', price: 30, icon: '\u{1FAA8}', stock: 15, cat: 'build' },
    { id: 'nails', name: 'Iron Nails', desc: 'Holds everything together', price: 10, icon: '\u{1F529}', stock: 25, cat: 'build' },
    { id: 'glass', name: 'Glass Panes', desc: 'For windows', price: 30, icon: '\u{1FA9F}', stock: 10, cat: 'build' },
    { id: 'rope', name: 'Rope', desc: 'Useful for building', price: 20, icon: '\u{1FAA2}', stock: 8, cat: 'build' },
    // Island-exclusive (Frugalway)
    { id: 'islandbar', name: 'Island Bar', desc: 'Sweet snack, restores 25 HP', price: 10, icon: '\u{1F36B}', stock: 20, cat: 'equip', location: 'island' },
    { id: 'coconut', name: 'Coconut Water', desc: 'Refreshing! Restores 15 HP', price: 5, icon: '\u{1F965}', stock: 30, cat: 'equip', location: 'island' },
    { id: 'tropiccharm', name: 'Tropic Charm', desc: '+10% catch rate for island Zords', price: 50, icon: '\u{1F3B0}', stock: 3, cat: 'equip', location: 'island' },
    { id: 'palmwood', name: 'Palm Wood', desc: 'Lightweight island timber', price: 15, icon: '\u{1F334}', stock: 15, cat: 'build', location: 'island' }
];

// Track remaining merchant stock
const merchantStock = {};
STORE_ITEMS.forEach(item => { merchantStock[item.id] = item.stock; });

// --- FISH TYPES ---
// Fish types - rarity shifts with experience (more catches = better fish)
// hp < 0 means eating it hurts you
const FISH_TYPES = [
    // Pond/lake fish (default)
    { id: 'milfoil',   name: 'Milfoil',       icon: '\u{1FAB4}', rarity: 0.15, sellPrice: 0,   hp: -5,  desc: 'Gross weed. Eat and get gas.', water: 'pond' },
    { id: 'boot',      name: 'Old Boot',       icon: '\u{1F462}', rarity: 0.10, sellPrice: 0,   hp: -10, desc: 'A soggy boot. Eat and get sick.', water: 'pond' },
    { id: 'pikeminnow',name: 'Pike Minnow',    icon: '\u{1F41F}', rarity: 0.30, sellPrice: 5,   hp: 8,   desc: 'Tiny fish. Not worth much.', water: 'pond' },
    { id: 'bass',      name: 'Bass',           icon: '\u{1F41F}', rarity: 0.20, sellPrice: 25,  hp: 20,  desc: 'Medium catch. Decent meal.', water: 'pond' },
    { id: 'trout',     name: 'Trout',          icon: '\u{1F41F}', rarity: 0.12, sellPrice: 50,  hp: 35,  desc: 'Good size. Tasty and valuable.', water: 'pond' },
    { id: 'kokanee',   name: 'Kokanee',        icon: '\u{1F420}', rarity: 0.05, sellPrice: 120, hp: 60,  desc: 'Large and prized. Very valuable!', water: 'pond' },
    // Ocean fish (beach)
    { id: 'seaweed',   name: 'Seaweed',        icon: '\u{1FAB4}', rarity: 0.15, sellPrice: 2,   hp: 3,   desc: 'Salty seaweed. Barely edible.', water: 'ocean' },
    { id: 'perch',     name: 'Perch',          icon: '\u{1F41F}', rarity: 0.25, sellPrice: 10,  hp: 12,  desc: 'Small ocean fish. Common catch.', water: 'ocean' },
    { id: 'rockfish',  name: 'Rockfish',       icon: '\u{1F41F}', rarity: 0.20, sellPrice: 40,  hp: 25,  desc: 'A solid catch from the rocks.', water: 'ocean' },
    { id: 'flounder',  name: 'Flounder',       icon: '\u{1F41F}', rarity: 0.15, sellPrice: 45,  hp: 28,  desc: 'Flatfish. Good eating.', water: 'ocean' },
    { id: 'chinook',   name: 'Chinook Salmon', icon: '\u{1F420}', rarity: 0.08, sellPrice: 100, hp: 50,  desc: 'King of salmon! Highly prized.', water: 'ocean' },
    { id: 'halibut',   name: 'Halibut',        icon: '\u{1F420}', rarity: 0.05, sellPrice: 150, hp: 65,  desc: 'Massive flatfish. Incredible value!', water: 'ocean' },
    // Mountain lake fish
    { id: 'algae',     name: 'Alpine Algae',   icon: '\u{1FAB4}', rarity: 0.12, sellPrice: 0,   hp: -3,  desc: 'Cold slimy algae. Unpleasant.', water: 'mountain' },
    { id: 'mtn_trout', name: 'Mountain Trout', icon: '\u{1F41F}', rarity: 0.30, sellPrice: 30,  hp: 22,  desc: 'Cold water trout. Fresh and clean.', water: 'mountain' },
    { id: 'char',      name: 'Arctic Char',    icon: '\u{1F420}', rarity: 0.10, sellPrice: 80,  hp: 45,  desc: 'Rare mountain fish. Excellent!', water: 'mountain' }
];

// --- WEAPON DEFINITIONS (for battle) ---
const WEAPONS = {
    shovel:  { name: 'Shovel',      range: 40, speed: 0.6, damage: 1.0, color: '#aaa',    type: 'melee' },
    sword:   { name: 'Iron Sword',  range: 55, speed: 1.0, damage: 1.5, color: '#c0c0c0', type: 'melee' },
    staff:   { name: 'Magic Staff', range: 0,  speed: 0.8, damage: 1.2, color: '#e879f9', type: 'ranged' }
};

// --- BUILD RECIPES ---
const BUILD_RECIPES = [
    { id: 'cabin', name: 'Small Cabin', desc: 'A cozy place to rest', requires: { wood: 5, stone: 3, nails: 4 }, sprite: '\u{1F3E0}' },
    { id: 'workshop', name: 'Workshop', desc: 'Craft better equipment', requires: { wood: 8, stone: 5, nails: 6, glass: 2 }, sprite: '\u{1F3ED}' },
    { id: 'watchtower', name: 'Watchtower', desc: 'See enemies from afar', requires: { wood: 10, stone: 8, nails: 5, rope: 3 }, sprite: '\u{1F3F0}' },
    { id: 'cart', name: 'Wooden Cart', desc: 'A vehicle for traveling', requires: { wood: 6, nails: 4, rope: 2 }, sprite: '\u{1F6D2}' }
];

// ============================================================
// UNIVERSAL CANVAS SCALING
// ============================================================
// Scales a canvas of internal resolution (iw x ih) to fit the viewport
// while maintaining aspect ratio and pixel-perfect rendering
function scaleCanvasToFit(canvas, iw, ih) {
    canvas.width = iw;
    canvas.height = ih;
    canvas.classList.add('pixel-canvas');

    function resize() {
        const vw = window.innerWidth;
        const vh = window.innerHeight;
        const scale = Math.min(vw / iw, vh / ih);
        canvas.style.width = Math.floor(iw * scale) + 'px';
        canvas.style.height = Math.floor(ih * scale) + 'px';
    }
    resize();
    window.addEventListener('resize', resize);
    return resize;
}

// Standard game resolution (SNES-like)
const GAME_W = 512, GAME_H = 448;

// ============================================================
// TITLE SCREEN RENDERER (pixel-art canvas)
// ============================================================
(function initTitleScreen() {
    const tc = document.getElementById('title-canvas');
    if (!tc) return;
    const c = tc.getContext('2d');
    // Draw at 256x224 internally, canvas is 512x448, CSS fills viewport
    const W = 256, H = 224;
    tc.width = 512;
    tc.height = 448;
    c.scale(2, 2); // everything drawn at 2x

    // Pre-generate terrain
    const mountains = [];
    for (let i = 0; i < 3; i++) {
        const pts = [];
        for (let x = 0; x <= W; x += 4) {
            pts.push(80 + i * 20 + Math.sin(x * 0.02 + i * 2) * 15 + Math.sin(x * 0.05 + i) * 8);
        }
        mountains.push(pts);
    }

    // Stars
    const stars = [];
    for (let i = 0; i < 40; i++) {
        stars.push({ x: Math.random() * W, y: Math.random() * 80, brightness: 0.3 + Math.random() * 0.7, speed: 0.5 + Math.random() * 2 });
    }

    // Waterfall particles
    const waterDrops = [];
    for (let i = 0; i < 30; i++) {
        waterDrops.push({ x: W / 2 - 8 + Math.random() * 16, y: Math.random() * 80, speed: 0.5 + Math.random() * 1.5 });
    }

    // Torch flames (on cliff edges)
    const torches = [
        { x: 50, y: 100 }, { x: 206, y: 100 },
        { x: 30, y: 140 }, { x: 226, y: 140 }
    ];

    // Rat that sneaks across every 15 seconds
    const rat = {
        x: -20, y: H - 12,
        phase: 'waiting',
        timer: 0,
        flipX: false,
        legFrame: 0
    };

    const cat = {
        x: -30, y: H - 14,
        phase: 'waiting',  // waiting -> chasing -> looking -> meowing -> resuming -> waiting
        timer: 0,
        legFrame: 0,
        meowTimer: 0
    };

    // Bats that flutter around every 30 seconds
    const bats = [];
    for (let i = 0; i < 3; i++) {
        bats.push({
            x: -30 - i * 20, y: 30 + i * 15,
            vx: 0, vy: 0,
            wingFrame: i * 10,
            phase: 'waiting', // waiting -> flying -> exiting -> waiting
            timer: 1800 + i * 40, // staggered start
            targetX: 0, targetY: 0
        });
    }

    // Flying Zord (dragon silhouette that glides across when idle)
    const flyingZord = {
        x: -40, y: 55,
        phase: 'waiting', // waiting -> flyingIn -> hovering -> flyingOut -> waiting
        timer: 0,
        wingFrame: 0,
        dir: 1 // 1 = left to right, -1 = right to left
    };

    const TITLE_TEXT = 'ZORDPATH';
    const SUBTITLE = 'JOURNEY THROUGH THE WORLDS OF KNOWLEDGE';

    let frame = 0;
    let running = true;

    function drawPixelRect(x, y, w, h, color) {
        c.fillStyle = color;
        c.fillRect(Math.floor(x), Math.floor(y), w, h);
    }

    function render() {
        if (!running) return;
        frame++;

        // --- SKY (brightness adjusts with moon phase) ---
        // moonLight: 0 = new moon (darkest), 1 = full moon (brightest)
        const moonPhase = stats.moonDay < 15 ? stats.moonDay / 15 : (30 - stats.moonDay) / 15;
        const ml = moonPhase * 0.6; // max 60% brightness boost

        for (let y = 0; y < H; y++) {
            const t = y / H;
            let r, g, b;
            if (t < 0.35) {
                r = Math.floor((10 + t * 60) * (1 + ml * 0.4));
                g = Math.floor((10 + t * 80) * (1 + ml * 0.5));
                b = Math.floor((40 + t * 120) * (1 + ml * 0.3));
            } else if (t < 0.55) {
                const ht = (t - 0.35) / 0.2;
                r = Math.floor((31 + ht * 50) * (1 + ml * 0.3));
                g = Math.floor((38 + ht * 60) * (1 + ml * 0.3));
                b = Math.floor((82 + ht * 30) * (1 + ml * 0.2));
            } else {
                const gt = (t - 0.55) / 0.45;
                r = Math.floor((25 + gt * 10) * (1 + ml * 0.2));
                g = Math.floor((40 + gt * 5) * (1 + ml * 0.2));
                b = Math.floor((20 + gt * 10) * (1 + ml * 0.15));
            }
            drawPixelRect(0, y, W, 1, `rgb(${r},${g},${b})`);
        }

        // --- STARS (brighter on full moon) ---
        stars.forEach(s => {
            const twinkle = Math.sin(frame * 0.05 * s.speed + s.x) * 0.4 + 0.6;
            const bright = Math.min(255, Math.floor(s.brightness * twinkle * 255 * (1 + ml * 0.3)));
            const sz = moonPhase > 0.7 ? 2 : 1; // bigger stars on bright nights
            drawPixelRect(s.x, s.y, sz, sz, `rgb(${bright},${bright},${Math.min(255, bright + 40)})`);
        });

        // --- MOUNTAINS (parallax layers) ---
        const mColors = ['#1a2a1a', '#152015', '#0f180f'];
        mountains.forEach((pts, i) => {
            const offset = Math.sin(frame * 0.003 * (i + 1)) * (3 - i);
            c.fillStyle = mColors[i];
            c.beginPath();
            c.moveTo(0, H);
            pts.forEach((y, xi) => {
                c.lineTo(xi * 4 + offset, y + i * 5);
            });
            c.lineTo(W, H);
            c.closePath();
            c.fill();
        });

        // --- CLIFF WALLS ---
        // Left cliff
        for (let y = 70; y < H; y += 2) {
            const w = 55 + Math.sin(y * 0.1) * 8 + Math.sin(y * 0.3) * 3;
            const shade = 35 + Math.sin(y * 0.15 + frame * 0.01) * 5;
            drawPixelRect(0, y, w, 2, `rgb(${shade + 5},${shade},${shade - 5})`);
            // Brick lines
            if (y % 8 === 0) drawPixelRect(0, y, w, 1, `rgb(${shade - 8},${shade - 10},${shade - 12})`);
        }
        // Right cliff
        for (let y = 70; y < H; y += 2) {
            const w = 55 + Math.sin(y * 0.1 + 2) * 8 + Math.sin(y * 0.3 + 1) * 3;
            const shade = 35 + Math.sin(y * 0.15 + frame * 0.01 + 1) * 5;
            drawPixelRect(W - w, y, w, 2, `rgb(${shade + 5},${shade},${shade - 5})`);
            if (y % 8 === 0) drawPixelRect(W - w, y, w, 1, `rgb(${shade - 8},${shade - 10},${shade - 12})`);
        }

        // --- WATERFALL ---
        const wfX = W / 2 - 10;
        const wfW = 20;
        for (let y = 90; y < H - 10; y += 2) {
            const shimmer = Math.sin((y + frame * 2) * 0.3) * 20;
            const r = 80 + shimmer;
            const g = 150 + shimmer;
            const b = 200 + shimmer * 0.5;
            drawPixelRect(wfX, y, wfW, 2, `rgb(${Math.floor(r)},${Math.floor(g)},${Math.floor(b)})`);
        }
        // Waterfall spray
        waterDrops.forEach(d => {
            d.y += d.speed;
            if (d.y > H - 10) { d.y = 90; d.x = W / 2 - 8 + Math.random() * 16; }
            const alpha = 0.3 + Math.sin(frame * 0.1 + d.x) * 0.2;
            drawPixelRect(d.x, d.y, 1, 2, `rgba(180,220,240,${alpha})`);
        });
        // Splash at bottom
        for (let i = 0; i < 5; i++) {
            const sx = W / 2 - 15 + Math.sin(frame * 0.08 + i * 1.3) * 15;
            const sy = H - 14 + Math.sin(frame * 0.12 + i) * 3;
            drawPixelRect(sx, sy, 2, 2, `rgba(200,235,255,${0.3 + Math.sin(frame * 0.1 + i) * 0.2})`);
        }

        // --- TORCHES ---
        torches.forEach((t, ti) => {
            // Pole
            drawPixelRect(t.x, t.y, 2, 12, '#5a4020');
            // Flame (animated)
            const fh = 5 + Math.sin(frame * 0.15 + ti * 2) * 2;
            const fw = 3 + Math.sin(frame * 0.2 + ti) * 1;
            // Orange core
            drawPixelRect(t.x - fw / 2, t.y - fh, fw + 2, fh, `rgb(${200 + Math.floor(Math.sin(frame*0.2+ti)*30)},${100 + Math.floor(Math.sin(frame*0.15+ti)*40)},20)`);
            // Yellow tip
            drawPixelRect(t.x, t.y - fh - 2, 2, 3, `rgb(255,${200 + Math.floor(Math.sin(frame*0.3+ti)*30)},60)`);
            // Glow
            c.fillStyle = `rgba(255,150,50,${0.03 + Math.sin(frame * 0.1 + ti) * 0.015})`;
            c.beginPath();
            c.arc(t.x + 1, t.y - 2, 20, 0, Math.PI * 2);
            c.fill();
        });

        // --- VINES on cliff edges ---
        for (let y = 70; y < H; y += 6) {
            const lx = 50 + Math.sin(y * 0.15) * 8;
            const rx = W - 50 - Math.sin(y * 0.15 + 2) * 8;
            drawPixelRect(lx, y, 2, 4, `rgb(30,${60 + Math.floor(Math.sin(y*0.2)*15)},25)`);
            drawPixelRect(rx, y, 2, 4, `rgb(30,${60 + Math.floor(Math.sin(y*0.2+1)*15)},25)`);
            // Leaves
            if (y % 12 === 0) {
                drawPixelRect(lx + 2, y, 3, 2, `rgb(40,${80 + Math.floor(Math.sin(y)*10)},35)`);
                drawPixelRect(rx - 3, y, 3, 2, `rgb(40,${80 + Math.floor(Math.sin(y+1)*10)},35)`);
            }
        }

        // --- MOON (phase based on launches) ---
        // Draw using clipping so only the lit part is visible against the sky
        const moonX = W - 35, moonY = 25, moonR = 12;
        const moonDay = stats.moonDay; // 0-29, 15 = full
        const mPhase = moonDay < 15 ? moonDay / 15 : (30 - moonDay) / 15; // 0=new, 1=full

        if (mPhase > 0.02) { // Don't draw on new moon
            c.save();
            // Clip to moon circle
            c.beginPath();
            c.arc(moonX, moonY, moonR, 0, Math.PI * 2);
            c.clip();

            // Draw the lit portion by filling moon then erasing shadow with sky
            // Full moon surface
            c.fillStyle = '#e8e0c8';
            c.fillRect(moonX - moonR, moonY - moonR, moonR * 2, moonR * 2);

            // Craters (drawn before shadow so they only show on lit part)
            c.fillStyle = '#d0c8a8';
            c.beginPath(); c.arc(moonX - 3, moonY - 2, 2.5, 0, Math.PI * 2); c.fill();
            c.beginPath(); c.arc(moonX + 4, moonY + 4, 2, 0, Math.PI * 2); c.fill();
            c.beginPath(); c.arc(moonX - 1, moonY + 5, 1.5, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#c8c0a0';
            c.beginPath(); c.arc(moonX + 2, moonY - 4, 1.5, 0, Math.PI * 2); c.fill();

            // Erase the unlit part with the actual sky color at that position
            // Sample the sky gradient at the moon's Y position
            const skyT = moonY / H;
            const skyR = Math.floor((10 + skyT * 60) * (1 + ml * 0.4));
            const skyG = Math.floor((10 + skyT * 80) * (1 + ml * 0.5));
            const skyB = Math.floor((40 + skyT * 120) * (1 + ml * 0.3));

            if (mPhase < 1) {
                // Shadow circle offset to create crescent/gibbous shape
                const shadowOff = (1 - mPhase) * moonR * 2;
                const shadowDir = moonDay < 15 ? 1 : -1;
                c.fillStyle = `rgb(${skyR},${skyG},${skyB})`;
                c.beginPath();
                c.arc(moonX + (shadowOff - moonR) * shadowDir, moonY, moonR + 0.5, 0, Math.PI * 2);
                c.fill();
            }

            c.restore();

            // Subtle glow around lit portion (scales with phase)
            c.fillStyle = `rgba(232,224,192,${0.03 + mPhase * 0.06})`;
            c.beginPath();
            c.arc(moonX, moonY, moonR + 6 + mPhase * 4, 0, Math.PI * 2);
            c.fill();
        }

        // --- LOGO FRAME ---
        const fx = 38, fy = 24, fw = 180, fh = 70;
        // Dark background
        drawPixelRect(fx, fy, fw, fh, '#0a0a18');
        // Border (double line, gold)
        c.strokeStyle = '#8a7a50';
        c.lineWidth = 1;
        c.strokeRect(fx, fy, fw, fh);
        c.strokeStyle = '#6a5a30';
        c.strokeRect(fx - 2, fy - 2, fw + 4, fh + 4);
        // Corner decorations
        [[fx - 2, fy - 2], [fx + fw, fy - 2], [fx - 2, fy + fh], [fx + fw, fy + fh]].forEach(([cx, cy]) => {
            drawPixelRect(cx, cy, 5, 5, '#c4a663');
            drawPixelRect(cx + 1, cy + 1, 3, 3, '#e8d090');
        });
        // Green vine border
        for (let x = fx + 6; x < fx + fw - 4; x += 6) {
            drawPixelRect(x, fy - 1, 4, 2, `rgb(40,${80 + ((x * 7) % 20)},30)`);
            drawPixelRect(x, fy + fh - 1, 4, 2, `rgb(40,${80 + ((x * 7 + 10) % 20)},30)`);
        }

        // Helper: draw outlined text (black outline for crispness)
        function drawOutlinedText(text, x, y, font, fillColor) {
            c.font = font;
            c.textAlign = 'center';
            c.textBaseline = 'middle';
            // Black outline (4 directions + diagonals)
            c.fillStyle = '#000';
            for (let ox = -1; ox <= 1; ox++) {
                for (let oy = -1; oy <= 1; oy++) {
                    if (ox === 0 && oy === 0) continue;
                    c.fillText(text, x + ox, y + oy);
                }
            }
            // Fill
            c.fillStyle = fillColor;
            c.fillText(text, x, y);
        }

        // "The Legend of" above title
        const titleFontSize = (currentLang === 'ur' || currentLang === 'zh' || currentLang === 'ja') ? '8px' : '6px';
        drawOutlinedText(t('theLegendOf'), W / 2, fy + 12, titleFontSize + ' "Press Start 2P", monospace', '#ccccdd');

        // Main title
        c.font = '18px "Press Start 2P", monospace';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        // Deep shadow
        c.fillStyle = '#302010';
        c.fillText(TITLE_TEXT, W / 2 + 1, fy + 32 + 1);
        // Black outline
        c.fillStyle = '#000';
        for (let ox = -1; ox <= 1; ox++) {
            for (let oy = -1; oy <= 1; oy++) {
                if (ox === 0 && oy === 0) continue;
                c.fillText(TITLE_TEXT, W / 2 + ox, fy + 32 + oy);
            }
        }
        // Gold fill
        c.fillStyle = '#f0d070';
        c.fillText(TITLE_TEXT, W / 2, fy + 32);
        // Top highlight
        c.fillStyle = '#fff8d0';
        c.fillText(TITLE_TEXT, W / 2, fy + 31);

        // Glint on the Z corner (top-left of the Z)
        c.font = '18px "Press Start 2P", monospace';
        c.textAlign = 'center';
        const textW = c.measureText(TITLE_TEXT).width;
        const zCornerX = W / 2 - textW / 2 + 1;
        const zCornerY = fy + 24;

        // Glint cycle: dramatic star burst every 30 seconds
        // Phase 1 (0-60): fast flash in, rays extend dramatically
        // Phase 2 (60-120): rays at full extension, hold
        // Phase 3 (120-180): rays pull back in and fade
        const glintCycle = frame % 1800; // 30 sec at 60fps
        if (glintCycle < 180) { // active for 3 seconds
            const phase = glintCycle < 60 ? 0 : glintCycle < 120 ? 1 : 2;
            let intensity, rayLen;

            if (phase === 0) {
                // Burst out
                const t = glintCycle / 60;
                intensity = Math.min(1, t * 2);
                rayLen = t * 40;
            } else if (phase === 1) {
                // Hold at full
                intensity = 1;
                rayLen = 40;
            } else {
                // Pull back in and fade
                const t = (glintCycle - 120) / 60;
                intensity = 1 - t;
                rayLen = 40 * (1 - t);
            }

            // Core white point
            c.globalAlpha = intensity;
            c.fillStyle = '#ffffff';
            c.fillRect(zCornerX - 1, zCornerY - 1, 3, 3);

            // Star rays - 4 main directions (long)
            c.fillStyle = '#fffce0';
            for (let r = 0; r < rayLen; r += 1) {
                const fade = 1 - r / rayLen;
                c.globalAlpha = intensity * fade * 0.8;
                c.fillRect(zCornerX - r, zCornerY, 1, 1);
                c.fillRect(zCornerX + r, zCornerY, 1, 1);
                c.fillRect(zCornerX, zCornerY - r, 1, 1);
                c.fillRect(zCornerX, zCornerY + r, 1, 1);
            }

            // Diagonal rays (70% length)
            const diagLen = rayLen * 0.7;
            c.fillStyle = '#fff8d0';
            for (let r = 0; r < diagLen; r += 1) {
                const fade = 1 - r / diagLen;
                c.globalAlpha = intensity * fade * 0.5;
                const d = Math.floor(r * 0.707);
                c.fillRect(zCornerX - d, zCornerY - d, 1, 1);
                c.fillRect(zCornerX + d, zCornerY - d, 1, 1);
                c.fillRect(zCornerX - d, zCornerY + d, 1, 1);
                c.fillRect(zCornerX + d, zCornerY + d, 1, 1);
            }

            // Glow halo
            c.globalAlpha = intensity * 0.3;
            c.fillStyle = '#fff8d0';
            c.beginPath();
            c.arc(zCornerX, zCornerY, 4 + rayLen * 0.15, 0, Math.PI * 2);
            c.fill();

            c.globalAlpha = 1;
        }

        // Subtitle
        const subFontSize = (currentLang === 'ur' || currentLang === 'zh' || currentLang === 'ja') ? '7px' : '5px';
        drawOutlinedText(t('worldsOfKnowledge'), W / 2, fy + 55, subFontSize + ' "Press Start 2P", monospace', '#9999bb');

        // --- GROUND DETAIL ---
        for (let x = 0; x < W; x += 2) {
            const gh = 4 + Math.sin(x * 0.3) * 2;
            drawPixelRect(x, H - gh, 2, gh, `rgb(${20 + (x % 6)},${35 + (x % 8)},${15 + (x % 5)})`);
        }

        // --- GRASS TUFTS ---
        for (let x = 10; x < W; x += 14) {
            if (x > 60 && x < 196) continue;
            const gy = H - 6 - Math.sin(x * 0.5) * 2;
            const sway = Math.sin(frame * 0.03 + x * 0.1) * 1;
            drawPixelRect(x + sway, gy - 4, 1, 4, '#2a5520');
            drawPixelRect(x + 2 + sway, gy - 5, 1, 5, '#356628');
            drawPixelRect(x + 4 - sway, gy - 3, 1, 3, '#2a5520');
        }

        // --- BATS ---
        bats.forEach(bat => {
            bat.timer--;
            bat.wingFrame++;

            if (bat.phase === 'waiting') {
                if (bat.timer <= 0) {
                    bat.phase = 'flying';
                    bat.x = -20;
                    bat.y = 20 + Math.random() * 40;
                    bat.targetX = 40 + Math.random() * (W - 80);
                    bat.targetY = 20 + Math.random() * 50;
                    bat.timer = 300 + Math.floor(Math.random() * 200); // flutter for 5-8 sec
                }
            } else if (bat.phase === 'flying') {
                // Fly toward target with fluttery movement
                const dx = bat.targetX - bat.x;
                const dy = bat.targetY - bat.y;
                bat.x += dx * 0.02 + Math.sin(bat.wingFrame * 0.1) * 0.8;
                bat.y += dy * 0.02 + Math.cos(bat.wingFrame * 0.13) * 0.6;
                // Pick new target occasionally
                if (Math.abs(dx) < 5 && Math.abs(dy) < 5) {
                    bat.targetX = 30 + Math.random() * (W - 60);
                    bat.targetY = 15 + Math.random() * 50;
                }
                if (bat.timer <= 0) {
                    bat.phase = 'exiting';
                    bat.targetX = W + 30;
                    bat.targetY = -20;
                }
            } else if (bat.phase === 'exiting') {
                bat.x += 1.5;
                bat.y -= 0.5 + Math.sin(bat.wingFrame * 0.15) * 0.3;
                if (bat.x > W + 40) {
                    bat.phase = 'waiting';
                    bat.timer = 1800; // 30 seconds
                }
            }

            // Draw bat
            if (bat.phase !== 'waiting') {
                const bx = Math.floor(bat.x);
                const by = Math.floor(bat.y);
                const wing = Math.sin(bat.wingFrame * 0.3) * 3;
                // Body
                drawPixelRect(bx - 1, by - 1, 3, 3, '#2a1a2a');
                // Wings
                drawPixelRect(bx - 4 - wing, by - 1, 3, 2, '#3a2a3a');
                drawPixelRect(bx + 2 + wing, by - 1, 3, 2, '#3a2a3a');
                // Wing tips
                drawPixelRect(bx - 5 - wing, by - 2, 2, 1, '#3a2a3a');
                drawPixelRect(bx + 4 + wing, by - 2, 2, 1, '#3a2a3a');
                // Eyes
                drawPixelRect(bx - 1, by - 1, 1, 1, '#ff4444');
                drawPixelRect(bx + 1, by - 1, 1, 1, '#ff4444');
            }
        });

        // --- FLYING ZORD (dragon silhouette) ---
        flyingZord.timer++;
        flyingZord.wingFrame++;

        if (flyingZord.phase === 'waiting') {
            // Wait ~20 seconds between appearances (when no rat/cat happening)
            if (flyingZord.timer > 1200 && rat.phase === 'waiting' && cat.phase === 'waiting') {
                flyingZord.phase = 'flyingIn';
                flyingZord.timer = 0;
                flyingZord.dir = Math.random() < 0.5 ? 1 : -1;
                flyingZord.x = flyingZord.dir > 0 ? -40 : W + 40;
                flyingZord.y = 30 + Math.random() * 30;
            }
        } else if (flyingZord.phase === 'flyingIn') {
            flyingZord.x += 0.3 * flyingZord.dir;
            flyingZord.y += Math.sin(flyingZord.wingFrame * 0.02) * 0.15;
            if ((flyingZord.dir > 0 && flyingZord.x >= W * 0.5) || (flyingZord.dir < 0 && flyingZord.x <= W * 0.5)) {
                flyingZord.phase = 'hovering';
                flyingZord.timer = 0;
            }
        } else if (flyingZord.phase === 'hovering') {
            flyingZord.y += Math.sin(flyingZord.wingFrame * 0.03) * 0.2;
            if (flyingZord.timer > 180) { // hover ~3 seconds
                flyingZord.phase = 'flyingOut';
                flyingZord.dir *= -1; // turn around
            }
        } else if (flyingZord.phase === 'flyingOut') {
            flyingZord.x += 0.35 * flyingZord.dir; // fly out facing the new direction
            flyingZord.y += Math.sin(flyingZord.wingFrame * 0.02) * 0.15;
            if ((flyingZord.dir > 0 && flyingZord.x < -40) || (flyingZord.dir < 0 && flyingZord.x > W + 40)) {
                flyingZord.phase = 'waiting';
                flyingZord.timer = 0;
            }
        }

        // Draw flying Zord
        if (flyingZord.phase !== 'waiting') {
            const zx = Math.floor(flyingZord.x);
            const zy = Math.floor(flyingZord.y);
            const zd = flyingZord.dir;
            const wf = Math.sin(flyingZord.wingFrame * 0.08) * 4;

            // Wings
            drawPixelRect(zx - 12 * zd - wf * zd, zy - 2, 10, 5, '#1a3a20');
            drawPixelRect(zx - 16 * zd - wf * zd, zy - 4, 6, 4, '#143018');
            drawPixelRect(zx + 4 * zd + wf * zd, zy - 2, 10, 5, '#1a3a20');
            drawPixelRect(zx + 10 * zd + wf * zd, zy - 4, 6, 4, '#143018');
            // Body
            drawPixelRect(zx - 4, zy - 2, 8, 6, '#2a5a30');
            drawPixelRect(zx - 3, zy - 1, 6, 4, '#3a7a40');
            // Head
            drawPixelRect(zx + 5 * zd, zy - 3, 5 * zd, 4, '#2a5a30');
            drawPixelRect(zx + 8 * zd, zy - 2, 2 * zd, 2, '#3a7a40');
            // Eye
            drawPixelRect(zx + 7 * zd, zy - 2, 1, 1, '#ff4040');
            // Tail
            const tw = Math.sin(flyingZord.wingFrame * 0.05) * 2;
            drawPixelRect(zx - 6 * zd, zy + tw, 6 * -zd, 2, '#1a4a20');
            drawPixelRect(zx - 10 * zd, zy - 1 + tw, 4 * -zd, 2, '#143818');
        }

        // --- RAT ---
        rat.timer++;
        const stopX = W * 0.7;

        if (rat.phase === 'waiting') {
            if (rat.timer > 3600) { // 1 minute
                rat.phase = 'sneaking';
                rat.timer = 0;
                rat.x = -10;
                rat.flipX = false;
                // Trigger cat 5 seconds later
                cat.timer = 300;
                cat.phase = 'countdown';
            }
        } else if (rat.phase === 'sneaking') {
            rat.x += 0.6;
            rat.legFrame++;
            if (rat.x >= stopX) {
                rat.phase = 'looking';
                rat.timer = 0;
            }
        } else if (rat.phase === 'looking') {
            if (rat.timer > 120) {
                rat.phase = 'fleeing';
                rat.flipX = true;
                rat.timer = 0;
            }
        } else if (rat.phase === 'fleeing') {
            rat.x += 1.2;
            rat.legFrame++;
            if (rat.x > W + 20) {
                rat.phase = 'waiting';
                rat.timer = 0;
                rat.x = -20;
            }
        }

        // Draw rat
        if (rat.phase !== 'waiting') {
            const rx = Math.floor(rat.x);
            const ry = rat.y;
            const dir = rat.flipX ? -1 : 1;
            c.fillStyle = '#5a4a3a';
            drawPixelRect(rx - 3, ry - 4, 7, 4, '#5a4a3a');
            drawPixelRect(rx + dir * 4, ry - 5, 3 * dir, 3, '#6a5a48');
            drawPixelRect(rx + dir * 5, ry - 7, 2, 2, '#7a6a58');
            if (rat.phase === 'looking') {
                drawPixelRect(rx + dir * 5, ry - 5, 1, 1, '#ff3333');
            } else {
                drawPixelRect(rx + dir * 6, ry - 4, 1, 1, '#111');
            }
            c.strokeStyle = '#4a3a2a'; c.lineWidth = 1; c.beginPath();
            c.moveTo(rx - dir * 3, ry - 2);
            const tailWag = Math.sin(rat.legFrame * 0.3) * 2;
            c.quadraticCurveTo(rx - dir * 8, ry - 6 + tailWag, rx - dir * 10, ry - 3 + tailWag);
            c.stroke();
            c.fillStyle = '#4a3a2a';
            if (rat.phase === 'sneaking' || rat.phase === 'fleeing') {
                const legAnim = Math.sin(rat.legFrame * 0.5) * 1.5;
                drawPixelRect(rx - 2, ry, 1, 2 + legAnim, '#4a3a2a');
                drawPixelRect(rx + 2, ry, 1, 2 - legAnim, '#4a3a2a');
            } else {
                drawPixelRect(rx - 2, ry, 1, 2, '#4a3a2a');
                drawPixelRect(rx + 2, ry, 1, 2, '#4a3a2a');
            }
            drawPixelRect(rx + dir * 7, ry - 4, 1, 1, '#e8a0a0');
        }

        // --- CAT (chases rat 15 seconds later) ---
        if (cat.phase === 'countdown') {
            cat.timer--;
            if (cat.timer <= 0) {
                cat.phase = 'chasing';
                cat.x = -20;
                cat.legFrame = 0;
                cat.timer = 0;
            }
        } else if (cat.phase === 'chasing') {
            cat.x += 1.0;
            cat.legFrame++;
            if (cat.x >= W * 0.5) {
                cat.phase = 'looking';
                cat.timer = 0;
            }
        } else if (cat.phase === 'looking') {
            // Cat stops and looks at the player
            cat.timer++;
            if (cat.timer > 60) {
                cat.phase = 'meowing';
                cat.timer = 0;
                cat.meowTimer = 0;
                playSound('meow');
            }
        } else if (cat.phase === 'meowing') {
            cat.timer++;
            cat.meowTimer++;
            if (cat.timer > 90) {
                cat.phase = 'resuming';
                cat.timer = 0;
            }
        } else if (cat.phase === 'resuming') {
            cat.x += 1.5;
            cat.legFrame++;
            if (cat.x > W + 30) {
                cat.phase = 'waiting';
                cat.timer = 0;
                cat.x = -30;
            }
        }

        // Draw cat
        if (cat.phase !== 'waiting' && cat.phase !== 'countdown') {
            const cx2 = Math.floor(cat.x);
            const cy2 = cat.y;
            const isLooking = cat.phase === 'looking' || cat.phase === 'meowing';
            const isMoving = cat.phase === 'chasing' || cat.phase === 'resuming';

            // Body (black cat, slightly bigger than rat)
            drawPixelRect(cx2 - 5, cy2 - 6, 10, 6, '#1a1a1a');
            // Back arch when looking
            if (isLooking) {
                drawPixelRect(cx2 - 4, cy2 - 8, 8, 3, '#1a1a1a');
            }
            // Head
            drawPixelRect(cx2 + 6, cy2 - 8, 5, 5, '#1a1a1a');
            // Ears (pointed)
            drawPixelRect(cx2 + 6, cy2 - 11, 2, 3, '#1a1a1a');
            drawPixelRect(cx2 + 9, cy2 - 11, 2, 3, '#1a1a1a');
            // Inner ears
            drawPixelRect(cx2 + 7, cy2 - 10, 1, 2, '#3a2020');
            drawPixelRect(cx2 + 9, cy2 - 10, 1, 2, '#3a2020');
            // Eyes
            if (isLooking) {
                // Looking at player - big green eyes facing up
                drawPixelRect(cx2 + 7, cy2 - 7, 2, 2, '#30ff30');
                drawPixelRect(cx2 + 10, cy2 - 7, 2, 2, '#30ff30');
                // Slit pupils
                drawPixelRect(cx2 + 7, cy2 - 7, 1, 2, '#000');
                drawPixelRect(cx2 + 10, cy2 - 7, 1, 2, '#000');
            } else {
                drawPixelRect(cx2 + 9, cy2 - 7, 1, 1, '#30dd30');
            }
            // Tail (curvy, upright when looking)
            c.strokeStyle = '#1a1a1a'; c.lineWidth = 1; c.beginPath();
            c.moveTo(cx2 - 5, cy2 - 4);
            if (isLooking) {
                const tw = Math.sin(cat.timer * 0.1) * 3;
                c.quadraticCurveTo(cx2 - 12, cy2 - 14 + tw, cx2 - 8, cy2 - 18 + tw);
            } else {
                const tw = Math.sin(cat.legFrame * 0.2) * 3;
                c.quadraticCurveTo(cx2 - 12, cy2 - 10 + tw, cx2 - 14, cy2 - 6 + tw);
            }
            c.stroke();
            // Legs
            if (isMoving) {
                const la = Math.sin(cat.legFrame * 0.4) * 2;
                drawPixelRect(cx2 - 3, cy2, 2, 3 + la, '#1a1a1a');
                drawPixelRect(cx2 + 3, cy2, 2, 3 - la, '#1a1a1a');
                drawPixelRect(cx2 - 1, cy2, 2, 3 - la, '#1a1a1a');
                drawPixelRect(cx2 + 1, cy2, 2, 3 + la, '#1a1a1a');
            } else {
                drawPixelRect(cx2 - 3, cy2, 2, 3, '#1a1a1a');
                drawPixelRect(cx2 + 3, cy2, 2, 3, '#1a1a1a');
            }
            // Whiskers
            c.strokeStyle = '#444'; c.lineWidth = 1;
            c.beginPath(); c.moveTo(cx2 + 8, cy2 - 5); c.lineTo(cx2 + 14, cy2 - 6); c.stroke();
            c.beginPath(); c.moveTo(cx2 + 8, cy2 - 4); c.lineTo(cx2 + 14, cy2 - 3); c.stroke();

            // Meow visual: cat opens mouth
            if (cat.phase === 'meowing') {
                drawPixelRect(cx2 + 9, cy2 - 4, 2, 2, '#e08080');
            }
        }

        requestAnimationFrame(render);
    }

    // Stop when leaving title
    const observer = new MutationObserver(() => {
        running = tc.closest('.screen.active') !== null;
        if (running) requestAnimationFrame(render);
    });
    observer.observe(tc.closest('.screen'), { attributes: true, attributeFilter: ['class'] });

    render();
})();

// ============================================================
// GAME STATE
// ============================================================
const state = {
    screen: 'title',
    character: null,
    name: '',
    hp: 0,
    maxHp: 0,
    attack: 0,
    defense: 0,
    rubies: 5,
    inventory: { shovel: 1 },
    location: 'cave',
    playerCol: 5,
    playerRow: Math.floor(ROWS / 2),
    facing: 'down',
    defeatedEnemies: [],
    defeatedZones: new Set(),   // enemy zone instances currently defeated (regular ones respawn)
    zonesCleared: 0,            // total zone victories, never decreases
    builtItems: [],
    fish: {},           // { fishId: count }
    zordList: [],       // [{ nickname, species, sprite, hp, maxHp, attack, element, power, level, xp, catchLocation }]
    zordBench: [],      // indices into zordList (max 3 on bench, these gain XP)
    currentEnemy: null,
    currentLesson: null,
    quizIndex: 0,
    quizCorrect: 0,
    quizTotal: 0,
    battlePlayerHp: 0,
    battleEnemyHp: 0,
    npcDialogueIndex: {},
    inventoryOpen: false,
    dialogueOpen: false,
    paused: false,       // pause movement during menus
    animFrame: 0,
    walkFrame: 0,
    quizMastery: {},     // per-lesson tracking { lessonId: { answered, correct, history[], level } }
    playTime: 0,         // seconds played
    currentSaveSlot: null,
    defeatedArenaTrainers: [],
    testingMode: false,
    playerLevel: 1,
    playerLevelXp: 0   // correct answers toward next level
};

// ============================================================
// SOUND SYSTEM (Web Audio API - no external files needed)
// ============================================================
// Create AudioContext and force-unlock it immediately
const audioCtx = new (window.AudioContext || window.webkitAudioContext)();

// Workaround: browsers block AudioContext until user gesture.
// We attach a one-shot listener to EVERY possible user event to resume it ASAP.
// Also create an inaudible oscillator to "prime" the audio pipeline.
(function forceUnlockAudio() {
    const unlock = () => {
        if (audioCtx.state === 'suspended') {
            audioCtx.resume().then(() => {
                // Play a silent buffer to fully unlock on iOS Safari
                const buf = audioCtx.createBuffer(1, 1, 22050);
                const src = audioCtx.createBufferSource();
                src.buffer = buf;
                src.connect(audioCtx.destination);
                src.start(0);
            });
        }
    };
    // Listen on everything - first interaction unlocks permanently
    ['click', 'touchstart', 'touchend', 'keydown', 'mousedown', 'pointerdown'].forEach(evt => {
        document.addEventListener(evt, unlock, { capture: true, once: false });
    });
    // Also try immediately (works if page was already interacted with, e.g. reload)
    unlock();
})();

function playSound(type) {
    if (audioCtx.state === 'suspended') audioCtx.resume();
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.connect(gain);
    gain.connect(audioCtx.destination);

    switch (type) {
        case 'step':
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(120 + Math.random() * 40, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.06, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.08);
            osc.start(); osc.stop(audioCtx.currentTime + 0.08);
            break;
        case 'gem':
            osc.type = 'sine';
            osc.frequency.setValueAtTime(600, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(1200, audioCtx.currentTime + 0.15);
            gain.gain.setValueAtTime(0.15, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.3);
            osc.start(); osc.stop(audioCtx.currentTime + 0.3);
            // Second tone (sparkle)
            const osc2 = audioCtx.createOscillator();
            const gain2 = audioCtx.createGain();
            osc2.connect(gain2); gain2.connect(audioCtx.destination);
            osc2.type = 'sine';
            osc2.frequency.setValueAtTime(900, audioCtx.currentTime + 0.05);
            osc2.frequency.exponentialRampToValueAtTime(1600, audioCtx.currentTime + 0.2);
            gain2.gain.setValueAtTime(0.1, audioCtx.currentTime + 0.05);
            gain2.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.35);
            osc2.start(audioCtx.currentTime + 0.05); osc2.stop(audioCtx.currentTime + 0.35);
            break;
        case 'hit':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(200, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.12, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
            osc.start(); osc.stop(audioCtx.currentTime + 0.15);
            break;
        case 'swing':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(150, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(400, audioCtx.currentTime + 0.08);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.12);
            osc.start(); osc.stop(audioCtx.currentTime + 0.12);
            break;
        case 'shoot':
            osc.type = 'square';
            osc.frequency.setValueAtTime(400, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(800, audioCtx.currentTime + 0.1);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.15);
            osc.start(); osc.stop(audioCtx.currentTime + 0.15);
            break;
        case 'hurt':
            osc.type = 'square';
            osc.frequency.setValueAtTime(300, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(100, audioCtx.currentTime + 0.2);
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.25);
            osc.start(); osc.stop(audioCtx.currentTime + 0.25);
            break;
        case 'victory':
            [523, 659, 784, 1047].forEach((freq, i) => {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.connect(g); g.connect(audioCtx.destination);
                o.type = 'sine';
                o.frequency.setValueAtTime(freq, audioCtx.currentTime + i * 0.15);
                g.gain.setValueAtTime(0.12, audioCtx.currentTime + i * 0.15);
                g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + i * 0.15 + 0.3);
                o.start(audioCtx.currentTime + i * 0.15);
                o.stop(audioCtx.currentTime + i * 0.15 + 0.3);
            });
            return; // skip the default osc
        case 'defeat':
            osc.type = 'sawtooth';
            osc.frequency.setValueAtTime(300, audioCtx.currentTime);
            osc.frequency.exponentialRampToValueAtTime(80, audioCtx.currentTime + 0.5);
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.6);
            osc.start(); osc.stop(audioCtx.currentTime + 0.6);
            break;
        case 'block':
            osc.type = 'triangle';
            osc.frequency.setValueAtTime(800, audioCtx.currentTime);
            gain.gain.setValueAtTime(0.1, audioCtx.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.05);
            osc.start(); osc.stop(audioCtx.currentTime + 0.05);
            break;
        case 'meow':
            // Cat meow: rising then falling tone with vibrato
            osc.type = 'sine';
            osc.frequency.setValueAtTime(500, audioCtx.currentTime);
            osc.frequency.linearRampToValueAtTime(900, audioCtx.currentTime + 0.12);
            osc.frequency.linearRampToValueAtTime(600, audioCtx.currentTime + 0.3);
            osc.frequency.linearRampToValueAtTime(400, audioCtx.currentTime + 0.45);
            gain.gain.setValueAtTime(0.08, audioCtx.currentTime);
            gain.gain.linearRampToValueAtTime(0.12, audioCtx.currentTime + 0.1);
            gain.gain.linearRampToValueAtTime(0.06, audioCtx.currentTime + 0.3);
            gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.5);
            osc.start(); osc.stop(audioCtx.currentTime + 0.5);
            // Add a second harmonic for texture
            const mOsc = audioCtx.createOscillator();
            const mGain = audioCtx.createGain();
            mOsc.connect(mGain); mGain.connect(audioCtx.destination);
            mOsc.type = 'triangle';
            mOsc.frequency.setValueAtTime(750, audioCtx.currentTime);
            mOsc.frequency.linearRampToValueAtTime(1350, audioCtx.currentTime + 0.12);
            mOsc.frequency.linearRampToValueAtTime(900, audioCtx.currentTime + 0.3);
            mOsc.frequency.linearRampToValueAtTime(600, audioCtx.currentTime + 0.45);
            mGain.gain.setValueAtTime(0.04, audioCtx.currentTime);
            mGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + 0.45);
            mOsc.start(); mOsc.stop(audioCtx.currentTime + 0.45);
            return;
        case 'encounter':
            // Dramatic enemy encounter stinger - DUN DUN DUNNN (LOUD)
            [
                { freq: 220, delay: 0, dur: 0.18, type: 'sawtooth', vol: 0.25 },
                { freq: 220, delay: 0.22, dur: 0.18, type: 'sawtooth', vol: 0.25 },
                { freq: 165, delay: 0.45, dur: 0.6, type: 'sawtooth', vol: 0.3 },
                // High accent
                { freq: 440, delay: 0, dur: 0.12, type: 'square', vol: 0.15 },
                { freq: 440, delay: 0.22, dur: 0.12, type: 'square', vol: 0.15 },
                { freq: 330, delay: 0.45, dur: 0.5, type: 'square', vol: 0.18 },
                // Low rumble
                { freq: 55, delay: 0.45, dur: 0.7, type: 'triangle', vol: 0.2 },
                // Extra tension - descending
                { freq: 294, delay: 0.6, dur: 0.4, type: 'sawtooth', vol: 0.12 },
                { freq: 262, delay: 0.7, dur: 0.4, type: 'sawtooth', vol: 0.1 },
            ].forEach(n => {
                const o = audioCtx.createOscillator();
                const g = audioCtx.createGain();
                o.connect(g); g.connect(audioCtx.destination);
                o.type = n.type;
                o.frequency.setValueAtTime(n.freq, audioCtx.currentTime + n.delay);
                g.gain.setValueAtTime(n.vol, audioCtx.currentTime + n.delay);
                g.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + n.delay + n.dur);
                o.start(audioCtx.currentTime + n.delay);
                o.stop(audioCtx.currentTime + n.delay + n.dur);
            });
            return;
    }
}

// ============================================================
// GEM PICKUP SYSTEM
// ============================================================
const mapGems = { cave: [], town: [], forest: [] };
const gemsNeedRespawn = new Set(); // locations waiting for a quiz answer to respawn

function spawnGems(location) {
    const map = MAPS[location];
    const gems = [];
    const isTemple = location.startsWith('temple_');
    const isPeak = location.startsWith('peak_');
    const count = isTemple ? 4 : isPeak ? 4 : location === 'forest' ? 8 : location === 'beach' ? 7 : location === 'mountains' ? 6 : location === 'cave' ? 6 : 5;
    const gemValue = isTemple ? (2 + parseInt(location.split('_')[1])) : isPeak ? (3 + parseInt(location.split('_')[1])) : location === 'forest' ? 2 : location === 'beach' ? 2 : location === 'mountains' ? 3 : 1;
    for (let i = 0; i < count; i++) {
        let r, c, attempts = 0;
        do {
            r = 2 + Math.floor(Math.random() * (ROWS - 4));
            c = 2 + Math.floor(Math.random() * (COLS - 4));
            attempts++;
        } while ((SOLID.has(map[r][c]) || map[r][c] === T.DOOR || map[r][c] === T.STAIRS_UP || map[r][c] === T.STAIRS_DN) && attempts < 50);
        if (attempts < 50) {
            gems.push({ col: c, row: r, value: gemValue, collected: false });
        }
    }
    mapGems[location] = gems;
}

// Initialize gems
spawnGems('cave');
spawnGems('town');
spawnGems('forest');
spawnGems('beach');
spawnGems('mountains');
for (let i = 1; i <= 5; i++) { mapGems['peak_' + i] = []; spawnGems('peak_' + i); }
for (let i = 1; i <= 7; i++) { mapGems['temple_' + i] = []; spawnGems('temple_' + i); }

function checkGemPickup() {
    const gems = mapGems[state.location];
    if (!gems) return;
    for (const gem of gems) {
        if (!gem.collected && gem.col === state.playerCol && gem.row === state.playerRow) {
            gem.collected = true;
            state.rubies += gem.value;
            updateHUD();
            playSound('gem');
            // Mark for respawn after next quiz answer
            if (gems.every(g => g.collected)) {
                gemsNeedRespawn.add(state.location);
            }
        }
    }
}

// Called after answering a quiz question to respawn any depleted gem locations
function tryRespawnGems() {
    for (const loc of gemsNeedRespawn) {
        spawnGems(loc);
    }
    gemsNeedRespawn.clear();
}

function drawGems() {
    const gems = mapGems[state.location];
    if (!gems) return;
    gems.forEach(gem => {
        if (gem.collected) return;
        const x = gem.col * TILE;
        const y = gem.row * TILE;
        const bob = Math.sin(state.animFrame * 0.1 + gem.col + gem.row) * 3;
        // Glow
        const pulse = Math.sin(state.animFrame * 0.08 + gem.col) * 0.2 + 0.3;
        ctx.fillStyle = `rgba(233, 69, 96, ${pulse})`;
        ctx.beginPath();
        ctx.ellipse(x + TILE / 2, y + TILE / 2 + bob, 10, 10, 0, 0, Math.PI * 2);
        ctx.fill();
        // Gem
        ctx.font = '16px serif';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText('\u{1F48E}', x + TILE / 2, y + TILE / 2 + bob);
    });
}

// ============================================================
// CANVAS SETUP (full-screen game canvas with HUD)
// ============================================================
const canvas = document.getElementById('game-canvas');
const ctx = canvas.getContext('2d');

// Game canvas = tile map + HUD bar at top (32px)
const HUD_H = 36;
const CANVAS_W = COLS * TILE;
const CANVAS_H = ROWS * TILE + HUD_H;

let resizeGameCanvas;
function resizeCanvas() {
    if (resizeGameCanvas) resizeGameCanvas();
}

function initGameCanvas() {
    resizeGameCanvas = scaleCanvasToFit(canvas, CANVAS_W, CANVAS_H);
}

window.addEventListener('resize', resizeCanvas);

// Draw pixel-art HUD icons
(function drawHudIcons() {
    function px(ctx, x, y, w, h, color) {
        ctx.fillStyle = color;
        ctx.fillRect(x, y, w, h);
    }

    // Inventory icon (chest/bag)
    const inv = document.getElementById('icon-inv');
    if (inv) {
        const c = inv.getContext('2d');
        px(c, 4, 6, 12, 10, '#8a6a30');   // chest body
        px(c, 5, 7, 10, 8, '#a07a40');    // lighter front
        px(c, 3, 5, 14, 2, '#6a5020');    // lid
        px(c, 3, 4, 14, 2, '#7a6030');    // lid top
        px(c, 9, 10, 2, 3, '#f5c842');    // clasp
        px(c, 8, 11, 4, 1, '#c4a050');    // clasp base
    }

    // Map icon (scroll)
    const map = document.getElementById('icon-map');
    if (map) {
        const c = map.getContext('2d');
        px(c, 4, 3, 12, 14, '#c4a060');   // parchment
        px(c, 5, 4, 10, 12, '#d4b878');   // lighter center
        px(c, 3, 2, 2, 16, '#8a6a30');    // left roll
        px(c, 15, 2, 2, 16, '#8a6a30');   // right roll
        px(c, 4, 2, 1, 16, '#a07a40');    // roll highlight
        px(c, 16, 2, 1, 16, '#a07a40');
        // Map lines
        px(c, 7, 6, 6, 1, '#8a7040');
        px(c, 7, 9, 5, 1, '#8a7040');
        px(c, 7, 12, 7, 1, '#8a7040');
        // X mark
        px(c, 12, 6, 2, 2, '#c03030');
    }

    // Zord icon (creature in cage)
    const zord = document.getElementById('icon-zord');
    if (zord) {
        const c = zord.getContext('2d');
        // Cage circle
        px(c, 6, 2, 8, 2, '#888');
        px(c, 4, 4, 2, 10, '#888');
        px(c, 14, 4, 2, 10, '#888');
        px(c, 6, 14, 8, 2, '#888');
        px(c, 6, 2, 2, 14, '#666');       // bar
        px(c, 12, 2, 2, 14, '#666');      // bar
        // Creature inside
        px(c, 7, 7, 6, 5, '#e94560');     // body
        px(c, 8, 5, 4, 3, '#e94560');     // head
        px(c, 8, 6, 2, 1, '#fff');        // eye
        px(c, 11, 6, 2, 1, '#fff');       // eye
    }

    // Help icon (question mark)
    const help = document.getElementById('icon-help');
    if (help) {
        const c = help.getContext('2d');
        px(c, 7, 3, 6, 2, '#5588cc');     // top of ?
        px(c, 13, 3, 2, 4, '#5588cc');    // right curve
        px(c, 10, 7, 3, 2, '#5588cc');    // middle
        px(c, 9, 9, 2, 3, '#5588cc');     // stem
        px(c, 9, 14, 2, 2, '#5588cc');    // dot
        // Lighter highlights
        px(c, 8, 3, 4, 1, '#70a0dd');
        px(c, 9, 14, 1, 1, '#70a0dd');
    }
})();

// ============================================================
// SCREEN MANAGEMENT
// ============================================================
function showScreen(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));
    const el = document.getElementById('screen-' + screenId);
    if (el) el.classList.add('active');
    state.screen = screenId;
    charSelectRunning = (screenId === 'character');
    // Show/hide battle-specific touch buttons
    const battleBar = document.getElementById('touch-battle-bar');
    if (battleBar) battleBar.style.display = (screenId === 'battle') ? 'flex' : 'none';
    if (screenId === 'game') {
        state.paused = false;
        initGameCanvas();
    } else {
        state.paused = true;
    }
}

// ============================================================
// TITLE SCREEN (Save Slots)
// ============================================================
function renderSaveSlots() {
    for (let i = 0; i < MAX_SAVE_SLOTS; i++) {
        const el = document.getElementById('save-slot-' + i);
        if (!el) continue;
        const preview = loadSlotPreview(i);
        el.style.display = preview ? '' : 'none';
        if (preview) {
            const sprite = preview.character ? preview.character.sprite : '';
            el.innerHTML = `<span class="slot-name">${sprite} ${escapeHtml(preview.name)} <span style="font-size:7px;color:var(--success)">Lv.${preview.playerLevel}</span></span>` +
                `<span class="slot-info">` +
                `${escapeHtml(getLocationName(preview.location))} | ${formatPlayTime(preview.playTime)}<br>` +
                `HP: ${preview.hp}/${preview.maxHp} | Rubies: ${preview.rubies} | Zords: ${preview.zordCount}` +
                `</span>` +
                `<span class="slot-delete" data-slot="${i}" title="Delete save">[X]</span>`;
        }
    }
}

// Handle save slot clicks
document.getElementById('save-slots-container').addEventListener('click', (e) => {
    // Handle delete button
    const delBtn = e.target.closest('.slot-delete');
    if (delBtn) {
        e.stopPropagation();
        const slotIdx = parseInt(delBtn.dataset.slot);
        const preview = loadSlotPreview(slotIdx);
        if (preview) {
            showGameConfirm(`${t('delete')} "${preview.name}"?`, () => {
                deleteSlot(slotIdx);
                renderSaveSlots();
            });
        }
        return;
    }
    // Handle slot click (load)
    const slot = e.target.closest('.save-slot');
    if (slot) {
        const slotIdx = parseInt(slot.dataset.slot);
        const preview = loadSlotPreview(slotIdx);
        if (preview) {
            loadFromSlot(slotIdx);
        }
    }
});

document.getElementById('btn-new-game').addEventListener('click', () => {
    if (firstFreeSlot() < 0) {
        showGameConfirm(t('playersFull'), () => {}, null, { yesLabel: t('close'), single: true });
        return;
    }
    state.currentSaveSlot = null;
    showScreen('character');
    renderCharacterSelection();
});

// Render save slots on page load
renderSaveSlots();

// ============================================================
// CHARACTER CREATION (Canvas-rendered)
// ============================================================
let charSelectCanvas, charSelectCtx;
let charSelectRunning = false;
let charSelectFrame = 0;
let selectedCharIdx = -1;

// Character slot layout on canvas
const CS_W = 640, CS_H = 400;
const charSlots = [];

// Detailed character sprite drawer (32x40 pixel characters)
function drawCharSprite(c, x, y, cls, frame, scale, moving) {
    const P = scale || 2; // pixel size

    // Cape (drawn behind everything)
    if (cls.cape) {
        const capeWave = Math.sin(frame * 0.08) * P;
        const capeDark = cls.cape.replace(/[0-9a-f]{2}/gi, m => Math.max(0, parseInt(m, 16) - 30).toString(16).padStart(2, '0'));
        // Main cape body (flows from shoulders down)
        c.fillStyle = cls.cape;
        c.fillRect(x - 6 * P, y + 1 * P, 12 * P, 14 * P + capeWave);
        // Flare at bottom
        c.fillRect(x - 7 * P, y + 12 * P + capeWave, 14 * P, 4 * P);
        c.fillRect(x - 8 * P, y + 14 * P + capeWave, 16 * P, 3 * P);
        // Darker inner folds
        c.fillStyle = capeDark;
        c.fillRect(x - 2 * P, y + 4 * P, 2 * P, 10 * P + capeWave);
        c.fillRect(x + 3 * P, y + 6 * P, 2 * P, 8 * P + capeWave);
        // Highlight edge
        c.fillStyle = cls.cape.replace(/[0-9a-f]{2}/gi, m => Math.min(255, parseInt(m, 16) + 25).toString(16).padStart(2, '0'));
        c.fillRect(x - 6 * P, y + 1 * P, 2 * P, 14 * P + capeWave);
        // Gold clasp at neck
        c.fillStyle = '#c4a040';
        c.fillRect(x - 4 * P, y + 0.5 * P, 8 * P, P);
        c.fillStyle = '#e0c060';
        c.fillRect(x - P, y, 2 * P, 2 * P);
    }

    // Shadow
    c.fillStyle = 'rgba(0,0,0,0.3)';
    c.beginPath();
    c.ellipse(x, y + 20 * P, 7 * P, 2 * P, 0, 0, Math.PI * 2);
    c.fill();

    // Leg stride animation (only when moving, subtle)
    const stride = moving ? Math.sin(frame * 0.2) * 1.2 * P : 0;
    const leftLegY = stride;
    const rightLegY = -stride;

    // Legs (pants)
    c.fillStyle = cls.pants || '#4a3a25';
    c.fillRect(x - 4 * P, y + 10 * P + leftLegY, 3 * P, 5 * P);
    c.fillRect(x + 1 * P, y + 10 * P + rightLegY, 3 * P, 5 * P);

    // Boots (move with legs)
    c.fillStyle = '#3d2b1a';
    c.fillRect(x - 5 * P, y + 15 * P + leftLegY, 4 * P, 4 * P);
    c.fillRect(x + 1 * P, y + 15 * P + rightLegY, 4 * P, 4 * P);
    // Boot highlight
    c.fillStyle = '#5a4020';
    c.fillRect(x - 5 * P, y + 15 * P + leftLegY, 4 * P, P);
    c.fillRect(x + 1 * P, y + 15 * P + rightLegY, 4 * P, P);

    // Body / tunic
    c.fillStyle = cls.color;
    c.fillRect(x - 6 * P, y + 1 * P, 12 * P, 10 * P);
    // Tunic shading (darker bottom)
    const darkerColor = cls.color.replace(/[0-9a-f]{2}/gi, (m) => Math.max(0, parseInt(m, 16) - 30).toString(16).padStart(2, '0'));
    c.fillStyle = darkerColor;
    c.fillRect(x - 6 * P, y + 7 * P, 12 * P, 4 * P);
    // Belt
    c.fillStyle = '#8a6a30';
    c.fillRect(x - 6 * P, y + 6 * P, 12 * P, P);
    c.fillStyle = '#c4a050';
    c.fillRect(x - P, y + 5.5 * P, 2 * P, 2 * P); // buckle

    // Skin colors (per character)
    const skinBase = cls.skin || '#ffd5a3';
    const skinLight = skinBase;
    const skinDark = skinBase.replace(/[0-9a-f]{2}/gi, m => Math.max(0, parseInt(m, 16) - 20).toString(16).padStart(2, '0'));

    // Arms
    c.fillStyle = skinDark;
    c.fillRect(x - 7 * P, y + 2 * P, 2 * P, 6 * P);
    c.fillRect(x + 5 * P, y + 2 * P, 2 * P, 6 * P);
    // Sleeves
    c.fillStyle = cls.color;
    c.fillRect(x - 7 * P, y + 1 * P, 2 * P, 2 * P);
    c.fillRect(x + 5 * P, y + 1 * P, 2 * P, 2 * P);

    // Neck
    c.fillStyle = skinDark;
    c.fillRect(x - 2 * P, y - 1 * P, 4 * P, 3 * P);

    // Head
    c.fillStyle = skinBase;
    c.fillRect(x - 5 * P, y - 9 * P, 10 * P, 9 * P);
    // Face shading
    c.fillStyle = skinDark;
    c.fillRect(x - 5 * P, y - 3 * P, 10 * P, 2 * P);

    // Hair
    c.fillStyle = cls.hair;
    // Top
    c.fillRect(x - 6 * P, y - 12 * P, 12 * P, 5 * P);
    // Sides
    c.fillRect(x - 6 * P, y - 8 * P, 2 * P, 5 * P);
    c.fillRect(x + 4 * P, y - 8 * P, 2 * P, 5 * P);
    // Hair highlight
    c.fillStyle = cls.hair.replace(/[0-9a-f]{2}/gi, (m) => Math.min(255, parseInt(m, 16) + 25).toString(16).padStart(2, '0'));
    c.fillRect(x - 3 * P, y - 12 * P, 4 * P, 2 * P);

    // Hat/headwear
    if (cls.hat === 'turban') {
        // Turban - purple/blue fabric with gold trim
        // Main wrap (covers top of head and sides)
        c.fillStyle = '#6050a0';
        c.fillRect(x - 6 * P, y - 14 * P, 12 * P, 6 * P);
        c.fillRect(x - 7 * P, y - 12 * P, 14 * P, 3 * P);
        // Top fold
        c.fillStyle = '#7060b8';
        c.fillRect(x - 4 * P, y - 16 * P, 8 * P, 3 * P);
        c.fillRect(x - 3 * P, y - 17 * P, 6 * P, 2 * P);
        // Lighter highlights (fabric folds)
        c.fillStyle = '#8878cc';
        c.fillRect(x - 2 * P, y - 15 * P, 4 * P, 2 * P);
        c.fillRect(x + 3 * P, y - 13 * P, 2 * P, 3 * P);
        // Gold band/trim
        c.fillStyle = '#c4a040';
        c.fillRect(x - 6 * P, y - 10 * P, 12 * P, P);
        c.fillStyle = '#e0c060';
        c.fillRect(x - 1 * P, y - 10 * P, 3 * P, P);
        // Draping fabric on right side
        c.fillStyle = '#584890';
        c.fillRect(x + 5 * P, y - 10 * P, 3 * P, 6 * P);
        c.fillStyle = '#6858a8';
        c.fillRect(x + 6 * P, y - 9 * P, 2 * P, 5 * P);
        // Gold edge on drape
        c.fillStyle = '#c4a040';
        c.fillRect(x + 5 * P, y - 4 * P, 3 * P, P);
    } else if (cls.hat) {
        // Generic hat (color string)
        const hatLight = cls.hat.replace(/[0-9a-f]{2}/gi, m => Math.min(255, parseInt(m, 16) + 30).toString(16).padStart(2, '0'));
        c.fillStyle = cls.hat;
        c.fillRect(x - 7 * P, y - 12 * P, 14 * P, 2 * P);
        c.fillStyle = cls.hat;
        c.fillRect(x - 5 * P, y - 16 * P, 10 * P, 5 * P);
        c.fillStyle = hatLight;
        c.fillRect(x - 4 * P, y - 16 * P, 6 * P, 2 * P);
        c.fillStyle = '#c4a050';
        c.fillRect(x - 5 * P, y - 12.5 * P, 10 * P, P);
    }

    // Eyes
    c.fillStyle = '#fff';
    c.fillRect(x - 3 * P, y - 6 * P, 3 * P, 2 * P);
    c.fillRect(x + 1 * P, y - 6 * P, 3 * P, 2 * P);
    // Pupils (custom eye color)
    c.fillStyle = cls.eyes || '#222';
    c.fillRect(x - 2 * P, y - 6 * P, 2 * P, 2 * P);
    c.fillRect(x + 2 * P, y - 6 * P, 2 * P, 2 * P);
    // Eye shine
    c.fillStyle = '#fff';
    c.fillRect(x - 2 * P, y - 6 * P, P, P);
    c.fillRect(x + 2 * P, y - 6 * P, P, P);

    // Mouth
    c.fillStyle = '#c08060';
    c.fillRect(x - P, y - 3 * P, 2 * P, P);

    // Nose
    c.fillStyle = '#e8b888';
    c.fillRect(x, y - 4.5 * P, P, P);
}

function renderCharacterSelection() {
    charSelectCanvas = document.getElementById('charselect-canvas');
    charSelectCtx = charSelectCanvas.getContext('2d');
    charSelectCanvas.width = CS_W;
    charSelectCanvas.height = CS_H;
    selectedCharIdx = -1;
    charSelectRunning = true;

    charSlots.length = 0;
    const slotH = 65;
    const startY = 70;
    CHARACTER_CLASSES.forEach((cls, i) => {
        charSlots.push({ cls, y: startY + i * (slotH + 6), h: slotH });
    });

    charSelectCanvas.onclick = (e) => {
        const rect = charSelectCanvas.getBoundingClientRect();
        const scaleX = CS_W / rect.width;
        const scaleY = CS_H / rect.height;
        const mx = (e.clientX - rect.left) * scaleX;
        const my = (e.clientY - rect.top) * scaleY;

        charSlots.forEach((slot, i) => {
            if (mx > 50 && mx < CS_W - 50 && my > slot.y && my < slot.y + slot.h) {
                selectedCharIdx = i;
                selectCharacter(slot.cls);
            }
        });
    };

    charSelectLoop();
}

function charSelectLoop() {
    if (!charSelectRunning) return;
    charSelectFrame++;
    drawCharSelect();
    requestAnimationFrame(charSelectLoop);
}

function drawCharSelect() {
    const c = charSelectCtx;

    // --- Background gradient ---
    for (let y = 0; y < CS_H; y++) {
        const t = y / CS_H;
        c.fillStyle = `rgb(${Math.floor(8 + t * 15)},${Math.floor(8 + t * 20)},${Math.floor(30 + t * 25)})`;
        c.fillRect(0, y, CS_W, 1);
    }

    // Stars
    for (let i = 0; i < 35; i++) {
        const sx = (i * 37 + 11) % CS_W;
        const sy = (i * 23 + 7) % 120;
        const twinkle = Math.sin(charSelectFrame * 0.04 + i) * 0.3 + 0.5;
        const b = Math.floor(twinkle * 200);
        c.fillStyle = `rgb(${b},${b},${Math.min(255, b + 30)})`;
        c.fillRect(sx, sy, 2, 2);
    }

    // Stone walls
    for (let y = 0; y < CS_H; y += 4) {
        const shade = 28 + Math.sin(y * 0.06) * 4;
        c.fillStyle = `rgb(${shade + 4},${shade},${shade - 3})`;
        c.fillRect(0, y, 44, 4);
        c.fillRect(CS_W - 44, y, 44, 4);
        if (y % 16 === 0) {
            c.fillStyle = `rgb(${shade - 6},${shade - 8},${shade - 10})`;
            c.fillRect(0, y, 44, 2);
            c.fillRect(CS_W - 44, y, 44, 2);
        }
    }

    // Torches (bigger)
    [[32, 60], [CS_W - 36, 60], [32, 260], [CS_W - 36, 260]].forEach(([tx, ty], ti) => {
        c.fillStyle = '#5a4020';
        c.fillRect(tx, ty, 4, 20);
        const fh = 8 + Math.sin(charSelectFrame * 0.15 + ti * 3) * 4;
        c.fillStyle = `rgb(${210 + Math.floor(Math.sin(charSelectFrame * 0.2 + ti) * 30)},${110 + Math.floor(Math.sin(charSelectFrame * 0.15 + ti) * 30)},20)`;
        c.fillRect(tx - 2, ty - fh, 8, fh);
        c.fillStyle = `rgb(255,${210 + Math.floor(Math.sin(charSelectFrame * 0.3 + ti) * 20)},60)`;
        c.fillRect(tx, ty - fh - 3, 4, 4);
        c.fillStyle = `rgba(255,150,50,${0.04 + Math.sin(charSelectFrame * 0.1 + ti) * 0.02})`;
        c.beginPath();
        c.arc(tx + 2, ty, 35, 0, Math.PI * 2);
        c.fill();
    });

    // --- HEADER BANNER ---
    const bannerY = 10, bannerH = 36;
    for (let y = bannerY; y < bannerY + bannerH; y++) {
        const bt = (y - bannerY) / bannerH;
        c.fillStyle = `rgb(${Math.floor(196 - bt * 40)},${Math.floor(166 - bt * 40)},${Math.floor(99 - bt * 30)})`;
        c.fillRect(60, y, CS_W - 120, 1);
    }
    c.fillStyle = '#6a5a30';
    c.fillRect(60, bannerY, CS_W - 120, 2);
    c.fillRect(60, bannerY + bannerH - 2, CS_W - 120, 2);
    drawOutlinedTextCS(c, t('chooseCharacter'), CS_W / 2, bannerY + bannerH / 2, '16px "Press Start 2P", monospace', '#1a1a2e');

    // --- DARK INNER PANEL ---
    const px = 50, py = 55, pw = CS_W - 100, ph = CS_H - 85;
    c.fillStyle = '#08081a';
    c.fillRect(px, py, pw, ph);
    c.strokeStyle = '#3a3a2a';
    c.lineWidth = 2;
    c.strokeRect(px, py, pw, ph);

    // --- CHARACTER SLOTS ---
    const textLeft = 160; // text starts well right of sprites

    charSlots.forEach((slot, i) => {
        const cls = slot.cls;
        const selected = i === selectedCharIdx;
        const sy = slot.y;

        // Highlight
        if (selected) {
            c.fillStyle = 'rgba(245, 200, 66, 0.08)';
            c.fillRect(55, sy, CS_W - 110, slot.h);
            c.strokeStyle = '#f5c842';
            c.lineWidth = 2;
            c.strokeRect(55, sy, CS_W - 110, slot.h);

            if (charSelectFrame % 40 < 25) {
                drawOutlinedTextCS(c, '\u25B6', 65, sy + slot.h / 2, '12px monospace', '#f5c842');
            }
        }

        // Character sprite
        drawCharSprite(c, 110, sy + slot.h / 2 + 4, cls, charSelectFrame);

        // Hero type
        const displayName = getCharName(cls.id);

        c.font = '14px "Press Start 2P", monospace';
        c.textAlign = 'left';
        c.textBaseline = 'middle';
        c.fillStyle = '#000';
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
            if (ox || oy) c.fillText(displayName, textLeft + ox, sy + 16 + oy);
        }
        c.fillStyle = '#f0d070';
        c.fillText(displayName, textLeft, sy + 16);

        // Description
        c.font = '7px "Press Start 2P", monospace';
        c.fillStyle = '#000';
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
            if (ox || oy) c.fillText(getCharDesc(cls.id), textLeft + ox, sy + 35 + oy);
        }
        c.fillStyle = '#7777aa';
        c.fillText(getCharDesc(cls.id), textLeft, sy + 35);

        // Stats
        const statsText = `HP:${cls.hp}  ATK:${cls.attack}  DEF:${cls.defense}`;
        c.fillStyle = '#000';
        for (let ox = -1; ox <= 1; ox++) for (let oy = -1; oy <= 1; oy++) {
            if (ox || oy) c.fillText(statsText, textLeft + ox, sy + 50 + oy);
        }
        c.fillStyle = '#5588aa';
        c.fillText(statsText, textLeft, sy + 50);

        // Hearts (right side)
        const hearts = Math.ceil(cls.hp / 25);
        for (let h = 0; h < hearts; h++) {
            const hx = CS_W - 150 + h * 14;
            const hy = sy + 14;
            c.fillStyle = '#e94560';
            c.fillRect(hx, hy, 4, 3);
            c.fillRect(hx + 5, hy, 4, 3);
            c.fillRect(hx - 1, hy + 3, 11, 3);
            c.fillRect(hx, hy + 6, 9, 3);
            c.fillRect(hx + 2, hy + 9, 5, 2);
            c.fillRect(hx + 3, hy + 11, 3, 1);
            c.fillStyle = '#ff7088';
            c.fillRect(hx + 1, hy + 1, 2, 2);
        }
    });

    // --- BOTTOM ---
    c.textAlign = 'center';
    if (charSelectFrame % 50 < 35) drawOutlinedTextCS(c, t('startAdventure'), CS_W / 2, CS_H - 20, '10px "Press Start 2P", monospace', '#ccccdd');
}

function drawOutlinedTextCS(ctx, text, x, y, font, fillColor) {
    ctx.font = font;
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillStyle = '#000';
    for (let ox = -1; ox <= 1; ox++) {
        for (let oy = -1; oy <= 1; oy++) {
            if (ox === 0 && oy === 0) continue;
            ctx.fillText(text, x + ox, y + oy);
        }
    }
    ctx.fillStyle = fillColor;
    ctx.fillText(text, x, y);
}

// Picking a hero opens the name box
function selectCharacter(cls) {
    state.character = cls;
    document.getElementById('newplayer-hero').textContent = getCharName(cls.id);
    document.getElementById('newplayer-label').textContent = t('enterName');
    document.getElementById('newplayer-start').textContent = t('start');
    document.getElementById('newplayer-back').textContent = t('back');
    document.getElementById('newplayer-overlay').style.display = 'flex';
    const inp = document.getElementById('char-name');
    inp.value = '';
    inp.style.borderColor = '';
    inp.focus();
}

function closeNewPlayer() {
    document.getElementById('char-name').blur();
    document.getElementById('newplayer-overlay').style.display = 'none';
    selectedCharIdx = -1;
}

// Save, then reload so the next player starts from a clean state
function switchPlayer() {
    showGameConfirm(t('switchPlayerConfirm'), () => {
        autoSave();
        location.reload();
    });
}

function beginAdventure() {
    const name = document.getElementById('char-name').value.trim();
    if (!name) { document.getElementById('char-name').style.borderColor = 'var(--accent)'; return; }
    if (!state.character) return;

    const slot = firstFreeSlot();
    if (slot < 0) return;
    state.currentSaveSlot = slot;
    closeNewPlayer();

    state.name = name;
    trackGameStart(name);
    state.hp = state.character.hp;
    state.maxHp = state.character.hp;
    state.attack = state.character.attack;
    state.defense = state.character.defense;
    MOVE_DELAY = state.character.perk === 'tamer' ? 80 : 120;
    state.location = 'cave';
    state.playerCol = 5;
    state.playerRow = Math.floor(ROWS / 2);
    state.playTime = 0;
    state.quizMastery = {};
    initQuizMastery();

    showScreen('game');
    updateHUD();
    autoSave();
    gameLoop();
}

document.getElementById('newplayer-start').addEventListener('click', beginAdventure);
document.getElementById('newplayer-back').addEventListener('click', closeNewPlayer);
document.getElementById('charselect-back').addEventListener('click', () => {
    showScreen('title');
    renderSaveSlots();
});
document.getElementById('char-name').addEventListener('keydown', (e) => {
    e.stopPropagation(); // typing a name must not press game keys
    if (e.key === 'Enter' && state.screen === 'character') beginAdventure();
});

// ============================================================
// HUD
// ============================================================
function updateHUD() {
    // HUD is now drawn on canvas each frame in drawCanvasHUD()
    // This function is kept as a no-op for compatibility with existing calls
}

// ============================================================
// INVENTORY
// ============================================================
document.getElementById('hud-inventory-btn').addEventListener('click', toggleInventory);
document.getElementById('hud-zordlist-btn').addEventListener('click', toggleZordList);
document.getElementById('hud-map-btn').addEventListener('click', toggleWorldMap);
document.getElementById('close-inventory').addEventListener('click', toggleInventory);

function toggleInventory() {
    state.inventoryOpen = !state.inventoryOpen;
    document.getElementById('inventory-overlay').style.display = state.inventoryOpen ? 'flex' : 'none';
    state.paused = state.inventoryOpen || worldMapOpen || zordListOpen || quizProgressOpen || helpOpen || state.dialogueOpen;
    if (state.inventoryOpen) renderInventory();
}

function renderInventory() {
    const container = document.getElementById('inventory-items');
    const items = Object.entries(state.inventory).filter(([, qty]) => qty > 0);
    if (items.length === 0) {
        container.innerHTML = '<div class="inv-item"><span class="inv-item-name">Empty</span></div>';
    } else {
        container.innerHTML = '';
        items.forEach(([name, qty]) => {
            const storeItem = STORE_ITEMS.find(i => i.id === name);
            const displayName = storeItem ? `${storeItem.icon} ${storeItem.name}` : name.charAt(0).toUpperCase() + name.slice(1);
            const div = document.createElement('div');
            div.className = 'inv-item';
            div.style.flexWrap = 'wrap';
            if (name === 'potion') {
                div.innerHTML = `
                    <span class="inv-item-name">${displayName} x${qty}</span>
                    <button class="btn btn-primary" style="font-size:7px;padding:4px 8px;" onclick="usePotion()">Use +30HP</button>`;
            } else {
                div.innerHTML = `
                    <span class="inv-item-name">${displayName}</span>
                    <span class="inv-item-qty">x${qty}</span>`;
            }
            container.appendChild(div);
        });
    }
    // Fish section
    const fishEntries = Object.entries(state.fish).filter(([, qty]) => qty > 0);
    if (fishEntries.length > 0) {
        container.innerHTML += '<div class="inv-item" style="border-top:2px solid var(--border);margin-top:8px;padding-top:8px;"><span class="inv-item-name" style="color:var(--gold)">-- Fish --</span></div>';
        fishEntries.forEach(([fishId, qty]) => {
            const ft = FISH_TYPES.find(f => f.id === fishId);
            if (!ft) return;
            const div = document.createElement('div');
            div.className = 'inv-item';
            div.style.flexWrap = 'wrap';
            const isJunk = ft.hp < 0;
            const eatLabel = isJunk ? `Eat ${ft.hp}HP` : `Eat +${ft.hp}HP`;
            const eatColor = isJunk ? 'var(--accent)' : '';
            div.innerHTML = `
                <span class="inv-item-name">${ft.icon} ${ft.name} x${qty}</span>
                <span style="font-size:7px;color:var(--text-dim)">${ft.desc || ''}</span>
                <span style="display:flex;gap:4px;">
                    <button class="btn ${isJunk ? 'btn-secondary' : 'btn-primary'}" style="font-size:7px;padding:4px 8px;${eatColor ? 'color:'+eatColor : ''}" onclick="eatFish('${fishId}')">${eatLabel}</button>
                    ${ft.sellPrice > 0 ? `<button class="btn btn-secondary" style="font-size:7px;padding:4px 8px;" onclick="sellFish('${fishId}')">Sell ${ft.sellPrice}r</button>` : '<span style="font-size:7px;color:var(--text-dim)">No value</span>'}
                </span>`;
            container.appendChild(div);
        });
    }

    const buildsEl = document.getElementById('inventory-builds');
    if (state.builtItems.length > 0) {
        const built = BUILD_RECIPES.filter(r => state.builtItems.includes(r.id));
        buildsEl.innerHTML = t('built') + ': ' + built.map(r => r.sprite + ' ' + r.name).join(' | ');
    } else {
        buildsEl.innerHTML = '';
    }
}

function usePotion() {
    if ((state.inventory.potion || 0) <= 0) return;
    if (state.hp >= state.maxHp) return; // already full
    state.inventory.potion--;
    const healed = Math.min(30, state.maxHp - state.hp);
    state.hp += healed;
    updateHUD();
    renderInventory();
    playSound('gem');
}

function eatFish(fishId) {
    if ((state.fish[fishId] || 0) <= 0) return;
    const ft = FISH_TYPES.find(f => f.id === fishId);
    state.fish[fishId]--;
    if (ft.hp < 0) {
        // Bad item - lose HP
        state.hp = Math.max(1, state.hp + ft.hp);
        playSound('hurt');
    } else {
        state.hp = Math.min(state.maxHp, state.hp + ft.hp);
        playSound('gem');
    }
    updateHUD();
    renderInventory();
}

function sellFish(fishId) {
    if ((state.fish[fishId] || 0) <= 0) return;
    const ft = FISH_TYPES.find(f => f.id === fishId);
    state.fish[fishId]--;
    state.rubies += ft.sellPrice;
    updateHUD();
    renderInventory();
    playSound('gem');
}

// ============================================================
// ZORDLIST
// ============================================================
let zordListOpen = false;

document.getElementById('close-zordlist').addEventListener('click', toggleZordList);

function toggleZordList() {
    zordListOpen = !zordListOpen;
    document.getElementById('zordlist-overlay').style.display = zordListOpen ? 'flex' : 'none';
    state.paused = zordListOpen || state.inventoryOpen || worldMapOpen || quizProgressOpen || helpOpen || state.dialogueOpen;
    if (zordListOpen) renderZordList();
}

function showZordList() {
    zordListOpen = true;
    document.getElementById('zordlist-overlay').style.display = 'flex';
    state.paused = true;
    renderZordList();
}

function getZordLevel(zord) {
    // XP needed per level: level * 20
    return zord.level;
}

function getZordXpNeeded(zord) {
    return zord.level * 20;
}

function zordLevelUp(zord) {
    while (zord.xp >= getZordXpNeeded(zord)) {
        zord.xp -= getZordXpNeeded(zord);
        zord.level++;
        zord.maxHp += 5;
        zord.currentHp = zord.maxHp;
        zord.attack += 1;
        zord.power.damage += 2;
    }
}

// Grant XP to bench Zords after battles
function grantBenchXp(amount) {
    const xp = state.character.perk === 'scholar' ? amount * 2 : amount;
    state.zordBench.forEach(idx => {
        const z = state.zordList[idx];
        if (z) {
            z.xp += xp;
            zordLevelUp(z);
        }
    });
}

function renderZordList() {
    const container = document.getElementById('zordlist-items');
    if (state.zordList.length === 0) {
        container.innerHTML = '<div class="inv-item"><span class="inv-item-name" style="color:var(--text-dim)">No Zords caught yet. Buy ZordCages from Kira in town!</span></div>';
        return;
    }

    // Bench section
    const benchMax = 3;
    let html = `<div style="margin-bottom:10px;padding-bottom:8px;border-bottom:2px solid var(--border);">
        <span style="color:var(--gold);font-size:10px;">Zord Bench (${state.zordBench.length}/${benchMax}) - Bench Zords gain XP!</span></div>`;

    if (state.zordBench.length > 0) {
        state.zordBench.forEach(idx => {
            const z = state.zordList[idx];
            if (!z) return;
            const el = ELEMENTS[z.element];
            html += `<div class="inv-item" style="flex-wrap:wrap;gap:4px;background:rgba(245,200,66,0.05);border-left:3px solid ${el ? el.color : '#888'};">
                <span>${zordSpriteHTML(z.species || z.nickname, z.element)} <strong style="color:var(--gold)">${escapeHtml(z.nickname)}</strong> <span style="font-size:8px;color:var(--text-dim)">Lv.${z.level}</span></span>
                <span style="font-size:8px;color:${el ? el.color : '#888'}">${el ? el.icon + ' ' + el.name : ''}</span>
                <span style="font-size:7px;color:var(--text-dim)">HP:${z.currentHp}/${z.maxHp} ATK:${z.attack} | ${z.power.name} (${z.power.damage}dmg)</span>
                <span style="font-size:7px;color:var(--text-dim)">XP: ${z.xp}/${getZordXpNeeded(z)}</span>
                <button class="btn btn-secondary" style="font-size:7px;padding:3px 6px;" onclick="removeFromBench(${idx})">Remove</button>
            </div>`;
        });
    } else {
        html += '<div class="inv-item"><span style="color:var(--text-dim);font-size:8px">Bench is empty. Add Zords below!</span></div>';
    }

    html += `<div style="margin:10px 0 6px;border-bottom:1px solid var(--border);padding-bottom:4px;"><span style="color:var(--text-dim);font-size:9px;">All Zords (${state.zordList.length})</span></div>`;
    container.innerHTML = html;

    // All Zords
    state.zordList.forEach((zord, i) => {
        const el = ELEMENTS[zord.element];
        const onBench = state.zordBench.includes(i);
        const div = document.createElement('div');
        div.className = 'inv-item';
        div.style.cssText = 'flex-wrap:wrap;gap:4px;' + (onBench ? 'opacity:0.5;' : '');
        div.innerHTML = `
            <span>${zordSpriteHTML(zord.species || zord.nickname, zord.element)} <strong style="color:var(--gold)">${escapeHtml(zord.nickname)}</strong> <span style="font-size:8px;color:var(--text-dim)">Lv.${zord.level}</span></span>
            <span style="font-size:8px;color:${el ? el.color : '#888'}">${el ? el.icon + ' ' + el.name : ''}</span>
            <span style="font-size:7px;color:var(--text-dim)">${zord.species} | HP:${zord.currentHp}/${zord.maxHp} ATK:${zord.attack}</span>
            <span style="font-size:7px;color:var(--text-dim)">${zord.power.name} (${zord.power.damage} ${el ? el.name : ''} dmg)</span>
            <span style="display:flex;gap:3px;">
                ${!onBench && state.zordBench.length < benchMax ? `<button class="btn btn-primary" style="font-size:7px;padding:3px 6px;" onclick="addToBench(${i})">Bench</button>` : ''}
                ${onBench ? '<span style="font-size:7px;color:var(--gold);">ON BENCH</span>' : ''}
                <button class="btn btn-secondary" style="font-size:7px;padding:3px 6px;" onclick="renameZord(${i})">Rename</button>
            </span>`;
        container.appendChild(div);
    });

    // Discovery count
    const uniqueSpecies = new Set(state.zordList.map(z => z.species));
    const totalSpecies = ENEMIES.filter(e => e.catchRate > 0).length;
    const disc = document.createElement('div');
    disc.className = 'inv-item';
    disc.style.cssText = 'margin-top:8px;border-top:2px solid var(--border);padding-top:8px;';
    disc.innerHTML = `<span style="color:var(--text-dim);font-size:8px">${t('zordsCaught')}: ${uniqueSpecies.size} / ${totalSpecies}</span>`;
    container.appendChild(disc);
}

function addToBench(idx) {
    if (state.zordBench.length >= 3 || state.zordBench.includes(idx)) return;
    state.zordBench.push(idx);
    renderZordList();
}

function removeFromBench(idx) {
    state.zordBench = state.zordBench.filter(i => i !== idx);
    renderZordList();
}

function renameZord(index) {
    const zord = state.zordList[index];
    const rCanvas = document.getElementById('zordname-sprite');
    const rCtx = rCanvas.getContext('2d');
    rCtx.clearRect(0, 0, rCanvas.width, rCanvas.height);
    drawBattleEnemy(rCtx, 60, 65, { name: zord.species || zord.nickname, element: zord.element }, 0);
    document.getElementById('zordname-species').textContent = t('confirm') + zord.species;
    const nameInput = document.getElementById('zordname-input');
    nameInput.value = zord.nickname;
    document.getElementById('zordname-overlay').style.display = 'flex';
    setTimeout(() => { nameInput.focus(); nameInput.select(); }, 100);

    const confirmBtn = document.getElementById('zordname-confirm');
    const onConfirm = () => {
        confirmBtn.removeEventListener('click', onConfirm);
        nameInput.removeEventListener('keydown', onEnter);
        const newName = nameInput.value.trim();
        if (newName) zord.nickname = newName.slice(0, 16);
        document.getElementById('zordname-overlay').style.display = 'none';
        renderZordList();
    };
    const onEnter = (e) => { if (e.key === 'Enter') onConfirm(); };
    confirmBtn.addEventListener('click', onConfirm);
    nameInput.addEventListener('keydown', onEnter);
}

// ============================================================
// WORLD MAP
// ============================================================
let worldMapOpen = false;
const discoveredAreas = new Set(['cave']); // start with cave discovered

document.getElementById('close-worldmap').addEventListener('click', toggleWorldMap);

function toggleWorldMap() {
    worldMapOpen = !worldMapOpen;
    document.getElementById('worldmap-overlay').style.display = worldMapOpen ? 'flex' : 'none';
    state.paused = worldMapOpen || state.inventoryOpen || zordListOpen || quizProgressOpen || helpOpen || state.dialogueOpen;
    if (worldMapOpen) renderWorldMap();
}

// ============================================================
// HELP SCREEN
// ============================================================
let helpOpen = false;

document.getElementById('close-help').addEventListener('click', toggleHelp);

function toggleHelp() {
    helpOpen = !helpOpen;
    document.getElementById('help-overlay').style.display = helpOpen ? 'flex' : 'none';
    state.paused = helpOpen || worldMapOpen || state.inventoryOpen || zordListOpen || quizProgressOpen || state.dialogueOpen;
}

// ============================================================
// QUIZ PROGRESS PANEL
// ============================================================
let quizProgressOpen = false;

document.getElementById('close-quizprogress').addEventListener('click', toggleQuizProgress);

function toggleQuizProgress() {
    quizProgressOpen = !quizProgressOpen;
    document.getElementById('quizprogress-overlay').style.display = quizProgressOpen ? 'flex' : 'none';
    state.paused = quizProgressOpen || helpOpen || worldMapOpen || state.inventoryOpen || zordListOpen || state.dialogueOpen;
    if (quizProgressOpen) renderQuizProgress();
}

function renderQuizProgress() {
    const container = document.getElementById('quizprogress-items');
    container.innerHTML = '';
    initQuizMastery();

    // Summary
    let totalAnswered = 0, totalCorrect = 0;
    Object.values(state.quizMastery).forEach(m => {
        totalAnswered += m.answered;
        totalCorrect += m.correct;
    });
    const pct = totalAnswered > 0 ? Math.round(totalCorrect / totalAnswered * 100) : 0;
    const summary = document.createElement('div');
    summary.className = 'quiz-progress-summary';
    summary.innerHTML = `${t('quiz')}: <span style="color:var(--gold)">${totalAnswered}</span> | ` +
        `Correct: <span style="color:var(--success)">${totalCorrect}</span> | ` +
        `Accuracy: <span style="color:${pct >= 80 ? 'var(--success)' : 'var(--accent)'}">${pct}%</span>`;
    container.appendChild(summary);

    const unlocked = getUnlockedLessonIds();
    const levelNames = ['Basic', 'Classifier + Fallacy', 'Truth Tables + Patterns', 'Builder + Circuit'];
    const tierLabels = {
        'propositional-basics': 'Tier 1', 'truth-tables': 'Tier 1', 'implication': 'Tier 1',
        'equivalence': 'Tier 1', 'valid-reasoning': 'Tier 1',
        'predicate-logic': 'Tier 2', 'logical-proofs': 'Tier 2',
        'analyzing-arguments': 'Tier 2', 'language-ambiguity': 'Tier 2',
        'set-theory': 'Tier 3', 'boolean-algebra': 'Tier 3',
        'categorical-syllogisms': 'Tier 3', 'causal-reasoning': 'Tier 3',
        'modal-logic': 'Tier 4', 'paradoxes': 'Tier 4'
    };

    LOGIC_LESSONS.forEach(lesson => {
        const m = state.quizMastery[lesson.id] || { answered: 0, correct: 0, level: 0 };
        const isUnlocked = unlocked.includes(lesson.id);
        const div = document.createElement('div');
        div.className = 'quiz-progress-item' + (isUnlocked ? '' : ' locked');

        const accuracy = m.answered > 0 ? Math.round(m.correct / m.answered * 100) : 0;
        const tier = tierLabels[lesson.id] || '';

        div.innerHTML = `<span class="qp-title">${isUnlocked ? '' : '\u{1F512} '}${escapeHtml(lesson.title)}</span>` +
            `<span class="qp-stats">${tier} | Answered: ${m.answered} | Correct: ${m.correct} (${accuracy}%)` +
            `<span class="qp-level level-${m.level}">Lvl ${m.level}: ${levelNames[m.level] || 'Max'}</span></span>` +
            `<div class="qp-bar"><div class="qp-bar-fill" style="width:${accuracy}%"></div></div>`;
        container.appendChild(div);
    });
}

// Draw quiz progress icon
document.getElementById('btn-report-card').addEventListener('click', showReportCard);

function showReportCard() {
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:200;display:flex;align-items:center;justify-content:center;';

    const card = document.createElement('div');
    card.id = 'report-card-content';
    card.style.cssText = 'background:#f8f4e8;color:#222;font-family:"Press Start 2P",monospace;padding:30px;max-width:700px;width:95%;max-height:90vh;overflow-y:auto;border:4px solid #c4a040;';

    const today = new Date().toLocaleDateString();
    initQuizMastery();

    // Header
    card.innerHTML = `<div style="text-align:center;margin-bottom:20px;">
        <div style="font-size:18px;color:#1a1a3e;margin-bottom:6px;">REPORT CARD</div>
        <div style="font-size:11px;color:#444;">Student: <strong>${escapeHtml(state.name)}</strong> | Level: ${state.playerLevel}</div>
        <div style="font-size:9px;color:#888;">Date: ${today} | Topic: Introduction to Logic</div>
        <div style="font-size:9px;color:#888;">Play Time: ${formatPlayTime(state.playTime || 0)}</div>
    </div>`;

    // Overall summary
    let totalAns = 0, totalCorr = 0;
    Object.values(state.quizMastery).forEach(m => { totalAns += m.answered; totalCorr += m.correct; });
    const overallPct = totalAns > 0 ? Math.round(totalCorr / totalAns * 100) : 0;
    const grade = overallPct >= 90 ? 'A' : overallPct >= 80 ? 'B' : overallPct >= 70 ? 'C' : overallPct >= 60 ? 'D' : 'F';
    const gradeColor = grade === 'A' ? '#27ae60' : grade === 'B' ? '#2980b9' : grade === 'C' ? '#f39c12' : '#e74c3c';

    card.innerHTML += `<div style="display:flex;justify-content:space-between;align-items:center;padding:12px;background:#eee8d0;border:2px solid #c4a040;margin-bottom:16px;">
        <div>
            <div style="font-size:10px;color:#444;">Overall Score</div>
            <div style="font-size:9px;color:#888;">${totalCorr}/${totalAns} correct (${overallPct}%)</div>
        </div>
        <div style="font-size:36px;color:${gradeColor};font-weight:bold;">${grade}</div>
    </div>`;

    // Per-lesson breakdown
    const tierLabels = {
        'propositional-basics': 'Tier 1', 'truth-tables': 'Tier 1', 'implication': 'Tier 1',
        'equivalence': 'Tier 1', 'valid-reasoning': 'Tier 1',
        'predicate-logic': 'Tier 2', 'logical-proofs': 'Tier 2',
        'analyzing-arguments': 'Tier 2', 'language-ambiguity': 'Tier 2',
        'set-theory': 'Tier 3', 'boolean-algebra': 'Tier 3',
        'categorical-syllogisms': 'Tier 3', 'causal-reasoning': 'Tier 3',
        'modal-logic': 'Tier 4', 'paradoxes': 'Tier 4'
    };

    card.innerHTML += '<div style="font-size:11px;color:#1a1a3e;margin-bottom:8px;border-bottom:2px solid #c4a040;padding-bottom:4px;">Subject Breakdown</div>';

    // Identify strengths and weaknesses
    const lessonScores = [];
    LOGIC_LESSONS.forEach(lesson => {
        const m = state.quizMastery[lesson.id] || { answered: 0, correct: 0, level: 0 };
        if (m.answered === 0) return;
        const pct = Math.round(m.correct / m.answered * 100);
        const lGrade = pct >= 90 ? 'A' : pct >= 80 ? 'B' : pct >= 70 ? 'C' : pct >= 60 ? 'D' : 'F';
        const lColor = lGrade === 'A' ? '#27ae60' : lGrade === 'B' ? '#2980b9' : lGrade === 'C' ? '#f39c12' : '#e74c3c';
        const tier = tierLabels[lesson.id] || '';

        lessonScores.push({ id: lesson.id, title: lesson.title, pct, grade: lGrade, tier, answered: m.answered, correct: m.correct, level: m.level });

        card.innerHTML += `<div style="display:flex;justify-content:space-between;align-items:center;padding:6px 8px;border-bottom:1px solid #ddd;font-size:8px;">
            <div style="flex:1;">
                <span style="color:#888;">${tier}</span>
                <span style="color:#222;"> ${escapeHtml(lesson.title)}</span>
            </div>
            <div style="width:60px;text-align:center;color:#888;">${m.correct}/${m.answered}</div>
            <div style="width:40px;text-align:center;color:#888;">${pct}%</div>
            <div style="width:30px;text-align:center;font-size:12px;color:${lColor};font-weight:bold;">${lGrade}</div>
        </div>`;
    });

    // Strengths & Weaknesses
    const sorted = [...lessonScores].sort((a, b) => b.pct - a.pct);
    const strengths = sorted.filter(s => s.pct >= 80).slice(0, 3);
    const weaknesses = sorted.filter(s => s.pct < 70).sort((a, b) => a.pct - b.pct).slice(0, 3);

    card.innerHTML += '<div style="display:flex;gap:16px;margin-top:16px;">';

    // Strengths
    card.innerHTML += '<div style="flex:1;"><div style="font-size:10px;color:#27ae60;margin-bottom:6px;border-bottom:2px solid #27ae60;padding-bottom:3px;">Strengths</div>';
    if (strengths.length === 0) {
        card.innerHTML += '<div style="font-size:8px;color:#888;">Keep studying to find your strengths!</div>';
    } else {
        strengths.forEach(s => {
            card.innerHTML += `<div style="font-size:8px;color:#222;margin-bottom:3px;line-height:1.8;">${escapeHtml(s.title)} (${s.pct}%)</div>`;
        });
    }
    card.innerHTML += '</div>';

    // Weaknesses
    card.innerHTML += '<div style="flex:1;"><div style="font-size:10px;color:#e74c3c;margin-bottom:6px;border-bottom:2px solid #e74c3c;padding-bottom:3px;">Needs Practice</div>';
    if (weaknesses.length === 0) {
        card.innerHTML += '<div style="font-size:8px;color:#888;">Great job - no weak areas!</div>';
    } else {
        weaknesses.forEach(w => {
            card.innerHTML += `<div style="font-size:8px;color:#222;margin-bottom:3px;line-height:1.8;">${escapeHtml(w.title)} (${w.pct}%)</div>`;
        });
    }
    card.innerHTML += '</div></div>';

    // Most-missed questions
    const qStats = state.questionStats || {};
    const missed = Object.values(qStats)
        .filter(qs => qs.attempts >= 2 && qs.correct / qs.attempts < 0.5)
        .sort((a, b) => (a.correct / a.attempts) - (b.correct / b.attempts))
        .slice(0, 5);

    if (missed.length > 0) {
        card.innerHTML += '<div style="font-size:10px;color:#e74c3c;margin-top:16px;margin-bottom:6px;border-bottom:2px solid #e74c3c;padding-bottom:3px;">Most Missed Questions</div>';
        missed.forEach(mq => {
            const mqPct = Math.round(mq.correct / mq.attempts * 100);
            const lessonName = LOGIC_LESSONS.find(l => l.id === mq.lessonId);
            card.innerHTML += `<div style="font-size:7px;color:#444;margin-bottom:4px;line-height:1.8;padding:4px;background:#f0e8d8;">
                <span style="color:#888;">[${lessonName ? escapeHtml(lessonName.title).slice(0, 25) : mq.lessonId}]</span>
                "${escapeHtml(mq.q)}" — ${mq.correct}/${mq.attempts} (${mqPct}%)
            </div>`;
        });
    }

    // Runes collected
    const runeCount = (state.collectedRunes || []).length;
    card.innerHTML += `<div style="font-size:9px;color:#444;margin-top:16px;padding:8px;background:#eee8d0;border:1px solid #c4a040;">
        Logic Runes: ${runeCount}/${LOGIC_RUNES.length} | Zords Caught: ${state.zordList.length} | Challenge Best: ${state.challengeBest || 0} pts
    </div>`;

    // Buttons
    const btnRow = document.createElement('div');
    btnRow.style.cssText = 'display:flex;gap:10px;margin-top:16px;justify-content:center;';

    const dlBtn = document.createElement('button');
    dlBtn.className = 'btn btn-primary';
    dlBtn.style.cssText = 'font-size:9px;padding:8px 16px;background:#1a1a3e;color:#f5c842;';
    dlBtn.textContent = t('downloadPdf');
    dlBtn.addEventListener('click', () => downloadReportCardPDF());
    // The PDF needs a pop-up print window, which the iPhone/iPad app blocks: website only
    const inApp = !!(window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform());
    if (!inApp) btnRow.appendChild(dlBtn);

    const closeBtn = document.createElement('button');
    closeBtn.className = 'btn btn-secondary';
    closeBtn.style.cssText = 'font-size:9px;padding:8px 16px;';
    closeBtn.textContent = t('close');
    closeBtn.addEventListener('click', () => overlay.remove());
    btnRow.appendChild(closeBtn);

    card.appendChild(btnRow);
    overlay.appendChild(card);
    document.body.appendChild(overlay);
}

function downloadReportCardPDF() {
    const card = document.getElementById('report-card-content');
    if (!card) return;

    // Use print-based PDF generation
    const printWindow = window.open('', '_blank');
    const today = new Date().toLocaleDateString().replace(/\//g, '-');
    const title = `${state.name} - ${today} - Introduction to Logic - Report Card`;

    printWindow.document.write(`<!DOCTYPE html><html><head><title>${escapeHtml(title)}</title>
    <style>
        @import url('https://fonts.googleapis.com/css2?family=Press+Start+2P&display=swap');
        body { font-family: 'Press Start 2P', 'Courier New', monospace; padding: 20px; background: #fff; }
        @media print { body { padding: 10px; } }
    </style></head><body>`);
    printWindow.document.write(card.innerHTML);
    // Remove the download/close buttons from print
    printWindow.document.write('<script>document.querySelectorAll("button").forEach(b=>b.remove());<\/script>');
    printWindow.document.write('</body></html>');
    printWindow.document.close();

    // Auto-trigger print dialog (which offers Save as PDF)
    setTimeout(() => printWindow.print(), 500);
}

(function drawQuizIcon() {
    const el = document.getElementById('icon-quiz');
    if (!el) return;
    const c = el.getContext('2d');
    function px(x, y, w, h, color) { c.fillStyle = color; c.fillRect(x, y, w, h); }
    // Book/clipboard shape
    px(4, 2, 12, 16, '#5588cc');
    px(5, 3, 10, 14, '#6a9ae0');
    // Lines (quiz questions)
    px(6, 5, 7, 1, '#fff');
    px(6, 8, 7, 1, '#fff');
    px(6, 11, 7, 1, '#fff');
    // Checkmarks
    px(14, 4, 2, 2, '#4ecca3');
    px(14, 7, 2, 2, '#4ecca3');
    px(14, 10, 2, 2, '#f5c842');
})();

// Track area discovery on transitions
function discoverArea(loc) {
    discoveredAreas.add(loc);
}

function renderWorldMap() {
    const canvas = document.getElementById('worldmap-canvas');
    const c = canvas.getContext('2d');
    const W = 480, H = 360;
    canvas.width = W;
    canvas.height = H;

    const P = 2; // pixel size for map details

    // Map regions as landscape tiles
    const regions = [
        { id: 'cave', name: 'The Cave', x: 10, y: 120, w: 120, h: 100,
          draw: (c, x, y, w, h) => {
            // Dark cave terrain
            c.fillStyle = '#2a2840'; c.fillRect(x, y, w, h);
            // Rocky texture
            for (let dy = 0; dy < h; dy += 6) for (let dx = 0; dx < w; dx += 8) {
                c.fillStyle = `rgb(${34 + (dx*3+dy*7)%10},${30 + (dx*5+dy*3)%8},${48 + (dx+dy*2)%10})`;
                c.fillRect(x + dx, y + dy, 6, 4);
            }
            // Cave entrance (dark hole)
            c.fillStyle = '#0a0814'; c.fillRect(x + 40, y + 30, 40, 30);
            c.fillStyle = '#16142a'; c.fillRect(x + 35, y + 25, 50, 8);
            // Rocks around entrance
            c.fillStyle = '#3a3650'; c.fillRect(x + 30, y + 20, 12, 45);
            c.fillRect(x + 78, y + 20, 12, 45);
            // Crystals
            c.fillStyle = '#8060c0'; c.fillRect(x + 20, y + 50, 4, 8);
            c.fillStyle = '#a080e0'; c.fillRect(x + 90, y + 40, 3, 6);
            c.fillStyle = '#7050b0'; c.fillRect(x + 60, y + 70, 5, 10);
          }
        },
        { id: 'town', name: 'Logic Land Town', x: 140, y: 80, w: 150, h: 140,
          draw: (c, x, y, w, h) => {
            // Green grass base
            c.fillStyle = '#3a8044'; c.fillRect(x, y, w, h);
            for (let dy = 0; dy < h; dy += 4) for (let dx = 0; dx < w; dx += 4) {
                if ((dx + dy) % 8 === 0) { c.fillStyle = '#348038'; c.fillRect(x + dx, y + dy, 3, 2); }
            }
            // Paths (cross)
            c.fillStyle = '#b0a058'; c.fillRect(x, y + h/2 - 4, w, 8);
            c.fillRect(x + w/2 - 4, y, 8, h);
            // Buildings
            // Store
            c.fillStyle = '#c4a060'; c.fillRect(x + 20, y + 16, 28, 20);
            c.fillStyle = '#2060a0'; c.fillRect(x + 18, y + 10, 32, 10);
            c.fillStyle = '#3a2010'; c.fillRect(x + 30, y + 28, 8, 8);
            // Build site
            c.fillStyle = '#6a8a50'; c.fillRect(x + 90, y + 16, 28, 20);
            c.fillStyle = '#506838'; c.fillRect(x + 88, y + 10, 32, 10);
            // Houses
            c.fillStyle = '#b0885a'; c.fillRect(x + 15, y + 90, 20, 16);
            c.fillStyle = '#a04030'; c.fillRect(x + 13, y + 86, 24, 8);
            c.fillStyle = '#b0885a'; c.fillRect(x + 110, y + 90, 20, 16);
            c.fillStyle = '#a04030'; c.fillRect(x + 108, y + 86, 24, 8);
            // Pond
            c.fillStyle = '#2070a0'; c.fillRect(x + 55, y + 100, 30, 16);
            c.fillStyle = '#3090b8'; c.fillRect(x + 58, y + 103, 24, 10);
            // Trees
            for (const tx of [8, 50, 80, 130]) {
                c.fillStyle = '#1a5020'; c.fillRect(x + tx, y + 50, 10, 10);
                c.fillStyle = '#287030'; c.fillRect(x + tx + 2, y + 48, 6, 8);
            }
          }
        },
        { id: 'island', name: 'Mystery Island', x: 30, y: 5, w: 90, h: 65,
          draw: (c, x, y, w, h) => {
            // Ocean
            c.fillStyle = '#1a6090'; c.fillRect(x, y, w, h);
            for (let dx = 0; dx < w; dx += 8) {
                c.fillStyle = '#2080b0'; c.fillRect(x + dx, y + h * 0.2, 6, 2);
                c.fillStyle = '#3098c8'; c.fillRect(x + dx + 3, y + h * 0.6, 5, 2);
            }
            // Island landmass (rounded)
            c.fillStyle = '#e0c888';
            c.fillRect(x + 15, y + 15, w - 30, h - 25);
            c.fillRect(x + 20, y + 12, w - 40, 5);
            c.fillRect(x + 20, y + h - 12, w - 40, 5);
            // Grass center
            c.fillStyle = '#3a8044';
            c.fillRect(x + 22, y + 20, w - 44, h - 38);
            // Palm trees
            c.fillStyle = '#2a5020';
            c.fillRect(x + 20, y + 18, 5, 8); c.fillRect(x + 18, y + 16, 9, 5);
            c.fillRect(x + w - 25, y + 20, 5, 8); c.fillRect(x + w - 27, y + 18, 9, 5);
            // Hut
            c.fillStyle = '#8e6e53'; c.fillRect(x + 35, y + 22, 12, 8);
            c.fillStyle = '#a07a50'; c.fillRect(x + 36, y + 20, 10, 4);
          }
        },
        { id: 'beach', name: 'Coral Cove Beach', x: 160, y: 10, w: 110, h: 60,
          draw: (c, x, y, w, h) => {
            // Sand base
            c.fillStyle = '#e0c888'; c.fillRect(x, y + h * 0.4, w, h * 0.6);
            for (let dy = Math.floor(h * 0.4); dy < h; dy += 4) for (let dx = 0; dx < w; dx += 6) {
                if ((dx + dy) % 10 === 0) { c.fillStyle = '#d4b870'; c.fillRect(x + dx, y + dy, 4, 3); }
            }
            // Ocean
            c.fillStyle = '#1a6090'; c.fillRect(x, y, w, h * 0.4);
            for (let dx = 0; dx < w; dx += 8) {
                c.fillStyle = '#2080b0'; c.fillRect(x + dx, y + h * 0.15, 6, 2);
                c.fillStyle = '#3098c8'; c.fillRect(x + dx + 3, y + h * 0.3, 5, 2);
            }
            // Wavy shore
            for (let dx = 0; dx < w; dx += 3) {
                const wy = Math.sin(dx * 0.2) * 3;
                c.fillStyle = '#c0e8f8'; c.fillRect(x + dx, y + h * 0.38 + wy, 3, 2);
            }
            // Palm trees
            c.fillStyle = '#2a5020'; c.fillRect(x + 10, y + h * 0.45, 6, 8);
            c.fillStyle = '#3a7030'; c.fillRect(x + 8, y + h * 0.42, 10, 6);
            c.fillStyle = '#2a5020'; c.fillRect(x + 80, y + h * 0.5, 6, 8);
            c.fillStyle = '#3a7030'; c.fillRect(x + 78, y + h * 0.47, 10, 6);
            // Dock
            c.fillStyle = '#7a5a38'; c.fillRect(x + 60, y + h * 0.2, 4, h * 0.4);
            c.fillRect(x + 56, y + h * 0.18, 12, 3);
            // Seashells
            c.fillStyle = '#f0d0a0'; c.fillRect(x + 30, y + h * 0.7, 3, 3);
            c.fillStyle = '#e8c090'; c.fillRect(x + 50, y + h * 0.6, 3, 3);
          }
        },
        { id: 'zordarena', name: 'Zord Arena', x: 250, y: 170, w: 80, h: 50,
          draw: (c, x, y, w, h) => {
            // Arena floor (reddish carpet)
            c.fillStyle = '#5a2020'; c.fillRect(x, y, w, h);
            for (let dy = 0; dy < h; dy += 4) for (let dx = 0; dx < w; dx += 4) {
                if ((dx + dy) % 8 === 0) { c.fillStyle = '#6a2828'; c.fillRect(x + dx, y + dy, 3, 2); }
            }
            // Arena circle
            c.fillStyle = '#4a1818'; c.beginPath(); c.arc(x + 20, y + h/2, 12, 0, Math.PI*2); c.fill();
            c.strokeStyle = '#f5c842'; c.lineWidth = 1; c.beginPath(); c.arc(x + 20, y + h/2, 12, 0, Math.PI*2); c.stroke();
            // Hospital cross
            c.fillStyle = '#4ecca3'; c.fillRect(x + 52, y + h/2 - 6, 4, 12); c.fillRect(x + 48, y + h/2 - 2, 12, 4);
            // Pillars
            c.fillStyle = '#6a5a90'; c.fillRect(x + 2, y + 2, 6, h - 4); c.fillRect(x + w - 8, y + 2, 6, h - 4);
          }
        },
        { id: 'mountains', name: 'Iron Peak Mountains', x: 150, y: 230, w: 130, h: 80,
          draw: (c, x, y, w, h) => {
            // Rocky base
            c.fillStyle = '#5a5a50'; c.fillRect(x, y, w, h);
            for (let dy = 0; dy < h; dy += 4) for (let dx = 0; dx < w; dx += 6) {
                const shade = 70 + (dx * 3 + dy * 5) % 20;
                c.fillStyle = `rgb(${shade},${shade - 2},${shade - 10})`;
                c.fillRect(x + dx, y + dy, 5, 3);
            }
            // Mountain peaks (triangles)
            for (const [px2, pw, ph2] of [[20, 40, 50], [60, 50, 60], [100, 35, 45]]) {
                c.fillStyle = '#6a6a60';
                c.beginPath(); c.moveTo(x + px2, y + h * 0.8); c.lineTo(x + px2 + pw/2, y + h * 0.8 - ph2); c.lineTo(x + px2 + pw, y + h * 0.8); c.closePath(); c.fill();
                c.fillStyle = '#7a7a70';
                c.beginPath(); c.moveTo(x + px2 + 5, y + h * 0.8); c.lineTo(x + px2 + pw/2, y + h * 0.8 - ph2 + 5); c.lineTo(x + px2 + pw - 5, y + h * 0.8); c.closePath(); c.fill();
                // Snow caps
                c.fillStyle = '#e0e8f0';
                c.beginPath(); c.moveTo(x + px2 + pw/2 - 8, y + h * 0.8 - ph2 + 14); c.lineTo(x + px2 + pw/2, y + h * 0.8 - ph2); c.lineTo(x + px2 + pw/2 + 8, y + h * 0.8 - ph2 + 14); c.closePath(); c.fill();
            }
            // Pine trees
            c.fillStyle = '#1a4a20';
            for (const tx of [8, 45, 85, 115]) {
                c.fillRect(x + tx, y + h * 0.65, 4, 10);
                c.fillRect(x + tx - 3, y + h * 0.6, 10, 6);
                c.fillRect(x + tx - 1, y + h * 0.55, 6, 5);
            }
            // Alpine lake
            c.fillStyle = '#2070a0'; c.fillRect(x + 55, y + h * 0.7, 20, 8);
            c.fillStyle = '#3090b8'; c.fillRect(x + 58, y + h * 0.72, 14, 4);
          }
        },
        { id: 'peak_1', name: 'Foothills', x: 290, y: 235, w: 35, h: 30,
          draw: (c, x, y, w, h) => { c.fillStyle = '#5a5a4a'; c.fillRect(x, y, w, h); c.fillStyle = '#6a6a58'; c.fillRect(x+4, y+4, w-8, h-8); c.fillStyle = '#4a4a3a'; c.fillRect(x+8, y+10, 10, 6); c.fillRect(x+20, y+6, 8, 5); } },
        { id: 'peak_2', name: 'P2', x: 290, y: 268, w: 35, h: 25,
          draw: (c, x, y, w, h) => { c.fillStyle = '#4a5040'; c.fillRect(x, y, w, h); c.fillStyle = '#1a4a20'; for (let dx=4;dx<w-4;dx+=8) { c.fillRect(x+dx, y+4, 6, 8); c.fillRect(x+dx+2, y+2, 4, 6); } } },
        { id: 'peak_3', name: 'P3', x: 290, y: 296, w: 35, h: 25,
          draw: (c, x, y, w, h) => { c.fillStyle = '#687888'; c.fillRect(x, y, w, h); c.fillStyle = '#e0e8f0'; c.fillRect(x+2, y+2, w-4, 6); c.fillStyle = '#88c8e0'; c.fillRect(x+10, y+12, 14, 6); } },
        { id: 'peak_4', name: 'P4', x: 290, y: 324, w: 35, h: 25,
          draw: (c, x, y, w, h) => { c.fillStyle = '#707068'; c.fillRect(x, y, w, h); c.fillStyle = '#e0e8f0'; c.fillRect(x+4, y+2, 8, 4); c.fillRect(x+18, y+6, 10, 3); c.fillStyle = '#505048'; c.fillRect(x+8, y+10, 6, 8); c.fillRect(x+20, y+14, 8, 6); } },
        { id: 'peak_5', name: 'Summit', x: 288, y: 352, w: 38, h: 30,
          draw: (c, x, y, w, h) => {
            c.fillStyle = '#c0c8d0'; c.fillRect(x, y, w, h);
            c.fillStyle = '#e0e8f0'; c.fillRect(x+2, y+2, w-4, h-4);
            // Boss marker
            c.fillStyle = '#c02020'; c.beginPath(); c.arc(x+w/2, y+h/2, 6, 0, Math.PI*2); c.fill();
            c.fillStyle = '#ff4040'; c.beginPath(); c.arc(x+w/2, y+h/2, 3, 0, Math.PI*2); c.fill();
          }
        },
        { id: 'forest', name: 'Enchanted Forest', x: 300, y: 80, w: 120, h: 140,
          draw: (c, x, y, w, h) => {
            // Dense dark green
            c.fillStyle = '#2a5a27'; c.fillRect(x, y, w, h);
            // Many trees
            for (let dy = 0; dy < h; dy += 14) for (let dx = 0; dx < w; dx += 12) {
                const shade = 20 + (dx * 3 + dy * 7) % 20;
                c.fillStyle = `rgb(${shade},${shade + 40},${shade - 5})`;
                c.fillRect(x + dx, y + dy, 10, 12);
                c.fillStyle = `rgb(${shade + 10},${shade + 50},${shade + 5})`;
                c.fillRect(x + dx + 2, y + dy, 6, 8);
            }
            // Path through
            c.fillStyle = '#8a7a40'; c.fillRect(x, y + h/2 - 3, w, 6);
            // Clearings
            c.fillStyle = '#3a7a38'; c.fillRect(x + 40, y + 30, 30, 20);
            c.fillStyle = '#3a7a38'; c.fillRect(x + 20, y + 80, 25, 18);
            // Flowers
            c.fillStyle = '#e84393'; c.fillRect(x + 45, y + 35, 3, 3);
            c.fillStyle = '#ffd93d'; c.fillRect(x + 55, y + 40, 3, 3);
            c.fillStyle = '#6c5ce7'; c.fillRect(x + 30, y + 88, 3, 3);
          }
        },
        { id: 'temple_1', name: 'Temple', x: 430, y: 30, w: 40, h: 40,
          draw: (c, x, y, w, h) => { drawTempleRegion(c, x, y, w, h, '#4a3f6b', 1); } },
        { id: 'temple_2', name: 'F2', x: 430, y: 75, w: 40, h: 35,
          draw: (c, x, y, w, h) => { drawTempleRegion(c, x, y, w, h, '#2c2c4a', 2); } },
        { id: 'temple_3', name: 'F3', x: 430, y: 115, w: 40, h: 35,
          draw: (c, x, y, w, h) => { drawTempleRegion(c, x, y, w, h, '#5c4033', 3); } },
        { id: 'temple_4', name: 'F4', x: 430, y: 155, w: 40, h: 35,
          draw: (c, x, y, w, h) => { drawTempleRegion(c, x, y, w, h, '#2a4a5a', 4); } },
        { id: 'temple_5', name: 'F5', x: 430, y: 195, w: 40, h: 35,
          draw: (c, x, y, w, h) => { drawTempleRegion(c, x, y, w, h, '#3d2020', 5); } },
        { id: 'temple_6', name: 'F6', x: 430, y: 235, w: 40, h: 35,
          draw: (c, x, y, w, h) => { drawTempleRegion(c, x, y, w, h, '#101028', 6); } },
        { id: 'temple_7', name: 'Sanctum', x: 430, y: 275, w: 40, h: 40,
          draw: (c, x, y, w, h) => { drawTempleRegion(c, x, y, w, h, '#2d1a4a', 7); } }
    ];

    function drawTempleRegion(c, x, y, w, h, baseColor, floor) {
        c.fillStyle = baseColor; c.fillRect(x, y, w, h);
        // Brick pattern
        for (let dy = 0; dy < h; dy += 6) {
            const off = (Math.floor(dy / 6) % 2) * 8;
            for (let dx = 0; dx < w; dx += 16) {
                c.fillStyle = 'rgba(0,0,0,0.15)';
                c.fillRect(x + (dx + off) % w, y + dy, 1, 6);
            }
            c.fillRect(x, y + dy + 5, w, 1);
        }
        // Floor accent
        if (floor === 5) { c.fillStyle = '#cc3300'; c.fillRect(x + 10, y + 12, 20, 8); } // lava
        if (floor === 4) { c.fillStyle = '#88c8e0'; c.fillRect(x + 8, y + 10, 16, 6); }  // ice
        if (floor === 7) { // portal
            c.fillStyle = '#8040c0'; c.beginPath();
            c.arc(x + w/2, y + h/2, 8, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#b080f0'; c.beginPath();
            c.arc(x + w/2, y + h/2, 4, 0, Math.PI * 2); c.fill();
        }
        // Pillars
        c.fillStyle = 'rgba(255,255,255,0.1)';
        c.fillRect(x + 4, y + 2, 3, h - 4);
        c.fillRect(x + w - 7, y + 2, 3, h - 4);
    }

    // Background (ocean/void)
    c.fillStyle = '#08081a'; c.fillRect(0, 0, W, H);
    // Surrounding terrain (mountains/hills)
    for (let y2 = 0; y2 < H; y2 += 4) for (let x2 = 0; x2 < W; x2 += 4) {
        const n = Math.sin(x2 * 0.03 + y2 * 0.02) * 0.5 + Math.sin(x2 * 0.01 - y2 * 0.03) * 0.3;
        const shade = Math.floor(12 + n * 6);
        c.fillStyle = `rgb(${shade},${shade + 2},${shade + 6})`;
        c.fillRect(x2, y2, 4, 4);
    }

    // Draw path connections
    function drawConnection(a, next) {
        if (!discoveredAreas.has(a.id) || !discoveredAreas.has(next.id)) return;
        c.strokeStyle = '#8a7a40';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(a.x + a.w / 2, a.y + a.h / 2);
        c.lineTo(next.x + next.w / 2, next.y + next.h / 2);
        c.stroke();
        c.strokeStyle = '#a89850';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(a.x + a.w / 2, a.y + a.h / 2);
        c.lineTo(next.x + next.w / 2, next.y + next.h / 2);
        c.stroke();
    }
    regions.forEach(a => {
        const nexts = regions.filter(r => {
            if (a.id === 'cave') return r.id === 'town';
            if (a.id === 'town') return r.id === 'forest' || r.id === 'beach' || r.id === 'mountains' || r.id === 'zordarena';
            if (a.id === 'beach') return r.id === 'island';
            if (a.id === 'mountains') return r.id === 'peak_1';
            if (a.id === 'forest') return r.id === 'temple_1';
            if (a.id.startsWith('peak_')) {
                const n = parseInt(a.id.split('_')[1]) + 1;
                return r.id === 'peak_' + n;
            }
            if (a.id.startsWith('temple_')) {
                const n = parseInt(a.id.split('_')[1]) + 1;
                return r.id === 'temple_' + n;
            }
            return false;
        });
        nexts.forEach(next => drawConnection(a, next));
    });

    // Draw regions
    regions.forEach(a => {
        const discovered = discoveredAreas.has(a.id);
        const isCurrent = state.location === a.id;

        if (discovered) {
            a.draw(c, a.x, a.y, a.w, a.h);
        } else {
            // Greyed out - dark with noise
            c.fillStyle = '#151520';
            c.fillRect(a.x, a.y, a.w, a.h);
            for (let dy = 0; dy < a.h; dy += 4) for (let dx = 0; dx < a.w; dx += 4) {
                if ((dx + dy) % 8 === 0) { c.fillStyle = '#1a1a28'; c.fillRect(a.x + dx, a.y + dy, 3, 3); }
            }
            c.fillStyle = '#333';
            c.font = '10px "Press Start 2P", monospace';
            c.textAlign = 'center'; c.textBaseline = 'middle';
            c.fillText('?', a.x + a.w / 2, a.y + a.h / 2);
        }

        // Border
        c.strokeStyle = isCurrent ? '#f5c842' : discovered ? '#555' : '#222';
        c.lineWidth = isCurrent ? 3 : 1;
        c.strokeRect(a.x, a.y, a.w, a.h);

        // Current pulse
        if (isCurrent) {
            c.strokeStyle = `rgba(245, 200, 66, ${0.3 + Math.sin(Date.now() * 0.005) * 0.2})`;
            c.lineWidth = 2;
            c.strokeRect(a.x - 2, a.y - 2, a.w + 4, a.h + 4);
        }

        // Name label
        if (discovered) {
            c.font = `${a.w > 60 ? '6' : '5'}px "Press Start 2P", monospace`;
            c.textAlign = 'center'; c.textBaseline = 'top';
            // Shadow
            c.fillStyle = '#000';
            c.fillText(a.name, a.x + a.w / 2 + 1, a.y + a.h + 3);
            c.fillStyle = isCurrent ? '#f5c842' : '#aaa';
            c.fillText(a.name, a.x + a.w / 2, a.y + a.h + 2);
        }

        // Player marker (blinking)
        if (isCurrent && Math.floor(Date.now() / 400) % 2 === 0) {
            const mx = a.x + a.w / 2, my = a.y + a.h / 2;
            c.fillStyle = state.character.color;
            c.fillRect(mx - 4, my - 6, 8, 10);
            c.fillStyle = '#ffd5a3';
            c.fillRect(mx - 3, my - 9, 6, 5);
            c.fillStyle = state.character.hair;
            c.fillRect(mx - 3, my - 11, 6, 3);
        }
    });

    // Title banner
    c.fillStyle = 'rgba(0,0,0,0.7)';
    c.fillRect(0, 0, W, 18);
    c.fillStyle = '#f5c842';
    c.font = '8px "Press Start 2P", monospace';
    c.textAlign = 'center'; c.textBaseline = 'middle';
    c.fillText('LOGIC  LAND  -  WORLD  MAP', W / 2, 9);

    // Legend
    const legendEl = document.getElementById('worldmap-legend');
    const disc = regions.filter(a => discoveredAreas.has(a.id)).length;
    legendEl.textContent = `Areas: ${disc}/${regions.length} | [M] Close`;
}

// ============================================================
// INPUT HANDLING
// ============================================================
const keys = {};

// ============================================================
// TESTING MODE
// ============================================================
function updateTestingIndicator() {
    let el = document.getElementById('testing-indicator');
    if (state.testingMode) {
        if (!el) {
            el = document.createElement('div');
            el.id = 'testing-indicator';
            el.style.cssText = 'position:fixed;bottom:8px;right:8px;z-index:9999;font-family:"Press Start 2P",monospace;font-size:10px;color:#e94560;background:rgba(0,0,0,0.7);padding:4px 10px;border:1px solid #e94560;pointer-events:none;';
            el.textContent = t('testing');
            document.body.appendChild(el);
        }
        el.style.display = 'block';
    } else if (el) {
        el.style.display = 'none';
    }
}

function showTestWarpMenu() {
    // Build list of all warp targets
    const locations = Object.keys(MAPS);
    const overlay = document.createElement('div');
    overlay.id = 'test-warp-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:10000;display:flex;align-items:center;justify-content:center;';

    const box = document.createElement('div');
    box.style.cssText = 'background:#0f3460;border:3px solid #e94560;padding:20px;max-width:500px;width:90%;max-height:80vh;overflow-y:auto;font-family:"Press Start 2P",monospace;';

    const title = document.createElement('div');
    title.style.cssText = 'color:#e94560;font-size:12px;margin-bottom:14px;text-align:center;';
    title.textContent = 'WARP TO (TESTING)';
    box.appendChild(title);

    locations.forEach(loc => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.style.cssText = 'font-size:9px;padding:8px 12px;margin-bottom:4px;width:100%;text-align:left;';
        btn.textContent = getLocationName(loc) + (loc === state.location ? ' *' : '');
        if (loc === state.location) btn.style.borderColor = '#f5c842';
        btn.addEventListener('click', () => {
            overlay.remove();
            state.location = loc;
            state.playerCol = Math.floor(COLS / 2);
            state.playerRow = Math.floor(ROWS / 2);
            discoverArea(loc);
            showScreen('game');
            updateHUD();
        });
        box.appendChild(btn);
    });

    // Cancel
    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn btn-secondary';
    cancelBtn.style.cssText = 'font-size:9px;margin-top:10px;width:100%;';
    cancelBtn.textContent = t('cancel');
    cancelBtn.addEventListener('click', () => overlay.remove());
    box.appendChild(cancelBtn);

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    // Escape to close
    const closeHandler = (ev) => {
        if (ev.key === 'Escape') {
            overlay.remove();
            document.removeEventListener('keydown', closeHandler);
        }
    };
    document.addEventListener('keydown', closeHandler);
}

function showTestZordPicker() {
    const overlay = document.createElement('div');
    overlay.id = 'test-zord-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.9);z-index:10000;display:flex;align-items:center;justify-content:center;';

    const box = document.createElement('div');
    box.style.cssText = 'background:#0f3460;border:3px solid #e94560;padding:20px;max-width:500px;width:90%;max-height:80vh;overflow-y:auto;font-family:"Press Start 2P",monospace;';

    const title = document.createElement('div');
    title.style.cssText = 'color:#e94560;font-size:12px;margin-bottom:14px;text-align:center;';
    title.textContent = 'ADD ZORD (TESTING)';
    box.appendChild(title);

    ENEMIES.forEach((enemy, i) => {
        if (enemy.catchRate <= 0) return; // skip uncatchable bosses
        const el = ELEMENTS[enemy.element];
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.style.cssText = 'font-size:8px;padding:6px 10px;margin-bottom:3px;width:100%;text-align:left;';
        btn.innerHTML = `${zordSpriteHTML(enemy.name, enemy.element, 24)} ${escapeHtml(enemy.name)} <span style="color:${el.color}">${el.icon}</span> HP:${enemy.hp} ATK:${enemy.attack}`;
        btn.addEventListener('click', () => {
            state.zordList.push({
                nickname: enemy.name,
                species: enemy.name,
                sprite: enemy.sprite,
                maxHp: enemy.hp,
                currentHp: enemy.hp,
                attack: enemy.attack,
                element: enemy.element,
                power: { ...enemy.power },
                level: 1, xp: 0,
                catchLocation: 'testing'
            });
            if (state.zordBench.length < 3) {
                state.zordBench.push(state.zordList.length - 1);
            }
            playSound('gem');
            overlay.remove();
        });
        box.appendChild(btn);
    });

    const cancelBtn = document.createElement('button');
    cancelBtn.className = 'btn btn-secondary';
    cancelBtn.style.cssText = 'font-size:9px;margin-top:10px;width:100%;';
    cancelBtn.textContent = t('cancel');
    cancelBtn.addEventListener('click', () => overlay.remove());
    box.appendChild(cancelBtn);

    overlay.appendChild(box);
    document.body.appendChild(overlay);

    const closeHandler = (ev) => {
        if (ev.key === 'Escape') {
            overlay.remove();
            document.removeEventListener('keydown', closeHandler);
        }
    };
    document.addEventListener('keydown', closeHandler);
}

document.addEventListener('keydown', (e) => {
    keys[e.key.toLowerCase()] = true;

    // K+B combo: toggle touch controls
    if ((e.key.toLowerCase() === 'k' && keys['b']) || (e.key.toLowerCase() === 'b' && keys['k'])) {
        window._touchHidden = !window._touchHidden;
        const toggleEl = document.getElementById('touch-toggle');
        if (toggleEl) toggleEl.textContent = window._touchHidden ? 'SHOW' : 'CTRL';
        e.preventDefault();
        return;
    }

    // Inventory toggle
    if (e.key.toLowerCase() === 'i' && state.screen === 'game') {
        toggleInventory();
        e.preventDefault();
        return;
    }

    // ZordList toggle
    if (e.key.toLowerCase() === 'z' && state.screen === 'game') {
        toggleZordList();
        e.preventDefault();
        return;
    }

    // World Map toggle
    if (e.key.toLowerCase() === 'm' && state.screen === 'game') {
        toggleWorldMap();
        e.preventDefault();
        return;
    }

    // Quiz Progress toggle
    if (e.key.toLowerCase() === 'q' && state.screen === 'game') {
        toggleQuizProgress();
        e.preventDefault();
        return;
    }

    // Help toggle
    if (e.key.toLowerCase() === 'h' && state.screen === 'game') {
        toggleHelp();
        e.preventDefault();
        return;
    }

    // House interior controls
    if (houseInterior && state.screen === 'game') {
        if (e.key === ' ' || e.key.toLowerCase() === 'e') {
            if (state.dialogueOpen) { advanceDialogue(); }
            else { searchHouseSpot(); }
            e.preventDefault();
            return;
        }
        if (e.key === 'Escape') {
            exitHouse();
            e.preventDefault();
            return;
        }
    }

    // Interact
    if ((e.key === ' ' || e.key.toLowerCase() === 'e') && state.screen === 'game') {
        if (state.dialogueOpen) {
            advanceDialogue();
        } else if (!state.paused) {
            tryInteract();
        }
        e.preventDefault();
    }

    // Testing mode toggle: hold Escape + press Delete (or Backspace on Mac)
    if ((e.key === 'Delete' || e.key === 'Backspace') && keys['escape']) {
        state.testingMode = !state.testingMode;
        updateTestingIndicator();
        e.preventDefault();
        e.stopImmediatePropagation();
        return;
    }

    // Testing commands (0 + number) — only when testing mode is on
    if (state.testingMode && keys['0']) {
        if (e.key === '1') {
            state.rubies += 100;
            updateHUD();
            playSound('gem');
            e.preventDefault();
            return;
        }
        if (e.key === '2') {
            // Escape battle / skip quiz
            if (state.screen === 'quiz') {
                state.quizIndex = state.quizTotal;
                state._spaTraining = false;
                renderQuiz();
            } else if (state.screen === 'battle') {
                if (battle) { battle.running = false; battle = null; }
                state.hp = Math.max(state.hp, 1);
                updateHUD();
                showScreen('game');
            } else if (state.screen === 'zordbattle') {
                if (zordBattle) zordBattle = null;
                if (battle) { battle.running = false; battle = null; }
                state.hp = Math.max(state.hp, 1);
                updateHUD();
                showScreen('game');
            }
            e.preventDefault();
            return;
        }
        if (e.key === '3') {
            showTestWarpMenu();
            e.preventDefault();
            return;
        }
        if (e.key === '4') {
            showTestZordPicker();
            e.preventDefault();
            return;
        }
    }

    // Close dialogue with Escape (but not if Delete/Backspace is also held for testing toggle)
    if (e.key === 'Escape' && !keys['delete'] && !keys['backspace']) {
        if (helpOpen) toggleHelp();
        if (worldMapOpen) toggleWorldMap();
        if (state.inventoryOpen) toggleInventory();
        if (zordListOpen) toggleZordList();
        if (quizProgressOpen) toggleQuizProgress();
        if (state.dialogueOpen) hideDialogue();
    }
});

document.addEventListener('keyup', (e) => {
    keys[e.key.toLowerCase()] = false;
});

// Movement timing
let lastMoveTime = 0;
let MOVE_DELAY = 120; // ms between steps (the Tamer perk makes this faster)

function handleMovement(now) {
    if (state.paused || state.dialogueOpen) return;
    if (now - lastMoveTime < MOVE_DELAY) return;

    let dr = 0, dc = 0;
    if (keys['arrowup'] || keys['w']) { dr = -1; state.facing = 'up'; }
    else if (keys['arrowdown'] || keys['s']) { dr = 1; state.facing = 'down'; }
    else if (keys['arrowleft'] || keys['a']) { dc = -1; state.facing = 'left'; }
    else if (keys['arrowright'] || keys['d']) { dc = 1; state.facing = 'right'; }

    if (dr === 0 && dc === 0) return;

    const nr = state.playerRow + dr;
    const nc = state.playerCol + dc;

    if (nr < 0 || nr >= ROWS || nc < 0 || nc >= COLS) return;

    const map = MAPS[state.location];
    const tile = map[nr][nc];

    if (SOLID.has(tile)) return;

    state.playerRow = nr;
    state.playerCol = nc;
    state.walkFrame++;
    lastMoveTime = now;
    playSound('step');

    // Check gem pickups
    checkGemPickup();
    // Check transitions
    checkTransition();
    // Check enemy encounters
    checkEnemyZone();
    // Update interact prompt
    updateInteractPrompt();
}

// ============================================================
// INTERACTIONS
// ============================================================
function getFacingTile() {
    const dirs = { up: [-1, 0], down: [1, 0], left: [0, -1], right: [0, 1] };
    const [dr, dc] = dirs[state.facing];
    return { row: state.playerRow + dr, col: state.playerCol + dc };
}

function getInteractable() {
    // Check all 8 adjacent tiles + facing tile (facing tile gets priority)
    const { row: fRow, col: fCol } = getFacingTile();
    const adjacents = [
        { row: fRow, col: fCol }, // facing first (priority)
        { row: state.playerRow - 1, col: state.playerCol },     // up
        { row: state.playerRow + 1, col: state.playerCol },     // down
        { row: state.playerRow, col: state.playerCol - 1 },     // left
        { row: state.playerRow, col: state.playerCol + 1 },     // right
        { row: state.playerRow - 1, col: state.playerCol - 1 }, // up-left
        { row: state.playerRow - 1, col: state.playerCol + 1 }, // up-right
        { row: state.playerRow + 1, col: state.playerCol - 1 }, // down-left
        { row: state.playerRow + 1, col: state.playerCol + 1 }  // down-right
    ];

    for (const { row, col } of adjacents) {
        if (row < 0 || row >= ROWS || col < 0 || col >= COLS) continue;

        const map = MAPS[state.location];
        const tile = map[row][col];

        // NPC?
        if (MAP_NPCS[state.location]) {
            const npc = MAP_NPCS[state.location].find(n => n.col === col && n.row === row);
            if (npc) return { type: 'npc', data: NPCS[npc.npcIndex] };
        }

        // House? (enterable)
        if (tile === T.HOUSE) {
            const houseLocs = HOUSE_LOCATIONS[state.location];
            if (houseLocs) {
                const hl = houseLocs.find(h2 => h2.col === col && h2.row === row);
                if (hl) return { type: 'house', interiorId: hl.interiorId };
            }
        }
        // Store?
        if (tile === T.STORE) return { type: 'store' };
        // Build site?
        if (tile === T.BUILD) return { type: 'build' };
        // Sign?
        if (tile === T.SIGN) return { type: 'sign', row, col };
        // Door?
        if (tile === T.DOOR) return { type: 'door' };
        // Water (fishing)?
        if (tile === T.WATER && (state.inventory.fishpole || 0) > 0) return { type: 'fish' };

        // Zord Arena building interactions
        if (state.location === 'zordarena' && tile === T.TEMPLE_W) {
            if (col <= 7 && row <= 5) return { type: 'arena_battle' };
            if (col >= 16 && row <= 5) return { type: 'arena_hospital' };
            if (col <= 7 && row >= 8) return { type: 'arena_spa' };
        }
    }

    return null;
}

function updateInteractPrompt() {
    const interactable = getInteractable();
    const prompt = document.getElementById('interact-prompt');
    const text = document.getElementById('interact-text');

    if (interactable && !state.dialogueOpen) {
        prompt.style.display = 'block';
        switch (interactable.type) {
            case 'npc': text.textContent = t('interactTalk') + ' ' + interactable.data.name; break;
            case 'house': text.textContent = t('interactEnterHouse'); break;
            case 'store': text.textContent = t('interactEnterStore'); break;
            case 'build': text.textContent = t('interactBuild'); break;
            case 'sign': text.textContent = t('interactReadSign'); break;
            case 'door': text.textContent = t('interactEnter'); break;
            case 'fish': text.textContent = t('interactFish'); break;
            case 'arena_battle': text.textContent = t('interactArena'); break;
            case 'arena_hospital': text.textContent = t('interactHospital'); break;
            case 'arena_spa': text.textContent = t('interactSpa'); break;
        }
    } else {
        prompt.style.display = 'none';
    }
}

function tryInteract() {
    const interactable = getInteractable();
    if (!interactable) return;

    switch (interactable.type) {
        case 'npc': talkToNPC(interactable.data); break;
        case 'store': openStore(); break;
        case 'build': openBuild(); break;
        case 'sign': readSign(interactable.row, interactable.col); break;
        case 'fish': startFishing(); break;
        case 'house': enterHouse(interactable.interiorId); break;
        case 'arena_battle': openArenaBattle(); break;
        case 'arena_hospital': openZordHospital(); break;
        case 'arena_spa': openZordSpa(); break;
        case 'door': {
            const trans = TRANSITIONS[state.location];
            const { row, col } = getFacingTile();
            const t = trans.find(t => t.col === col && t.row === row);
            if (t) doTransition(t);
            break;
        }
    }
}

function readSign(row, col) {
    let text = 'A weathered sign.';
    if (state.location === 'cave') text = SIGN_TEXTS.cave;
    else if (state.location === 'forest') {
        if (col < COLS / 2) text = SIGN_TEXTS.forest_left;
        else text = SIGN_TEXTS.forest_right;
    } else if (state.location === 'town') {
        if (row === 10 && col === 19) text = SIGN_TEXTS.town_arena;
        else if (row < 3) text = SIGN_TEXTS.town_north;
        else if (row > ROWS - 4) text = SIGN_TEXTS.town_south;
        else if (col < COLS / 2) text = SIGN_TEXTS.town_left;
        else text = SIGN_TEXTS.town_right;
    } else if ((state.location === 'mountains' || state.location.startsWith('peak_'))) {
        if (row < 5) text = SIGN_TEXTS.mtn_north;
        else if (row > ROWS - 4) text = SIGN_TEXTS.mtn_south;
        else text = SIGN_TEXTS.mtn_deep;
    } else if (state.location.startsWith('peak_')) {
        const floorNum = parseInt(state.location.split('_')[1]);
        text = PEAK_FLOORS[floorNum - 1].name;
    } else if (state.location === 'beach') {
        if (col <= 4 && row >= 6) text = SIGN_TEXTS.beach_ferry;
        else if (col > 15 && row < 8) text = SIGN_TEXTS.beach_dock;
        else text = SIGN_TEXTS.beach_south;
    } else if (state.location === 'island') {
        if (col <= 5 && row <= 5) text = SIGN_TEXTS.island_ferry;
        else if (col > 15) text = 'sign_island_store';
        else text = SIGN_TEXTS.island_sign;
    } else if (state.location === 'zordarena') {
        if (row >= ROWS - 4) text = SIGN_TEXTS.arena_exit;
        else if (col < 10 && row < 7) text = SIGN_TEXTS.arena_battle;
        else if (col < 10 && row >= 7) text = SIGN_TEXTS.arena_spa;
        else if (col > 15) text = SIGN_TEXTS.arena_hospital;
        else text = SIGN_TEXTS.arena_exit;
    } else if (state.location.startsWith('temple_')) {
        const floorNum = parseInt(state.location.split('_')[1]);
        text = TEMPLE_FLOORS[floorNum - 1].name;
    }
    showDialogue('\u{1FAA7}', t('readSign'), t(text));
}

// ============================================================
// AREA TRANSITIONS
// ============================================================
function checkTransition() {
    const trans = TRANSITIONS[state.location];
    if (!trans) return;
    // Check if player is on or adjacent to a door transition
    for (const t of trans) {
        const dist = Math.abs(state.playerCol - t.col) + Math.abs(state.playerRow - t.row);
        if (dist === 0) {
            doTransition(t);
            return;
        }
    }
    // Also check if standing on any DOOR tile (map may have door not in transitions list)
    const map = MAPS[state.location];
    const curTile = map[state.playerRow] && map[state.playerRow][state.playerCol];
    if (curTile === T.DOOR || curTile === T.STAIRS_UP || curTile === T.STAIRS_DN) {
        // Find closest transition
        let closest = null, minDist = Infinity;
        for (const t of trans) {
            const d = Math.abs(state.playerCol - t.col) + Math.abs(state.playerRow - t.row);
            if (d < minDist) { minDist = d; closest = t; }
        }
        if (closest && minDist <= 2) {
            doTransition(closest);
        }
    }
}

function doTransition(t) {
    // Check forest lock
    if (t.target === 'forest' && (state.zonesCleared || 0) < 3) {
        showDialogue('\u{1F6AB}', 'Blocked', `The forest is too dangerous! Defeat at least 3 enemies first. (${state.zonesCleared || 0}/3)`);
        state.playerCol -= (state.facing === 'right' ? 1 : state.facing === 'left' ? -1 : 0);
        state.playerRow -= (state.facing === 'down' ? 1 : state.facing === 'up' ? -1 : 0);
        return;
    }
    // Check temple lock - must defeat Logic Lord
    if (t.target === 'temple_1' && !state.defeatedEnemies.includes('Logic Lord')) {
        showDialogue('\u{1F3DB}\uFE0F', 'Temple Sealed', 'The ancient doors are sealed. Only one who has defeated the Logic Lord may enter.');
        state.playerCol -= (state.facing === 'right' ? 1 : state.facing === 'left' ? -1 : 0);
        state.playerRow -= (state.facing === 'down' ? 1 : state.facing === 'up' ? -1 : 0);
        return;
    }
    // Check peak climb lock - must defeat Crystal Yeti
    if (t.target === 'peak_1' && !state.defeatedEnemies.includes('Crystal Yeti')) {
        showDialogue('\u{26F0}\uFE0F', 'Path Blocked', 'The mountain pass is sealed by ice. Only one who has defeated the Crystal Yeti may ascend.');
        state.playerCol -= (state.facing === 'right' ? 1 : state.facing === 'left' ? -1 : 0);
        state.playerRow -= (state.facing === 'down' ? 1 : state.facing === 'up' ? -1 : 0);
        return;
    }
    state.location = t.target;
    state.playerCol = t.spawnCol;
    state.playerRow = t.spawnRow;
    discoverArea(t.target);
    if (t.target.startsWith('temple_')) trackTempleFloor(parseInt(t.target.split('_')[1]));
    updateHUD();
    updateInteractPrompt();
    autoSave();
}

// ============================================================
// ENEMY ZONE ENCOUNTERS
// ============================================================
function checkEnemyZone() {
    if (state._encounterCooldown > 0) { state._encounterCooldown--; return; }
    const zones = ENEMY_ZONES[state.location];
    const positions = enemyPos[state.location];
    if (!zones || !positions) return;

    const px = state.playerCol * TILE + TILE / 2;
    const py = state.playerRow * TILE + TILE / 2;

    for (let i = 0; i < zones.length; i++) {
        const key = `${state.location}_${i}`;
        if (state.defeatedZones.has(key)) continue;

        const ep = positions[i];
        const dist = Math.sqrt((px - ep.x) ** 2 + (py - ep.y) ** 2);
        if (dist < TILE * 1.2) {
            state._pendingZoneKey = key;
            encounterEnemy(zones[i].enemyIndex);
            return;
        }
    }
}

// Advanced lesson assignment for peak/temple enemies
function getEnemyLessonId(enemyIndex, defaultLessonId) {
    const unlocked = getUnlockedLessonIds();
    // Peak enemies (42-49) get advanced lessons if available
    const advancedMap = {
        42: 'predicate-logic', 43: 'predicate-logic',
        44: 'logical-proofs', 45: 'logical-proofs',
        46: 'set-theory', 47: 'set-theory',
        48: 'boolean-algebra', 49: 'boolean-algebra',
        // Island enemies get new lessons
        50: 'analyzing-arguments', 51: 'analyzing-arguments',
        52: 'language-ambiguity', 53: 'language-ambiguity',
        54: 'categorical-syllogisms', 55: 'causal-reasoning'
    };
    const advanced = advancedMap[enemyIndex];
    if (advanced && unlocked.includes(advanced)) return advanced;
    return defaultLessonId;
}

function encounterEnemy(enemyIndex) {
    const enemy = ENEMIES[enemyIndex];
    state.currentEnemy = { ...enemy, currentHp: enemy.hp };
    playSound('encounter');

    // Weak enemies (index 0-1) only trigger lessons 50% of the time
    const isWeak = enemyIndex <= 1;
    const skipLesson = isWeak && Math.random() < 0.5;

    if (skipLesson) {
        state.quizCorrect = 0;
        state.quizTotal = 0;
        startBattle();
    } else {
        const lessonId = getEnemyLessonId(enemyIndex, enemy.lessonId);
        const lesson = getLesson(lessonId);
        const masteryLevel = getMasteryLevel(lessonId);
        const questionSet = buildQuizQuestionSet(lesson, masteryLevel);
        state.currentLesson = { ...lesson, questionSet };
        state.quizIndex = 0;
        state.quizCorrect = 0;
        state.quizTotal = questionSet.length;
        state._lessonSlidesShown = false;
        showScreen('quiz');
        renderQuiz();
    }
}

// ============================================================
// NPC DIALOGUE
// ============================================================
let currentDialogueNPC = null;

function talkToNPC(npc) {
    if (npc.isZordTamer) {
        showZordTamerMenu(npc);
        return;
    }
    if (npc.isChallengeMaster) {
        showChallengeMasterMenu(npc);
        return;
    }
    if (npc.isFerry) {
        showFerryMenu(npc);
        return;
    }
    if (!state.npcDialogueIndex[npc.name]) state.npcDialogueIndex[npc.name] = 0;
    currentDialogueNPC = npc;

    const idx = state.npcDialogueIndex[npc.name];
    const line = getNpcDialogue(npc.name, idx % npc.dialogue.length);
    const hasMore = ((idx + 1) % npc.dialogue.length) !== 0;

    showDialogue(npc.sprite, npc.name, line, hasMore);
}

function showZordTamerMenu(npc) {
    state.dialogueOpen = true;
    state.paused = true;
    const panel = document.getElementById('dialogue-panel');
    panel.style.display = 'flex';
    document.getElementById('dialogue-portrait').textContent = npc.sprite;
    document.getElementById('dialogue-speaker').textContent = getNpcName(npc.name);
    document.getElementById('dialogue-text').textContent = t('allHealedUp').includes('!') ? t('tellAboutZords') : t('tellAboutZords');
    document.getElementById('interact-prompt').style.display = 'none';

    const choicesEl = document.getElementById('dialogue-choices');
    choicesEl.innerHTML = '';

    // Buy ZordCages
    const cages = state.inventory.zordcage || 0;
    const buyBtn = document.createElement('button');
    buyBtn.className = 'btn btn-choice';
    buyBtn.textContent = `Buy ZordCage (20 rubies) [You have: ${cages}]`;
    buyBtn.addEventListener('click', () => {
        if (state.rubies >= 20) {
            state.rubies -= 20;
            if (!state.inventory.zordcage) state.inventory.zordcage = 0;
            state.inventory.zordcage++;
            updateHUD();
            showZordTamerMenu(npc);
            playSound('gem');
        }
    });
    choicesEl.appendChild(buyBtn);

    // Heal player
    const healBtn = document.createElement('button');
    healBtn.className = 'btn btn-choice';
    healBtn.textContent = `Heal me to full HP (free)`;
    healBtn.addEventListener('click', () => {
        state.hp = state.maxHp;
        updateHUD();
        document.getElementById('dialogue-text').textContent = t('allHealedUp');
        playSound('gem');
    });
    choicesEl.appendChild(healBtn);

    // Chat
    const chatBtn = document.createElement('button');
    chatBtn.className = 'btn btn-choice';
    chatBtn.textContent = t('tellAboutZords');
    chatBtn.addEventListener('click', () => {
        if (!state.npcDialogueIndex[npc.name]) state.npcDialogueIndex[npc.name] = 0;
        currentDialogueNPC = npc;
        const idx = state.npcDialogueIndex[npc.name];
        const line = getNpcDialogue(npc.name, idx % npc.dialogue.length);
        const hasMore = ((idx + 1) % npc.dialogue.length) !== 0;
        document.getElementById('dialogue-text').textContent = line;
        choicesEl.innerHTML = hasMore
            ? '<span style="color:var(--text-dim);font-size:9px">[Space] ...</span>'
            : `<span style="color:var(--text-dim);font-size:9px">[Space] ${t('close')}</span>`;
    });
    choicesEl.appendChild(chatBtn);

    // View ZordList
    const listBtn = document.createElement('button');
    listBtn.className = 'btn btn-choice';
    listBtn.textContent = `View ZordList (${state.zordList.length} caught)`;
    listBtn.addEventListener('click', () => {
        hideDialogue();
        showZordList();
    });
    choicesEl.appendChild(listBtn);

    // Leave
    const leaveBtn = document.createElement('button');
    leaveBtn.className = 'btn btn-choice';
    leaveBtn.textContent = t('goodbye');
    leaveBtn.addEventListener('click', () => hideDialogue());
    choicesEl.appendChild(leaveBtn);
}

function advanceDialogue() {
    if (currentDialogueNPC) {
        const npc = currentDialogueNPC;
        state.npcDialogueIndex[npc.name] = (state.npcDialogueIndex[npc.name] || 0) + 1;
        const idx = state.npcDialogueIndex[npc.name];
        if (idx % npc.dialogue.length === 0) {
            hideDialogue();
            currentDialogueNPC = null;
        } else {
            const line = getNpcDialogue(npc.name, idx % npc.dialogue.length);
            const hasMore = ((idx + 1) % npc.dialogue.length) !== 0;
            document.getElementById('dialogue-text').textContent = line;
            document.getElementById('dialogue-choices').innerHTML = hasMore
                ? '<span style="color:var(--text-dim);font-size:9px;animation:fadeIn 0.5s ease infinite alternate">[Space] ...</span>'
                : `<span style="color:var(--text-dim);font-size:9px">[Space] ${t('close')}</span>`;
        }
    } else {
        hideDialogue();
    }
}

function showDialogue(portrait, speaker, text, hasMore) {
    state.dialogueOpen = true;
    state.paused = true;
    const panel = document.getElementById('dialogue-panel');
    panel.style.display = 'flex';
    document.getElementById('dialogue-portrait').textContent = portrait;
    document.getElementById('dialogue-speaker').textContent = speaker;
    document.getElementById('dialogue-text').textContent = text;
    document.getElementById('interact-prompt').style.display = 'none';

    const choicesEl = document.getElementById('dialogue-choices');
    if (hasMore) {
        choicesEl.innerHTML = '<span style="color:var(--text-dim);font-size:9px;animation:fadeIn 0.5s ease infinite alternate">[Space] ...</span>';
    } else {
        choicesEl.innerHTML = `<span style="color:var(--text-dim);font-size:9px">[Space] ${t('close')}</span>`;
    }
}

function hideDialogue() {
    state.dialogueOpen = false;
    state.paused = state.inventoryOpen;
    document.getElementById('dialogue-panel').style.display = 'none';
    currentDialogueNPC = null;
}

// ============================================================
// STORE
// ============================================================
function openStore() {
    state.paused = true;
    document.getElementById('store-title').textContent = state.location === 'island' ? 'Frugalway' : 'Logic Land General Store';
    showScreen('store');
    renderStore();
}

function renderStore() {
    document.getElementById('store-rubies').textContent = state.rubies;
    const equipCol = document.getElementById('store-equip');
    const buildCol = document.getElementById('store-build');
    equipCol.innerHTML = `<div style="padding:6px 8px;color:var(--gold);font-size:10px;border-bottom:2px solid var(--border);">-- ${t('equipment')} --</div>`;
    buildCol.innerHTML = `<div style="padding:6px 8px;color:var(--gold);font-size:10px;border-bottom:2px solid var(--border);">-- ${t('buildingMaterials')} --</div>`;

    const storeItems = STORE_ITEMS.filter(item => !item.location || item.location === state.location);
    storeItems.forEach(item => {
        const container = item.cat === 'equip' ? equipCol : buildCol;
        const canAfford = state.rubies >= item.price;
        const div = document.createElement('div');
        div.className = 'store-item';
        const remaining = merchantStock[item.id] || 0;
        const canBuy = canAfford && remaining > 0;
        div.innerHTML = `
            <div class="store-item-info">
                <span class="store-item-name">${item.icon} ${getItemName(item.id)}</span>
                <span class="store-item-desc">${getItemDesc(item.id)}</span>
            </div>
            <span class="store-item-price">${item.price}r</span>
            <span style="font-size:8px;color:${remaining > 0 ? 'var(--text-dim)' : 'var(--accent)'};margin-right:8px;">
                ${remaining > 0 ? 'x' + remaining : 'SOLD OUT'}
            </span>
        `;
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.textContent = t('buy');
        btn.disabled = !canBuy;
        btn.style.opacity = canBuy ? '1' : '0.4';
        btn.addEventListener('click', () => buyItem(item));
        div.appendChild(btn);
        container.appendChild(div);
    });
}

function buyItem(item) {
    if (state.rubies < item.price) return;
    if ((merchantStock[item.id] || 0) <= 0) return;
    state.rubies -= item.price;
    merchantStock[item.id]--;
    if (!state.inventory[item.id]) state.inventory[item.id] = 0;
    state.inventory[item.id]++;
    if (item.id === 'shield' && state.inventory.shield === 1) state.defense += 3;
    else if (item.id === 'sword' && state.inventory.sword === 1) state.attack += 5;
    else if (item.id === 'staff' && state.inventory.staff === 1) state.attack += 3;
    trackRubiesEarned(-item.price);
    playSound('gem');
    updateHUD();
    renderStore();
}

document.getElementById('btn-leave-store').addEventListener('click', () => {
    showScreen('game');
    updateHUD();
});

// ============================================================
// BUILD SYSTEM
// ============================================================
function openBuild() {
    state.paused = true;
    showScreen('build');
    renderBuild();
}

function renderBuild() {
    const container = document.getElementById('build-options');
    container.innerHTML = '';

    BUILD_RECIPES.forEach(recipe => {
        const alreadyBuilt = state.builtItems.includes(recipe.id);
        const hasResources = Object.entries(recipe.requires).every(([item, qty]) => (state.inventory[item] || 0) >= qty);

        const div = document.createElement('div');
        div.className = 'build-option';
        const reqText = Object.entries(recipe.requires).map(([item, qty]) => {
            const have = state.inventory[item] || 0;
            const color = have >= qty ? 'var(--success)' : 'var(--accent)';
            return `<span style="color:${color}">${item}: ${have}/${qty}</span>`;
        }).join(', ');

        div.innerHTML = `<div>
            <span class="build-option-name">${recipe.sprite} ${recipe.name}</span><br>
            <span style="font-size:8px;color:var(--text-dim)">${recipe.desc}</span><br>
            <span class="build-option-req">${reqText}</span>
        </div>`;

        if (alreadyBuilt) {
            const tag = document.createElement('span');
            tag.className = 'built-item';
            tag.textContent = t('built');
            div.appendChild(tag);
        } else {
            const btn = document.createElement('button');
            btn.className = 'btn btn-primary';
            btn.textContent = t('build');
            btn.disabled = !hasResources;
            btn.style.opacity = hasResources ? '1' : '0.4';
            btn.addEventListener('click', () => buildItem(recipe));
            div.appendChild(btn);
        }
        container.appendChild(div);
    });

    const preview = document.getElementById('build-preview');
    if (state.builtItems.length > 0) {
        const built = BUILD_RECIPES.filter(r => state.builtItems.includes(r.id));
        preview.innerHTML = '<br>Your builds: ' + built.map(r => r.sprite + ' ' + r.name).join(' | ');
    } else {
        preview.innerHTML = t('buildingMaterials');
    }
}

function buildItem(recipe) {
    Object.entries(recipe.requires).forEach(([item, qty]) => { state.inventory[item] -= qty; });
    state.builtItems.push(recipe.id);
    if (recipe.id === 'cabin') { state.maxHp += 20; state.hp = Math.min(state.hp + 20, state.maxHp); }
    else if (recipe.id === 'workshop') state.attack += 3;
    else if (recipe.id === 'watchtower') state.defense += 3;
    updateHUD();
    renderBuild();
}

document.getElementById('btn-leave-build').addEventListener('click', () => {
    showScreen('game');
    updateHUD();
});

// ============================================================
// ZORD ARENA SYSTEM (Arena, Hospital, Spa)
// ============================================================
document.getElementById('btn-leave-zordarena').addEventListener('click', () => {
    showScreen('game');
    updateHUD();
});

function openArenaBattle() {
    state.paused = true;
    showScreen('zordarena');
    document.getElementById('zordarena-title').textContent = t('theArena');
    const content = document.getElementById('zordarena-content');
    content.innerHTML = '';

    if (state.zordList.length === 0) {
        content.innerHTML = '<div style="font-size:9px;color:var(--text-dim);padding:16px;text-align:center;line-height:2.2;">You need at least 1 Zord to battle in the Arena!<br>Catch Zords in the wild using ZordCages.</div>';
        return;
    }

    const benchInfo = document.createElement('div');
    benchInfo.style.cssText = 'font-size:8px;color:var(--text-dim);margin-bottom:12px;';
    benchInfo.textContent = `Your bench: ${state.zordBench.length} Zord(s) ready`;
    content.appendChild(benchInfo);

    ARENA_TRAINERS.forEach((trainer, ti) => {
        const div = document.createElement('div');
        div.className = 'arena-trainer';
        const defeated = (state.defeatedArenaTrainers || []).includes(trainer.name);
        const hasEnoughZords = state.zordBench.filter(i => state.zordList[i] && state.zordList[i].currentHp > 0).length >= trainer.minZords;

        div.innerHTML = `<div class="arena-trainer-info">
            <span class="arena-trainer-name">${trainer.sprite} ${escapeHtml(trainer.name)} ${defeated ? '<span style="color:var(--success)">[DEFEATED]</span>' : ''}</span>
            <span class="arena-trainer-desc">Zords: ${trainer.zords.length} | Reward: ${trainer.reward} rubies | Need ${trainer.minZords}+ bench Zords</span>
        </div>`;

        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.textContent = defeated ? 'Rematch' : 'Challenge';
        btn.disabled = !hasEnoughZords;
        btn.style.opacity = hasEnoughZords ? '1' : '0.4';
        btn.addEventListener('click', () => startArenaMatch(ti));
        div.appendChild(btn);
        content.appendChild(div);
    });
}

function startArenaMatch(trainerIndex) {
    const trainer = ARENA_TRAINERS[trainerIndex];
    // Create fresh copies of trainer's Zords
    const trainerZords = trainer.zords.map(z => ({
        ...z,
        currentHp: z.maxHp,
        power: { ...z.power },
        xp: 0
    }));

    // Set up a NPC Zord battle (reuse the zordbattle screen)
    state._arenaTrainer = trainer;
    state._arenaTrainerIdx = trainerIndex;
    state._arenaEnemyZords = trainerZords;
    state._arenaEnemyIdx = 0;

    // Quiz first, then battle
    state._arenaPostQuiz = true;
    const unlocked = getUnlockedLessonIds();
    const lessonId = unlocked[Math.floor(Math.random() * unlocked.length)];
    const lesson = getLesson(lessonId);
    const masteryLevel = getMasteryLevel(lessonId);
    const questionSet = buildQuizQuestionSet(lesson, masteryLevel);
    state.currentLesson = { ...lesson, questionSet };
    state.quizIndex = 0;
    state.quizCorrect = 0;
    state.quizTotal = questionSet.length;
    state._lessonSlidesShown = false;
    showScreen('quiz');
    renderQuiz();
}

function continueArenaAfterQuiz() {
    state._arenaPostQuiz = false;
    const trainer = state._arenaTrainer;
    const trainerZords = state._arenaEnemyZords;

    // Show trainer dialogue then Zord picker
    showScreen('zordbattle');
    const logEl = document.getElementById('zb-log');
    logEl.innerHTML = `<div class="zb-log-line">${trainer.sprite} ${escapeHtml(trainer.name)}: "${escapeHtml(trainer.dialogue)}"</div>`;
    const pCanvasArena = document.getElementById('zb-player-sprite');
    if (pCanvasArena) { const pc = pCanvasArena.getContext('2d'); pc.clearRect(0, 0, pCanvasArena.width, pCanvasArena.height); }
    document.getElementById('zb-player-name-tag').textContent = '...';
    document.getElementById('zb-player-level-tag').textContent = '';
    document.getElementById('zb-player-hp-bar').style.width = '0%';
    document.getElementById('zb-player-hp-text').textContent = '';

    // Show enemy first Zord
    const ez = trainerZords[0];
    const eEl = ELEMENTS[ez.element];
    // Draw enemy sprite on canvas
    const eCanvasA = document.getElementById('zb-enemy-sprite');
    if (eCanvasA) {
        const ec = eCanvasA.getContext('2d');
        ec.clearRect(0, 0, eCanvasA.width, eCanvasA.height);
        ec.save(); ec.translate(eCanvasA.width, 0); ec.scale(-2, 2);
        drawBattleEnemy(ec, 60, 65, { name: ez.species || ez.nickname, element: ez.element }, 0);
        ec.restore();
    }
    document.getElementById('zb-enemy-name-tag').textContent = ez.nickname;
    document.getElementById('zb-enemy-level-tag').textContent = `:L${ez.level}`;
    document.getElementById('zb-enemy-hp-bar').style.width = '100%';
    document.getElementById('zb-enemy-hp-bar').className = 'zb-hp-fill';
    document.getElementById('zb-enemy-hp-text').textContent = `${ez.currentHp}/${ez.maxHp}`;

    // Let player pick a Zord
    const actionsEl = document.getElementById('zb-actions');
    actionsEl.innerHTML = '';

    state.zordBench.forEach(idx => {
        const z = state.zordList[idx];
        if (!z || z.currentHp <= 0) return;
        const el = ELEMENTS[z.element];
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.innerHTML = `${zordSpriteHTML(z.species||z.nickname, z.element, 24)} ${escapeHtml(z.nickname)} Lv.${z.level} <span style="color:${el.color}">${el.icon}${el.name}</span> HP:${z.currentHp}/${z.maxHp}`;
        btn.addEventListener('click', () => startArenaZordBattle(idx));
        actionsEl.appendChild(btn);
    });

    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-secondary';
    backBtn.textContent = t('cancel');
    backBtn.addEventListener('click', () => openArenaBattle());
    actionsEl.appendChild(backBtn);
}

function startArenaZordBattle(playerZordIdx) {
    const playerZord = state.zordList[playerZordIdx];
    const enemyZords = state._arenaEnemyZords;
    const ez = enemyZords[state._arenaEnemyIdx];

    zordBattle = {
        playerZord: playerZord,
        playerZordIdx: playerZordIdx,
        enemyZord: ez,
        turn: 'player',
        log: [`${escapeHtml(playerZord.nickname)} vs ${escapeHtml(ez.nickname)}!`],
        over: false,
        isArena: true,
        _frame: 0
    };

    // Clear action battle reference
    battle = null;
    state.currentEnemy = { name: ez.nickname, hp: ez.maxHp, rubies: 0, element: ez.element };

    startZordBattleAnimation();
    renderZordBattle();
}

// Override zordBattleEnd to handle arena multi-Zord matches
const _origZordBattleEnd = typeof zordBattleEnd === 'function' ? zordBattleEnd : null;

function arenaZordBattleEnd(victory) {
    if (!zordBattle || !zordBattle.isArena) return;
    const trainer = state._arenaTrainer;
    const enemyZords = state._arenaEnemyZords;

    renderZordBattle();
    const actionsEl = document.getElementById('zb-actions');
    actionsEl.innerHTML = '';

    if (victory) {
        state._arenaEnemyIdx++;
        if (state._arenaEnemyIdx < enemyZords.length) {
            // Next enemy Zord
            const nextEz = enemyZords[state._arenaEnemyIdx];
            zordBattle.log.push(`${trainer.sprite} ${escapeHtml(trainer.name)} sends out ${escapeHtml(nextEz.nickname)}!`);

            const continueBtn = document.createElement('button');
            continueBtn.className = 'btn btn-primary';
            continueBtn.textContent = t('continueBattle');
            continueBtn.addEventListener('click', () => {
                zordBattle.enemyZord = nextEz;
                zordBattle.turn = 'player';
                zordBattle.over = false;
                zordBattle.log.push(`${escapeHtml(zordBattle.playerZord.nickname)} vs ${escapeHtml(nextEz.nickname)}!`);
                renderZordBattle();
            });
            actionsEl.appendChild(continueBtn);

            // Allow switching Zord
            const aliveZords = state.zordBench.filter(i => state.zordList[i].currentHp > 0);
            if (aliveZords.length > 1) {
                const switchBtn = document.createElement('button');
                switchBtn.className = 'btn btn-secondary';
                switchBtn.textContent = t('switchZord');
                switchBtn.addEventListener('click', () => {
                    actionsEl.innerHTML = '';
                    aliveZords.forEach(idx => {
                        const z = state.zordList[idx];
                        const el = ELEMENTS[z.element];
                        const btn = document.createElement('button');
                        btn.className = 'btn btn-choice';
                        btn.innerHTML = `${zordSpriteHTML(z.species||z.nickname, z.element, 24)} ${escapeHtml(z.nickname)} Lv.${z.level} HP:${z.currentHp}/${z.maxHp}`;
                        btn.addEventListener('click', () => startArenaZordBattle(idx));
                        actionsEl.appendChild(btn);
                    });
                });
                actionsEl.appendChild(switchBtn);
            }
            renderZordBattle();
            return;
        }

        // All enemy Zords defeated — player wins!
        if (!state.defeatedArenaTrainers) state.defeatedArenaTrainers = [];
        if (!state.defeatedArenaTrainers.includes(trainer.name)) state.defeatedArenaTrainers.push(trainer.name);
        state.rubies += trainer.reward;
        trackRubiesEarned(trainer.reward);

        // Grant XP to bench Zords
        const xpGain = 10 + trainer.zords.length * 5;
        grantBenchXp(xpGain);

        zordBattle.log.push(`You defeated ${escapeHtml(trainer.name)}! +${trainer.reward} rubies! +${xpGain} XP!`);
        renderZordBattle();
        playSound('victory');
        autoSave();

        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.textContent = t('returnToArena');
        btn.addEventListener('click', () => {
            zordBattle = null;
            state._arenaTrainer = null;
            updateHUD();
            openArenaBattle();
        });
        actionsEl.appendChild(btn);
    } else {
        // Player lost
        zordBattle.log.push(`${escapeHtml(trainer.name)} wins... Better luck next time!`);
        renderZordBattle();
        playSound('defeat');

        const btn = document.createElement('button');
        btn.className = 'btn btn-secondary';
        btn.textContent = t('returnToArena');
        btn.addEventListener('click', () => {
            zordBattle = null;
            state._arenaTrainer = null;
            updateHUD();
            openArenaBattle();
        });
        actionsEl.appendChild(btn);
    }
}

// ============================================================
// ZORD HOSPITAL
// ============================================================
function openZordHospital() {
    state.paused = true;
    showScreen('zordarena');
    document.getElementById('zordarena-title').textContent = t('zordHospital');
    const content = document.getElementById('zordarena-content');
    content.innerHTML = '';

    if (state.zordList.length === 0) {
        content.innerHTML = '<div style="font-size:9px;color:var(--text-dim);padding:16px;text-align:center;line-height:2.2;">You have no Zords yet!<br>Catch Zords in the wild using ZordCages.</div>';
        return;
    }

    // Heal all button
    const healAllBtn = document.createElement('button');
    healAllBtn.className = 'btn btn-primary';
    healAllBtn.style.marginBottom = '12px';
    const injured = state.zordList.filter(z => z.currentHp < z.maxHp).length;
    healAllBtn.textContent = `Heal All Zords (${injured} injured) - FREE`;
    healAllBtn.disabled = injured === 0;
    healAllBtn.style.opacity = injured > 0 ? '1' : '0.4';
    healAllBtn.addEventListener('click', () => {
        state.zordList.forEach(z => { z.currentHp = z.maxHp; });
        playSound('gem');
        openZordHospital(); // refresh
    });
    content.appendChild(healAllBtn);

    // Show each Zord
    const title = document.createElement('div');
    title.className = 'arena-section-title';
    title.textContent = t('yourZords');
    content.appendChild(title);

    state.zordList.forEach((z, i) => {
        const el = ELEMENTS[z.element];
        const hpPct = Math.round(z.currentHp / z.maxHp * 100);
        const isHurt = z.currentHp < z.maxHp;
        const div = document.createElement('div');
        div.className = 'arena-zord-card';
        div.innerHTML = `<div>
            ${zordSpriteHTML(z.species||z.nickname, z.element, 24)} <strong style="color:var(--gold)">${escapeHtml(z.nickname)}</strong>
            <span style="font-size:8px;color:var(--text-dim)">Lv.${z.level} ${escapeHtml(z.species)}</span>
            <span style="font-size:8px;color:${el.color}">${el.icon}</span>
        </div>
        <div>
            <span style="font-size:8px;color:${isHurt ? 'var(--accent)' : 'var(--success)'}">HP: ${z.currentHp}/${z.maxHp}</span>
            <span class="zord-hp-bar"><span class="zord-hp-fill ${hpPct < 30 ? 'low' : ''}" style="width:${hpPct}%"></span></span>
        </div>`;

        if (isHurt) {
            const healBtn = document.createElement('button');
            healBtn.className = 'btn btn-primary';
            healBtn.style.cssText = 'font-size:7px;padding:5px 10px;';
            healBtn.textContent = t('healAll').split(' ')[0];
            healBtn.addEventListener('click', () => {
                z.currentHp = z.maxHp;
                playSound('gem');
                openZordHospital();
            });
            div.appendChild(healBtn);
        }
        content.appendChild(div);
    });
}

// ============================================================
// ZORD SPA (Quiz to level up + view all Zords)
// ============================================================
function openZordSpa() {
    state.paused = true;
    showScreen('zordarena');
    document.getElementById('zordarena-title').textContent = t('zordSpa');
    const content = document.getElementById('zordarena-content');
    content.innerHTML = '';

    if (state.zordList.length === 0) {
        content.innerHTML = '<div style="font-size:9px;color:var(--text-dim);padding:16px;text-align:center;line-height:2.2;">You have no Zords yet!<br>Catch Zords in the wild using ZordCages.</div>';
        return;
    }

    // Train section
    const trainTitle = document.createElement('div');
    trainTitle.className = 'arena-section-title';
    trainTitle.textContent = t('trainZords');
    content.appendChild(trainTitle);

    const trainDesc = document.createElement('div');
    trainDesc.style.cssText = 'font-size:8px;color:var(--text-dim);margin-bottom:10px;line-height:2;';
    trainDesc.textContent = t('trainDesc');
    content.appendChild(trainDesc);

    const benchCount = state.zordBench.filter(i => state.zordList[i] && state.zordList[i].currentHp > 0).length;
    const trainBtn = document.createElement('button');
    trainBtn.className = 'btn btn-primary';
    trainBtn.textContent = `Start Training (5 rubies, ${benchCount} bench Zords)`;
    trainBtn.disabled = state.rubies < 5 || benchCount === 0;
    trainBtn.style.opacity = (state.rubies >= 5 && benchCount > 0) ? '1' : '0.4';
    trainBtn.addEventListener('click', () => {
        state.rubies -= 5;
        updateHUD();
        startSpaTraining();
    });
    content.appendChild(trainBtn);

    // View all Zords section
    const viewTitle = document.createElement('div');
    viewTitle.className = 'arena-section-title';
    viewTitle.style.marginTop = '16px';
    viewTitle.textContent = `All Zords (${state.zordList.length})`;
    content.appendChild(viewTitle);

    state.zordList.forEach((z, i) => {
        const el = ELEMENTS[z.element];
        const hpPct = Math.round(z.currentHp / z.maxHp * 100);
        const onBench = state.zordBench.includes(i);
        const div = document.createElement('div');
        div.className = 'arena-zord-card';
        div.innerHTML = `<div style="flex:1;">
            ${zordSpriteHTML(z.species||z.nickname, z.element, 24)} <strong style="color:var(--gold)">${escapeHtml(z.nickname)}</strong>
            <span style="font-size:8px;color:var(--text-dim)">Lv.${z.level} ${escapeHtml(z.species)}</span>
            <span style="font-size:8px;color:${el.color}">${el.icon}${el.name}</span>
            <span style="font-size:7px;color:var(--text-dim)">ATK:${z.attack} | XP:${z.xp}/${getZordXpNeeded(z)}</span>
            ${onBench ? '<span style="font-size:7px;color:var(--success);margin-left:6px;">[BENCH]</span>' : ''}
        </div>
        <div>
            <span style="font-size:8px;">HP:${z.currentHp}/${z.maxHp}</span>
            <span class="zord-hp-bar"><span class="zord-hp-fill ${hpPct < 30 ? 'low' : ''}" style="width:${hpPct}%"></span></span>
        </div>`;

        // Bench toggle
        const benchBtn = document.createElement('button');
        benchBtn.className = 'btn btn-secondary';
        benchBtn.style.cssText = 'font-size:7px;padding:5px 10px;margin-left:6px;';
        if (onBench) {
            benchBtn.textContent = t('removeFromBench');
            benchBtn.addEventListener('click', () => {
                state.zordBench = state.zordBench.filter(idx => idx !== i);
                openZordSpa();
            });
        } else {
            benchBtn.textContent = state.zordBench.length < 3 ? 'Add to Bench' : 'Bench Full';
            benchBtn.disabled = state.zordBench.length >= 3;
            benchBtn.style.opacity = state.zordBench.length < 3 ? '1' : '0.4';
            benchBtn.addEventListener('click', () => {
                if (state.zordBench.length < 3) {
                    state.zordBench.push(i);
                    openZordSpa();
                }
            });
        }
        div.appendChild(benchBtn);
        content.appendChild(div);
    });
}

function startSpaTraining() {
    // Pick a random lesson
    const unlocked = getUnlockedLessonIds();
    const lessonId = unlocked[Math.floor(Math.random() * unlocked.length)];
    const lesson = getLesson(lessonId);

    // Pick 5 random questions
    const shuffled = [...lesson.questions].sort(() => Math.random() - 0.5);
    const questions = shuffled.slice(0, 5);

    state.currentLesson = { ...lesson, questionSet: questions.map(q => ({ type: 'mc', data: q })) };
    state.quizIndex = 0;
    state.quizCorrect = 0;
    state.quizTotal = 5;
    state._spaTraining = true;
    state._lessonSlidesShown = false;

    showScreen('quiz');
    renderQuiz();
}

// ============================================================
// LOGIC RUNES — Collectible elements of logic hidden in houses
// ============================================================
const LOGIC_RUNES = [
    { id: 'and',         name: 'AND Rune',         symbol: '&',   color: '#4ecca3', desc: 'Both must be true' },
    { id: 'or',          name: 'OR Rune',          symbol: '|',   color: '#f5c842', desc: 'At least one true' },
    { id: 'not',         name: 'NOT Rune',         symbol: '!',   color: '#e94560', desc: 'Flips the truth' },
    { id: 'ifthen',      name: 'IF-THEN Rune',     symbol: '\u2192', color: '#9b59b6', desc: 'The promise connector' },
    { id: 'equiv',       name: 'EQUIVALENCE Rune', symbol: '\u2261', color: '#3498db', desc: 'Same meaning, different words' },
    { id: 'forall',      name: 'FOR-ALL Rune',     symbol: '\u2200', color: '#2ecc71', desc: 'Every single one' },
    { id: 'exists',      name: 'EXISTS Rune',      symbol: '\u2203', color: '#e67e22', desc: 'At least one exists' },
    { id: 'true',        name: 'TRUE Rune',        symbol: 'T',   color: '#4ecca3', desc: 'The foundation of truth' },
    { id: 'false',       name: 'FALSE Rune',       symbol: 'F',   color: '#e94560', desc: 'The absence of truth' },
    { id: 'xor',         name: 'XOR Rune',         symbol: '\u2295', color: '#f39c12', desc: 'One or the other, not both' },
    { id: 'nand',        name: 'NAND Rune',        symbol: '\u22BC', color: '#1abc9c', desc: 'Not both at once' },
    { id: 'contradiction', name: 'CONTRADICTION Rune', symbol: '\u22A5', color: '#c0392b', desc: 'Can never be true' },
    { id: 'tautology',   name: 'TAUTOLOGY Rune',   symbol: '\u22A4', color: '#27ae60', desc: 'Always true, no matter what' },
    { id: 'therefore',   name: 'THEREFORE Rune',   symbol: '\u2234', color: '#8e44ad', desc: 'The conclusion follows' },
    { id: 'because',     name: 'BECAUSE Rune',     symbol: '\u2235', color: '#2980b9', desc: 'The reason why' },
    { id: 'setunion',    name: 'UNION Rune',        symbol: '\u222A', color: '#e74c3c', desc: 'Combine all together' },
    { id: 'setintersect', name: 'INTERSECT Rune',   symbol: '\u2229', color: '#16a085', desc: 'Only what overlaps' },
    { id: 'subset',      name: 'SUBSET Rune',       symbol: '\u2286', color: '#d35400', desc: 'Contained within' },
    { id: 'possible',    name: 'POSSIBLE Rune',     symbol: '\u25C7', color: '#3498db', desc: 'Could be true' },
    { id: 'necessary',   name: 'NECESSARY Rune',    symbol: '\u25A0', color: '#2c3e50', desc: 'Must be true' }
];

// House interior definitions
// Each house has: id, name, width/height in tiles, a tile grid, and searchable spots with rune rewards
const H = { FLOOR: 0, WALL: 1, TABLE: 2, BED: 3, SHELF: 4, RUG: 5, CHEST: 6, PLANT: 7, DOOR: 8, CHAIR: 9, FIREPLACE: 10 };
const HOUSE_SOLID = new Set([H.WALL, H.TABLE, H.SHELF, H.CHEST, H.FIREPLACE]);

const HOUSE_INTERIORS = {
    // Town house 1 (left house, row 9 col 3-4)
    town_house_1: {
        name: 'Cozy Cottage',
        w: 10, h: 8,
        map: [
            [1,1,1,1,1,1,1,1,1,1],
            [1,4,4,0,0,0,0,4,4,1],
            [1,0,0,0,0,0,0,0,0,1],
            [1,2,9,0,5,5,0,3,3,1],
            [1,0,0,0,5,5,0,3,3,1],
            [1,7,0,0,0,0,0,0,7,1],
            [1,0,0,0,0,0,0,0,0,1],
            [1,1,1,1,8,8,1,1,1,1]
        ],
        searchSpots: [
            { row: 1, col: 1, runeId: 'and', searched: false },
            { row: 3, col: 1, runeId: 'or', searched: false },
            { row: 1, col: 8, runeId: 'true', searched: false }
        ],
        spawnRow: 6, spawnCol: 4
    },
    // Town house 2 (right house, row 9 col 19-20)
    town_house_2: {
        name: 'Scholar\'s Study',
        w: 10, h: 8,
        map: [
            [1,1,1,1,1,1,1,1,1,1],
            [1,4,4,4,0,0,4,4,4,1],
            [1,0,0,0,0,0,0,0,0,1],
            [1,6,0,0,5,5,0,0,6,1],
            [1,0,0,0,5,5,0,0,0,1],
            [1,10,10,0,0,0,0,7,7,1],
            [1,0,0,0,0,0,0,0,0,1],
            [1,1,1,1,8,8,1,1,1,1]
        ],
        searchSpots: [
            { row: 3, col: 1, runeId: 'not', searched: false },
            { row: 3, col: 8, runeId: 'ifthen', searched: false },
            { row: 1, col: 2, runeId: 'false', searched: false },
            { row: 1, col: 7, runeId: 'equiv', searched: false }
        ],
        spawnRow: 6, spawnCol: 4
    },
    // Island hut 1 (main village hut)
    island_hut_1: {
        name: 'Island Hut',
        w: 10, h: 8,
        map: [
            [1,1,1,1,1,1,1,1,1,1],
            [1,0,0,0,0,0,0,0,0,1],
            [1,7,0,0,0,0,0,0,7,1],
            [1,0,0,5,5,5,5,0,0,1],
            [1,6,0,0,0,0,0,0,6,1],
            [1,0,0,0,0,0,0,0,0,1],
            [1,7,0,0,0,0,0,0,7,1],
            [1,1,1,1,8,8,1,1,1,1]
        ],
        searchSpots: [
            { row: 4, col: 1, runeId: 'forall', searched: false },
            { row: 4, col: 8, runeId: 'exists', searched: false },
            { row: 2, col: 1, runeId: 'xor', searched: false }
        ],
        spawnRow: 6, spawnCol: 4
    },
    // Island hut 2 (smaller hut)
    island_hut_2: {
        name: 'Mystic Shack',
        w: 10, h: 8,
        map: [
            [1,1,1,1,1,1,1,1,1,1],
            [1,4,0,0,0,0,0,0,4,1],
            [1,0,0,0,0,0,0,0,0,1],
            [1,6,0,0,2,2,0,0,6,1],
            [1,0,0,0,9,9,0,0,0,1],
            [1,0,0,0,0,0,0,0,0,1],
            [1,7,0,0,0,0,0,0,7,1],
            [1,1,1,1,8,8,1,1,1,1]
        ],
        searchSpots: [
            { row: 1, col: 1, runeId: 'nand', searched: false },
            { row: 1, col: 8, runeId: 'contradiction', searched: false },
            { row: 3, col: 1, runeId: 'tautology', searched: false },
            { row: 3, col: 8, runeId: 'therefore', searched: false }
        ],
        spawnRow: 6, spawnCol: 4
    }
};

// Map house tiles on the overworld to interior IDs
const HOUSE_LOCATIONS = {
    town: [
        { col: 3, row: 9, interiorId: 'town_house_1' },
        { col: 4, row: 9, interiorId: 'town_house_1' },
        { col: 19, row: 9, interiorId: 'town_house_2' },
        { col: 20, row: 9, interiorId: 'town_house_2' }
    ],
    island: [
        { col: 10, row: 4, interiorId: 'island_hut_1' },
        { col: 11, row: 4, interiorId: 'island_hut_1' },
        { col: 12, row: 4, interiorId: 'island_hut_1' },
        { col: 16, row: 4, interiorId: 'island_hut_2' },
        { col: 17, row: 4, interiorId: 'island_hut_2' }
    ]
};

// House interior state
let houseInterior = null; // { id, playerCol, playerRow }

const HOUSE_TILE_SIZE = 56; // slightly larger tiles for interiors

const HOUSE_TILE_COLORS = {
    [H.FLOOR]: '#b89868',
    [H.WALL]: '#6a4a2a',
    [H.TABLE]: '#8a6a38',
    [H.BED]: '#4a6a90',
    [H.SHELF]: '#7a5a30',
    [H.RUG]: '#8a3030',
    [H.CHEST]: '#c4a040',
    [H.PLANT]: '#3a8040',
    [H.DOOR]: '#a08050',
    [H.CHAIR]: '#7a6040',
    [H.FIREPLACE]: '#3a2010'
};

function enterHouse(interiorId) {
    const interior = HOUSE_INTERIORS[interiorId];
    if (!interior) return;

    // Initialize search spots from save data
    if (state.searchedRunes && state.searchedRunes[interiorId]) {
        interior.searchSpots.forEach(s => {
            if (state.searchedRunes[interiorId].includes(s.runeId)) s.searched = true;
        });
    }

    houseInterior = {
        id: interiorId,
        interior: interior,
        playerCol: interior.spawnCol,
        playerRow: interior.spawnRow
    };
    state._prevLocation = state.location;
    state._prevCol = state.playerCol;
    state._prevRow = state.playerRow;
    // Stay on the game screen, just switch rendering
    state.paused = false;
}

function exitHouse() {
    if (!houseInterior) return;
    state.location = state._prevLocation;
    state.playerCol = state._prevCol;
    state.playerRow = state._prevRow;
    houseInterior = null;
}

function drawHouseInterior() {
    if (!houseInterior) return;
    const interior = houseInterior.interior;
    const TS = HOUSE_TILE_SIZE;
    const mapW = interior.w * TS;
    const mapH = interior.h * TS;

    // Center the house on the canvas
    const offX = (CANVAS_W - mapW) / 2;
    const offY = (CANVAS_H - mapH) / 2;

    // Dark background
    ctx.fillStyle = '#0a0a1a';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Draw tiles
    for (let r = 0; r < interior.h; r++) {
        for (let c = 0; c < interior.w; c++) {
            const tile = interior.map[r][c];
            const x = offX + c * TS;
            const y = offY + r * TS;

            // Floor under everything
            ctx.fillStyle = HOUSE_TILE_COLORS[H.FLOOR];
            ctx.fillRect(x, y, TS, TS);

            if (tile === H.WALL) {
                ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x, y, TS, TS);
                ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x + 2, y + 2, TS - 4, TS - 4);
                // Brick pattern
                ctx.fillStyle = '#604020';
                for (let by = 0; by < TS; by += 10) {
                    const bOff = (by / 10) % 2 === 0 ? 0 : TS / 2;
                    ctx.fillRect(x + bOff, y + by, TS / 2, 1);
                    ctx.fillRect(x, y + by, TS, 1);
                }
            } else if (tile === H.TABLE) {
                ctx.fillStyle = '#8a6a38'; ctx.fillRect(x + 4, y + 4, TS - 8, TS - 8);
                ctx.fillStyle = '#9a7a48'; ctx.fillRect(x + 6, y + 6, TS - 12, TS - 12);
                // Legs
                ctx.fillStyle = '#6a4a20';
                ctx.fillRect(x + 6, y + 6, 4, 4); ctx.fillRect(x + TS - 12, y + 6, 4, 4);
                ctx.fillRect(x + 6, y + TS - 12, 4, 4); ctx.fillRect(x + TS - 12, y + TS - 12, 4, 4);
            } else if (tile === H.BED) {
                ctx.fillStyle = '#4a6a90'; ctx.fillRect(x + 4, y + 4, TS - 8, TS - 8);
                ctx.fillStyle = '#6a8ab0'; ctx.fillRect(x + 6, y + 6, TS - 12, TS - 16);
                // Pillow
                ctx.fillStyle = '#e8e0d0'; ctx.fillRect(x + 8, y + 6, TS - 18, 10);
                ctx.fillStyle = '#f0e8e0'; ctx.fillRect(x + 10, y + 8, TS - 22, 6);
            } else if (tile === H.SHELF) {
                ctx.fillStyle = '#7a5a30'; ctx.fillRect(x + 2, y + 2, TS - 4, TS - 4);
                ctx.fillStyle = '#8a6a40'; ctx.fillRect(x + 4, y + 4, TS - 8, TS - 8);
                // Books
                ctx.fillStyle = '#c03030'; ctx.fillRect(x + 8, y + 6, 6, 14);
                ctx.fillStyle = '#3050a0'; ctx.fillRect(x + 16, y + 6, 5, 12);
                ctx.fillStyle = '#308030'; ctx.fillRect(x + 24, y + 6, 6, 14);
                ctx.fillStyle = '#c0a030'; ctx.fillRect(x + 8, y + 24, 5, 12);
                ctx.fillStyle = '#8030a0'; ctx.fillRect(x + 16, y + 24, 6, 14);
            } else if (tile === H.RUG) {
                ctx.fillStyle = '#8a3030'; ctx.fillRect(x + 4, y + 4, TS - 8, TS - 8);
                ctx.fillStyle = '#a04040'; ctx.fillRect(x + 8, y + 8, TS - 16, TS - 16);
                ctx.fillStyle = '#c4a050'; ctx.fillRect(x + 6, y + TS / 2 - 1, TS - 12, 2);
                ctx.fillRect(x + TS / 2 - 1, y + 6, 2, TS - 12);
            } else if (tile === H.CHEST) {
                ctx.fillStyle = '#8a6a30'; ctx.fillRect(x + 8, y + 10, TS - 16, TS - 16);
                ctx.fillStyle = '#a07a40'; ctx.fillRect(x + 10, y + 12, TS - 20, TS - 20);
                ctx.fillStyle = '#6a5020'; ctx.fillRect(x + 8, y + 8, TS - 16, 6);
                // Clasp
                ctx.fillStyle = '#f5c842'; ctx.fillRect(x + TS / 2 - 2, y + TS / 2, 4, 4);
            } else if (tile === H.PLANT) {
                ctx.fillStyle = '#5a3a18'; ctx.fillRect(x + TS / 2 - 4, y + TS / 2, 8, TS / 2 - 4);
                ctx.fillStyle = '#3a8040'; ctx.fillRect(x + TS / 2 - 10, y + 8, 20, 16);
                ctx.fillStyle = '#4a9050'; ctx.fillRect(x + TS / 2 - 6, y + 4, 12, 12);
            } else if (tile === H.DOOR) {
                ctx.fillStyle = '#a08050'; ctx.fillRect(x + 4, y, TS - 8, TS);
                ctx.fillStyle = '#b09060'; ctx.fillRect(x + 8, y + 4, TS - 16, TS - 4);
                ctx.fillStyle = '#f0c040'; ctx.fillRect(x + TS - 14, y + TS / 2, 3, 3);
            } else if (tile === H.CHAIR) {
                ctx.fillStyle = '#7a6040'; ctx.fillRect(x + 10, y + 10, TS - 20, TS - 14);
                ctx.fillStyle = '#8a7050'; ctx.fillRect(x + 12, y + 12, TS - 24, TS - 18);
                ctx.fillStyle = '#6a5030'; ctx.fillRect(x + 12, y + 4, TS - 24, 10);
            } else if (tile === H.FIREPLACE) {
                ctx.fillStyle = '#3a2010'; ctx.fillRect(x + 2, y + 2, TS - 4, TS - 4);
                ctx.fillStyle = '#1a1008'; ctx.fillRect(x + 8, y + 10, TS - 16, TS - 14);
                // Fire
                const fh = 8 + Math.sin(state.animFrame * 0.15) * 4;
                ctx.fillStyle = '#e06020'; ctx.fillRect(x + 14, y + TS - 10 - fh, 10, fh);
                ctx.fillStyle = '#f0a030'; ctx.fillRect(x + 16, y + TS - 8 - fh, 6, fh - 2);
                ctx.fillStyle = '#f0d040'; ctx.fillRect(x + 18, y + TS - 6 - fh / 2, 3, fh / 2);
            }

            // Search spot sparkle
            const spot = interior.searchSpots.find(s => s.row === r && s.col === c && !s.searched);
            if (spot) {
                const sparkle = Math.sin(state.animFrame * 0.1 + r * 2 + c * 3) * 0.3 + 0.5;
                ctx.fillStyle = `rgba(245,200,66,${sparkle})`;
                ctx.fillRect(x + TS / 2 - 3, y + 4, 6, 6);
                ctx.fillRect(x + TS / 2 - 1, y + 2, 2, 10);
                ctx.fillRect(x + TS / 2 - 5, y + 6, 10, 2);
            }
        }
    }

    // Draw player
    const px2 = offX + houseInterior.playerCol * TS;
    const py2 = offY + houseInterior.playerRow * TS;
    drawCharSprite(ctx, px2 + TS / 2, py2 + TS / 2 + 4, state.character, state.walkFrame, 1.2, false);

    // HUD overlay
    ctx.fillStyle = 'rgba(0,0,0,0.7)';
    ctx.fillRect(0, 0, CANVAS_W, 22);
    ctx.font = '9px "Press Start 2P", monospace';
    ctx.textBaseline = 'middle';
    ctx.textAlign = 'left';
    ctx.fillStyle = '#f5c842';
    ctx.fillText(interior.name, 8, 12);
    ctx.textAlign = 'right';
    ctx.fillStyle = '#8888aa';
    ctx.fillText('Space: Search | Esc: Exit', CANVAS_W - 8, 12);

    // Runes found counter
    const found = (state.collectedRunes || []).length;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#4ecca3';
    ctx.fillText(`Runes: ${found}/${LOGIC_RUNES.length}`, CANVAS_W / 2, 12);
}

let _lastHouseMove = 0;
function handleHouseInput() {
    if (!houseInterior) return false;
    const interior = houseInterior.interior;
    const now = performance.now();

    // Movement with delay matching overworld
    let dr = 0, dc = 0;
    if (keys['arrowup'] || keys['w']) dr = -1;
    if (keys['arrowdown'] || keys['s']) dr = 1;
    if (keys['arrowleft'] || keys['a']) dc = -1;
    if (keys['arrowright'] || keys['d']) dc = 1;

    if ((dr !== 0 || dc !== 0) && now - _lastHouseMove > 150) {
        _lastHouseMove = now;
        const nr = houseInterior.playerRow + dr;
        const nc = houseInterior.playerCol + dc;
        if (nr >= 0 && nr < interior.h && nc >= 0 && nc < interior.w) {
            const tile = interior.map[nr][nc];
            if (!HOUSE_SOLID.has(tile)) {
                houseInterior.playerRow = nr;
                houseInterior.playerCol = nc;
                state.walkFrame++;
            }
            // Door = exit
            if (tile === H.DOOR) {
                exitHouse();
                return true;
            }
        }
    }

    return true; // consume input
}

function searchHouseSpot() {
    if (!houseInterior) return;
    const interior = houseInterior.interior;
    const pr = houseInterior.playerRow;
    const pc = houseInterior.playerCol;

    // Check all adjacent tiles for searchable spots
    for (let dr = -1; dr <= 1; dr++) {
        for (let dc = -1; dc <= 1; dc++) {
            const r = pr + dr, c = pc + dc;
            const spot = interior.searchSpots.find(s => s.row === r && s.col === c && !s.searched);
            if (spot) {
                if (state.collectedRunes && state.collectedRunes.includes(spot.runeId)) {
                    showDialogue('\u{1F50D}', 'Search', 'You already collected this rune.');
                    return;
                }
                // Show a quiz question before granting the rune
                const rune = LOGIC_RUNES.find(r2 => r2.id === spot.runeId);
                showRuneQuiz(rune, spot);
                return;
            }
        }
    }
    showDialogue('\u{1F50D}', 'Search', 'Nothing to find here.');
}

// Rune-specific quiz questions
const RUNE_QUESTIONS = {
    'and':    { q: '"A AND B" is true when:', choices: ['Only A is true', 'Only B is true', 'Both A and B are true', 'Neither is true'], answer: 2 },
    'or':     { q: '"A OR B" is true when:', choices: ['Both must be true', 'At least one is true', 'Neither is true', 'Exactly one is true'], answer: 1 },
    'not':    { q: 'NOT TRUE equals:', choices: ['TRUE', 'FALSE', 'MAYBE', 'BOTH'], answer: 1 },
    'ifthen': { q: '"IF P THEN Q" is false only when:', choices: ['P is false', 'Q is true', 'P is true and Q is false', 'Both are false'], answer: 2 },
    'equiv':  { q: 'Two statements are equivalent when they:', choices: ['Sound similar', 'Always have the same truth value', 'Are both short', 'Use the same words'], answer: 1 },
    'forall': { q: '"For all X, P(X)" means:', choices: ['P is true for some X', 'P is true for every X', 'P is false for all X', 'X does not exist'], answer: 1 },
    'exists': { q: '"There exists X such that P(X)" means:', choices: ['P is true for every X', 'P is true for at least one X', 'P is false for all X', 'No such X exists'], answer: 1 },
    'true':   { q: 'In logic, TRUE means a statement:', choices: ['Might be correct', 'Is definitely correct', 'Is an opinion', 'Sounds right'], answer: 1 },
    'false':  { q: 'A FALSE statement is one that:', choices: ['Might be wrong', 'Is definitely not the case', 'Is unknown', 'Has no answer'], answer: 1 },
    'xor':    { q: 'XOR (exclusive or) is true when:', choices: ['Both are true', 'Neither is true', 'Exactly one is true', 'At least one is true'], answer: 2 },
    'nand':   { q: 'NAND is the same as:', choices: ['AND', 'NOT AND', 'OR', 'NOT OR'], answer: 1 },
    'contradiction': { q: 'A contradiction is a statement that is:', choices: ['Always true', 'Always false', 'Sometimes true', 'Unknown'], answer: 1 },
    'tautology': { q: 'A tautology is a statement that is:', choices: ['Always true', 'Always false', 'Sometimes true', 'A paradox'], answer: 0 },
    'therefore': { q: 'The word "therefore" signals:', choices: ['A premise', 'A conclusion', 'A question', 'A definition'], answer: 1 },
    'because': { q: 'The word "because" signals:', choices: ['A conclusion', 'A premise/reason', 'A question', 'An exclamation'], answer: 1 },
    'setunion': { q: 'The UNION of sets A and B contains:', choices: ['Only items in both', 'Everything in A or B or both', 'Nothing', 'Only items in A'], answer: 1 },
    'setintersect': { q: 'The INTERSECTION of sets A and B contains:', choices: ['Everything in A or B', 'Only items in BOTH A and B', 'Only items in A', 'Nothing'], answer: 1 },
    'subset': { q: 'A is a SUBSET of B means:', choices: ['A and B are equal', 'Every element of A is also in B', 'B is inside A', 'A and B have nothing in common'], answer: 1 },
    'possible': { q: 'Something is POSSIBLE if it:', choices: ['Must be true', 'Could be true', 'Must be false', 'Is always true'], answer: 1 },
    'necessary': { q: 'Something is NECESSARY if it:', choices: ['Might be true', 'Could be false', 'Must be true in all cases', 'Is just an opinion'], answer: 2 }
};

function showRuneQuiz(rune, spot) {
    const question = RUNE_QUESTIONS[rune.id];
    if (!question) {
        // No question defined, just give the rune
        grantRune(rune, spot);
        return;
    }

    state.paused = true;
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);z-index:100;display:flex;align-items:center;justify-content:center;';

    const box = document.createElement('div');
    box.style.cssText = 'background:var(--panel-bg);border:3px solid var(--gold);padding:24px;max-width:500px;width:90%;font-family:"Press Start 2P",monospace;';

    const header = document.createElement('div');
    header.style.cssText = 'color:var(--gold);font-size:12px;margin-bottom:6px;text-align:center;';
    header.innerHTML = `<span style="font-size:28px;color:${rune.color}">${rune.symbol}</span>`;
    box.appendChild(header);

    const title = document.createElement('div');
    title.style.cssText = 'color:var(--gold);font-size:10px;margin-bottom:14px;text-align:center;';
    title.textContent = `To claim the ${rune.name}, answer this:`;
    box.appendChild(title);

    const qText = document.createElement('div');
    qText.style.cssText = 'font-size:10px;color:var(--text);line-height:2.2;margin-bottom:14px;';
    qText.textContent = question.q;
    box.appendChild(qText);

    // Shuffle choices
    const indexed = question.choices.map((text2, i) => ({ text: text2, isCorrect: i === question.answer }));
    for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    const correctIdx = indexed.findIndex(c => c.isCorrect);

    const choicesDiv = document.createElement('div');
    choicesDiv.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

    indexed.forEach((choice, i) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.textContent = choice.text;
        btn.addEventListener('click', () => {
            choicesDiv.querySelectorAll('.btn-choice').forEach(b2 => b2.style.pointerEvents = 'none');
            choicesDiv.children[correctIdx].classList.add('correct');

            if (i === correctIdx) {
                playSound('victory');
                const fb = document.createElement('div');
                fb.style.cssText = 'color:var(--success);font-size:10px;margin-top:10px;text-align:center;';
                fb.textContent = t('runeYours');
                box.appendChild(fb);
                setTimeout(() => {
                    overlay.remove();
                    state.paused = false;
                    grantRune(rune, spot);
                }, 1200);
            } else {
                btn.classList.add('incorrect');
                playSound('hurt');
                const fb = document.createElement('div');
                fb.style.cssText = 'color:var(--accent);font-size:9px;margin-top:10px;text-align:center;line-height:2;';
                fb.innerHTML = `Wrong! The answer is: <span style="color:var(--success)">${escapeHtml(indexed[correctIdx].text)}</span><br>Come back and try again!`;
                box.appendChild(fb);
                setTimeout(() => { overlay.remove(); state.paused = false; }, 2500);
            }
        });
        choicesDiv.appendChild(btn);
    });
    box.appendChild(choicesDiv);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
}

function grantRune(rune, spot) {
    spot.searched = true;
    if (!state.collectedRunes) state.collectedRunes = [];
    if (!state.searchedRunes) state.searchedRunes = {};
    if (!state.searchedRunes[houseInterior.id]) state.searchedRunes[houseInterior.id] = [];
    state.searchedRunes[houseInterior.id].push(spot.runeId);
    state.collectedRunes.push(spot.runeId);
    playSound('gem');
    showRuneFound(rune);
    autoSave();
}

function showRuneFound(rune) {
    if (!rune) return;
    // Show a centered overlay
    const overlay = document.createElement('div');
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.8);z-index:100;display:flex;align-items:center;justify-content:center;';
    const box = document.createElement('div');
    box.style.cssText = 'background:var(--panel-bg);border:3px solid var(--gold);padding:30px 40px;text-align:center;font-family:"Press Start 2P",monospace;max-width:400px;';
    box.innerHTML = `
        <div style="font-size:48px;margin-bottom:12px;color:${rune.color};text-shadow:0 0 20px ${rune.color};">${rune.symbol}</div>
        <div style="font-size:14px;color:var(--gold);margin-bottom:8px;">${escapeHtml(rune.name)}</div>
        <div style="font-size:9px;color:var(--text);margin-bottom:6px;line-height:2;">${escapeHtml(rune.desc)}</div>
        <div style="font-size:8px;color:var(--text-dim);margin-bottom:16px;">Logic Rune ${(state.collectedRunes || []).length}/${LOGIC_RUNES.length}</div>
    `;
    const btn = document.createElement('button');
    btn.className = 'btn btn-primary';
    btn.textContent = t('collect');
    btn.addEventListener('click', () => overlay.remove());
    box.appendChild(btn);
    overlay.appendChild(box);
    document.body.appendChild(overlay);

    // Also close on Space
    const closeHandler = (e) => {
        if (e.key === ' ' || e.key === 'Escape') { overlay.remove(); document.removeEventListener('keydown', closeHandler); }
    };
    setTimeout(() => document.addEventListener('keydown', closeHandler), 200);
}

// ============================================================
// CHALLENGE MODE
// ============================================================
let challenge = null; // active challenge state

const CHALLENGE_BADGES = [
    { name: 'Bronze',    minQ: 5,   class: 'bronze' },
    { name: 'Silver',    minQ: 15,  class: 'silver' },
    { name: 'Gold',      minQ: 30,  class: 'gold' },
    { name: 'Platinum',  minQ: 50,  class: 'platinum' },
    { name: 'Legendary', minQ: 80,  class: 'legendary' }
];

function showFerryMenu(npc) {
    state.dialogueOpen = true;
    state.paused = true;
    const panel = document.getElementById('dialogue-panel');
    panel.style.display = 'flex';
    document.getElementById('dialogue-portrait').textContent = npc.sprite;
    document.getElementById('dialogue-speaker').textContent = getNpcName(npc.name);
    document.getElementById('interact-prompt').style.display = 'none';

    const isOnIsland = state.location === 'island';
    document.getElementById('dialogue-text').textContent = isOnIsland
        ? 'Ready to head back to Coral Cove Beach?'
        : 'Ahoy! Want to take the ferry to the mysterious island?';

    const choicesEl = document.getElementById('dialogue-choices');
    choicesEl.innerHTML = '';

    const goBtn = document.createElement('button');
    goBtn.className = 'btn btn-choice';
    goBtn.style.borderColor = 'var(--gold)';
    goBtn.textContent = isOnIsland ? 'Sail to Beach' : 'Sail to the Island!';
    goBtn.addEventListener('click', () => {
        hideDialogue();
        const destination = isOnIsland ? 'beach' : 'island';
        startFerryRide(destination);
    });
    choicesEl.appendChild(goBtn);

    // Chat
    const chatBtn = document.createElement('button');
    chatBtn.className = 'btn btn-choice';
    chatBtn.textContent = t('tellAboutIsland');
    chatBtn.addEventListener('click', () => {
        if (!state.npcDialogueIndex[npc.name]) state.npcDialogueIndex[npc.name] = 0;
        currentDialogueNPC = npc;
        const idx = state.npcDialogueIndex[npc.name];
        const line = getNpcDialogue(npc.name, idx % npc.dialogue.length);
        const hasMore = ((idx + 1) % npc.dialogue.length) !== 0;
        document.getElementById('dialogue-text').textContent = line;
        choicesEl.innerHTML = hasMore
            ? '<span style="color:var(--text-dim);font-size:9px">[Space] ...</span>'
            : `<span style="color:var(--text-dim);font-size:9px">[Space] ${t('close')}</span>`;
    });
    choicesEl.appendChild(chatBtn);

    const leaveBtn = document.createElement('button');
    leaveBtn.className = 'btn btn-choice';
    leaveBtn.textContent = t('notNow');
    leaveBtn.addEventListener('click', () => hideDialogue());
    choicesEl.appendChild(leaveBtn);
}

function startFerryRide(destination) {
    showScreen('ferry');
    const canvas = document.getElementById('ferry-canvas');
    const c = canvas.getContext('2d');
    const W = 800, H = 500;
    canvas.width = W; canvas.height = H;

    const textEl = document.getElementById('ferry-text');
    textEl.textContent = destination === 'island' ? 'Sailing to Mystery Island...' : 'Sailing back to Coral Cove...';

    let frame = 0;
    const duration = 600; // 10 seconds at 60fps
    let ferryX = -200; // ferry starts off-screen left

    // Seagulls
    const gulls = [];
    for (let i = 0; i < 4; i++) {
        gulls.push({ x: Math.random() * W, y: 30 + Math.random() * 60, speed: 0.5 + Math.random() * 0.8, wing: Math.random() * Math.PI * 2 });
    }

    // Clouds
    const clouds = [];
    for (let i = 0; i < 5; i++) {
        clouds.push({ x: i * 180 + Math.random() * 60, y: 20 + Math.random() * 40, w: 60 + Math.random() * 50 });
    }

    function drawFerry(c, fx, fy) {
        // Hull (green, flat-bottomed ferry shape)
        c.fillStyle = '#1a5a30';
        c.beginPath();
        c.moveTo(fx - 80, fy);
        c.lineTo(fx - 90, fy + 20);
        c.lineTo(fx + 90, fy + 20);
        c.lineTo(fx + 100, fy);
        c.closePath();
        c.fill();
        // Hull bottom curve
        c.fillStyle = '#145028';
        c.beginPath();
        c.moveTo(fx - 88, fy + 18);
        c.quadraticCurveTo(fx, fy + 30, fx + 88, fy + 18);
        c.lineTo(fx + 88, fy + 20);
        c.lineTo(fx - 88, fy + 20);
        c.closePath();
        c.fill();
        // Waterline
        c.fillStyle = '#c03030';
        c.fillRect(fx - 85, fy + 16, 170, 3);

        // Deck (white)
        c.fillStyle = '#f0ece0';
        c.fillRect(fx - 75, fy - 15, 150, 18);
        c.fillStyle = '#e8e4d8';
        c.fillRect(fx - 70, fy - 12, 140, 12);

        // Car deck (lower)
        c.fillStyle = '#d8d4c8';
        c.fillRect(fx - 65, fy - 4, 130, 6);
        // Cars on deck
        for (let i = 0; i < 4; i++) {
            const cx2 = fx - 50 + i * 28;
            c.fillStyle = ['#c04040', '#4040c0', '#40a040', '#a0a040'][i];
            c.fillRect(cx2, fy - 10, 14, 7);
            c.fillStyle = '#80c8e0';
            c.fillRect(cx2 + 2, fy - 10, 4, 3);
            c.fillRect(cx2 + 8, fy - 10, 4, 3);
        }

        // Bridge / wheelhouse (tall white structure)
        c.fillStyle = '#f4f0e8';
        c.fillRect(fx - 20, fy - 45, 40, 32);
        c.fillStyle = '#e8e4dc';
        c.fillRect(fx - 16, fy - 42, 32, 26);
        // Bridge windows (panoramic)
        c.fillStyle = '#60a8d0';
        c.fillRect(fx - 18, fy - 40, 36, 10);
        c.fillStyle = '#80c0e0';
        c.fillRect(fx - 16, fy - 38, 32, 6);
        // Window dividers
        c.fillStyle = '#f0ece0';
        for (let i = 0; i < 4; i++) c.fillRect(fx - 14 + i * 8, fy - 40, 1, 10);

        // Smokestack
        c.fillStyle = '#2a2a2a';
        c.fillRect(fx + 8, fy - 58, 10, 16);
        c.fillStyle = '#3a3a3a';
        c.fillRect(fx + 10, fy - 56, 6, 12);
        // Smoke puffs
        const smokeT = frame * 0.05;
        for (let i = 0; i < 3; i++) {
            const sx = fx + 13 + i * 6 + Math.sin(smokeT + i) * 4;
            const sy = fy - 60 - i * 8 - (frame * 0.3 + i * 10) % 30;
            const sa = 0.15 - i * 0.04;
            if (sa > 0) {
                c.fillStyle = `rgba(180,180,180,${sa})`;
                c.beginPath(); c.arc(sx, sy, 5 + i * 2, 0, Math.PI * 2); c.fill();
            }
        }

        // Railing posts
        c.fillStyle = '#c0bca0';
        for (let i = 0; i < 8; i++) {
            c.fillRect(fx - 70 + i * 20, fy - 17, 2, 4);
        }

        // WSF-style green stripe on hull
        c.fillStyle = '#1a7a3a';
        c.fillRect(fx - 82, fy + 4, 164, 4);

        // Ferry name on hull
        c.font = 'bold 9px "Press Start 2P", monospace';
        c.fillStyle = '#e0dcc0';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('HIYU', fx + 40, fy + 10);
    }

    function renderFrame() {
        if (frame >= duration) {
            // Arrive at destination
            if (destination === 'island') {
                state.location = 'island';
                state.playerCol = 4;
                state.playerRow = 4;
                discoverArea('island');
            } else {
                state.location = 'beach';
                state.playerCol = 3;
                state.playerRow = 6;
            }
            updateHUD();
            updateInteractPrompt();
            autoSave();
            showScreen('game');
            return;
        }

        frame++;
        const t = frame / duration; // 0 to 1

        // Sky gradient (shifts from blue to sunset-ish midway, back to blue)
        const sunsetT = Math.sin(t * Math.PI);
        for (let y = 0; y < H * 0.55; y++) {
            const yt = y / (H * 0.55);
            const r = Math.floor(60 + yt * 60 + sunsetT * 40);
            const g = Math.floor(140 + yt * 60 + sunsetT * 20);
            const b = Math.floor(210 + yt * 20 - sunsetT * 20);
            c.fillStyle = `rgb(${r},${g},${b})`;
            c.fillRect(0, y, W, 1);
        }

        // Sun
        const sunX = W * 0.75 - t * 100;
        const sunY = 60 + sunsetT * 20;
        c.fillStyle = `rgba(255,220,100,${0.3 + sunsetT * 0.2})`;
        c.beginPath(); c.arc(sunX, sunY, 30, 0, Math.PI * 2); c.fill();
        c.fillStyle = '#ffe870';
        c.beginPath(); c.arc(sunX, sunY, 18, 0, Math.PI * 2); c.fill();

        // Clouds
        clouds.forEach(cl => {
            cl.x -= 0.3;
            if (cl.x + cl.w < 0) cl.x = W + 20;
            c.fillStyle = 'rgba(255,255,255,0.6)';
            c.fillRect(cl.x, cl.y, cl.w, 14);
            c.fillStyle = 'rgba(255,255,255,0.4)';
            c.fillRect(cl.x + 8, cl.y - 6, cl.w * 0.7, 10);
            c.fillRect(cl.x + 5, cl.y + 12, cl.w * 0.8, 8);
        });

        // Distant land (if approaching island)
        if (t > 0.6 && destination === 'island') {
            const landAlpha = (t - 0.6) * 2.5;
            c.fillStyle = `rgba(40,100,50,${Math.min(1, landAlpha)})`;
            c.fillRect(W * 0.6, H * 0.42, W * 0.35, H * 0.13);
            // Palm silhouettes
            c.fillStyle = `rgba(30,80,40,${Math.min(1, landAlpha)})`;
            for (let i = 0; i < 4; i++) {
                const px2 = W * 0.65 + i * 40;
                c.fillRect(px2, H * 0.38, 4, 16);
                c.fillRect(px2 - 6, H * 0.36, 14, 6);
            }
        }

        // Ocean
        for (let y = Math.floor(H * 0.55); y < H; y++) {
            const yt = (y - H * 0.55) / (H * 0.45);
            const wave = Math.sin(y * 0.12 + frame * 0.03) * 3;
            const r = Math.floor(15 + yt * 15 + wave);
            const g = Math.floor(60 + yt * 30 + wave);
            const b = Math.floor(120 + yt * 40);
            c.fillStyle = `rgb(${r},${g},${b})`;
            c.fillRect(0, y, W, 1);
        }

        // Wave crests
        for (let i = 0; i < 8; i++) {
            const wy = H * 0.58 + i * 12 + Math.sin(frame * 0.02 + i) * 3;
            const wx = (frame * 0.5 + i * 100) % W;
            c.fillStyle = 'rgba(200,230,255,0.2)';
            c.fillRect(wx, wy, 40, 2);
            c.fillRect(wx + 50, wy + 4, 30, 2);
        }

        // Foam/wake behind ferry
        const ferryY = H * 0.55 + Math.sin(frame * 0.04) * 4;
        ferryX = -150 + t * (W + 300); // moves across screen

        // Wake
        for (let i = 0; i < 6; i++) {
            const wakeX = ferryX - 100 - i * 20;
            const wakeY = ferryY + 18 + Math.sin(frame * 0.06 + i) * 2;
            const wakeA = 0.15 - i * 0.02;
            if (wakeA > 0 && wakeX > 0) {
                c.fillStyle = `rgba(200,230,255,${wakeA})`;
                c.fillRect(wakeX, wakeY, 15, 3);
            }
        }

        // Draw the ferry
        drawFerry(c, ferryX, ferryY);

        // Seagulls
        gulls.forEach(g2 => {
            g2.x -= g2.speed;
            g2.wing += 0.08;
            if (g2.x < -20) { g2.x = W + 20; g2.y = 30 + Math.random() * 60; }
            const wingY = Math.sin(g2.wing) * 4;
            c.fillStyle = '#f0f0f0';
            c.fillRect(g2.x - 6, g2.y + wingY, 5, 2);
            c.fillRect(g2.x + 2, g2.y - wingY, 5, 2);
            c.fillStyle = '#e0e0e0';
            c.fillRect(g2.x - 1, g2.y, 3, 3);
        });

        requestAnimationFrame(renderFrame);
    }

    requestAnimationFrame(renderFrame);
}

function showChallengeMasterMenu(npc) {
    state.dialogueOpen = true;
    state.paused = true;
    const panel = document.getElementById('dialogue-panel');
    panel.style.display = 'flex';
    document.getElementById('dialogue-portrait').textContent = npc.sprite;
    document.getElementById('dialogue-speaker').textContent = getNpcName(npc.name);
    document.getElementById('dialogue-text').textContent = t('readyChallenge');
    document.getElementById('interact-prompt').style.display = 'none';

    const choicesEl = document.getElementById('dialogue-choices');
    choicesEl.innerHTML = '';

    // Best score display
    const best = state.challengeBest || 0;
    const bestBadge = getBadgeForScore(best);
    const infoBtn = document.createElement('button');
    infoBtn.className = 'btn btn-choice';
    infoBtn.innerHTML = `Best: ${best} pts${bestBadge ? ' | ' + bestBadge.name : ''} | Answered: ${state.challengeTotalAnswered || 0}`;
    infoBtn.style.pointerEvents = 'none';
    infoBtn.style.opacity = '0.7';
    choicesEl.appendChild(infoBtn);

    // Start challenge
    const startBtn = document.createElement('button');
    startBtn.className = 'btn btn-choice';
    startBtn.style.borderColor = 'var(--gold)';
    startBtn.textContent = t('startChallenge');
    startBtn.addEventListener('click', () => {
        hideDialogue();
        startChallenge();
    });
    choicesEl.appendChild(startBtn);

    // Chat
    const chatBtn = document.createElement('button');
    chatBtn.className = 'btn btn-choice';
    chatBtn.textContent = t('tellMeMore');
    chatBtn.addEventListener('click', () => {
        if (!state.npcDialogueIndex[npc.name]) state.npcDialogueIndex[npc.name] = 0;
        currentDialogueNPC = npc;
        const idx = state.npcDialogueIndex[npc.name];
        const line = getNpcDialogue(npc.name, idx % npc.dialogue.length);
        const hasMore = ((idx + 1) % npc.dialogue.length) !== 0;
        document.getElementById('dialogue-text').textContent = line;
        choicesEl.innerHTML = hasMore
            ? '<span style="color:var(--text-dim);font-size:9px">[Space] ...</span>'
            : `<span style="color:var(--text-dim);font-size:9px">[Space] ${t('close')}</span>`;
    });
    choicesEl.appendChild(chatBtn);

    // Leave
    const leaveBtn = document.createElement('button');
    leaveBtn.className = 'btn btn-choice';
    leaveBtn.textContent = t('notNow');
    leaveBtn.addEventListener('click', () => hideDialogue());
    choicesEl.appendChild(leaveBtn);
}

function startChallenge() {
    // Build a big pool of all unlocked questions
    const unlocked = getUnlockedLessonIds();
    const allQuestions = [];
    unlocked.forEach(id => {
        const lesson = getLesson(id);
        if (lesson) {
            lesson.questions.forEach(q => allQuestions.push({ ...q, lessonId: id }));
        }
    });
    // Shuffle
    for (let i = allQuestions.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [allQuestions[i], allQuestions[j]] = [allQuestions[j], allQuestions[i]];
    }

    challenge = {
        questions: allQuestions,
        index: 0,
        score: 0,
        streak: 0,
        multiplier: 1,
        lives: 3,
        answered: 0,
        correct: 0
    };

    showScreen('challenge');
    document.querySelector('.challenge-footer').style.display = '';
    renderChallengeHUD();
    renderChallengeQuestion();
}

function renderChallengeHUD() {
    if (!challenge) return;
    document.getElementById('challenge-score').textContent = challenge.score;
    document.getElementById('challenge-multiplier').textContent = `x${challenge.multiplier}`;
    document.getElementById('challenge-streak').textContent = `Streak: ${challenge.streak}`;
    document.getElementById('challenge-answered').textContent = `Q: ${challenge.answered}`;

    // Lives as hearts
    let hearts = '';
    for (let i = 0; i < 3; i++) {
        hearts += i < challenge.lives ? '\u2764\uFE0F' : '\u{1F5A4}';
    }
    document.getElementById('challenge-lives').innerHTML = hearts;
}

function renderChallengeQuestion() {
    if (!challenge) return;

    // If we ran out of questions, cycle back with reshuffle
    if (challenge.index >= challenge.questions.length) {
        for (let i = challenge.questions.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [challenge.questions[i], challenge.questions[j]] = [challenge.questions[j], challenge.questions[i]];
        }
        challenge.index = 0;
    }

    const q = challenge.questions[challenge.index];
    document.getElementById('challenge-question').textContent = q.q;
    document.getElementById('challenge-feedback').textContent = '';
    document.getElementById('challenge-feedback').className = 'challenge-feedback';

    const choicesEl = document.getElementById('challenge-choices');
    choicesEl.innerHTML = '';

    // Shuffle choices
    const indexed = q.choices.map((text, i) => ({ text, isCorrect: i === q.answer }));
    for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    const correctIdx = indexed.findIndex(c => c.isCorrect);

    indexed.forEach((choice, i) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.textContent = choice.text;
        btn.addEventListener('click', () => answerChallenge(i, correctIdx, btn, q));
        choicesEl.appendChild(btn);
    });
}

function answerChallenge(selected, correct, btnEl, q) {
    const buttons = document.querySelectorAll('#challenge-choices .btn-choice');
    buttons.forEach(b => b.style.pointerEvents = 'none');
    buttons[correct].classList.add('correct');

    challenge.answered++;
    const isCorrect = selected === correct;

    trackQuizAnswer(isCorrect);
    if (q.lessonId) updateMasteryAfterAnswer(q.lessonId, isCorrect);
    if (q.lessonId && q.q) trackQuestionResult(q.lessonId, q.q, isCorrect);

    if (isCorrect) {
        challenge.correct++;
        challenge.streak++;
        // Multiplier increases every 5 streak
        challenge.multiplier = 1 + Math.floor(challenge.streak / 5);
        const points = 10 * challenge.multiplier;
        challenge.score += points;
        document.getElementById('challenge-feedback').textContent = `Correct! +${points} pts (x${challenge.multiplier})`;
        document.getElementById('challenge-feedback').className = 'challenge-feedback';
        document.getElementById('challenge-feedback').style.color = '#4ecca3';
        playSound('gem');
    } else {
        btnEl.classList.add('incorrect');
        challenge.streak = 0;
        challenge.multiplier = 1;
        challenge.lives--;
        document.getElementById('challenge-feedback').textContent = `Wrong! Lives: ${challenge.lives}`;
        document.getElementById('challenge-feedback').className = 'challenge-feedback';
        document.getElementById('challenge-feedback').style.color = '#e94560';
        playSound('hurt');
    }

    renderChallengeHUD();

    if (challenge.lives <= 0) {
        setTimeout(() => endChallenge(false), 1200);
        return;
    }

    challenge.index++;
    setTimeout(() => renderChallengeQuestion(), 1000);
}

function getBadgeForScore(answered) {
    let badge = null;
    for (const b of CHALLENGE_BADGES) {
        if (answered >= b.minQ) badge = b;
    }
    return badge;
}

function endChallenge(voluntary) {
    if (!challenge) return;
    const score = challenge.score;
    const answered = challenge.answered;
    const correct = challenge.correct;
    const badge = getBadgeForScore(answered);

    // Bank points as rubies (10 pts = 1 ruby)
    const rubiesEarned = Math.floor(score / 10);
    state.rubies += rubiesEarned;
    trackRubiesEarned(rubiesEarned);

    // Update best score
    if (!state.challengeBest || score > state.challengeBest) state.challengeBest = score;
    if (!state.challengeTotalAnswered) state.challengeTotalAnswered = 0;
    state.challengeTotalAnswered += answered;

    // Earn badge
    if (badge && (!state.challengeBadge || CHALLENGE_BADGES.indexOf(badge) > CHALLENGE_BADGES.findIndex(b => b.name === state.challengeBadge))) {
        state.challengeBadge = badge.name;
    }

    autoSave();

    // Show results
    const body = document.querySelector('.challenge-body');
    body.innerHTML = '';
    const result = document.createElement('div');
    result.className = 'challenge-result';
    result.innerHTML = `<div style="font-size:18px;color:var(--gold);margin-bottom:16px;">${voluntary ? t('challengeComplete') : t('gameOver')}</div>` +
        `<div style="font-size:12px;color:var(--text);">Score: <span style="color:var(--gold)">${score}</span></div>` +
        `<div style="font-size:10px;color:var(--text-dim);">Answered: ${answered} | Correct: ${correct} | Best Streak: ${challenge.streak || 0}</div>` +
        `<div style="font-size:12px;color:var(--success);margin-top:8px;">+${rubiesEarned} rubies banked!</div>`;

    if (badge) {
        result.innerHTML += `<div class="challenge-badge ${badge.class}">${badge.name} Badge</div>`;
    } else {
        result.innerHTML += `<div style="font-size:9px;color:var(--text-dim);margin-top:8px;">Answer 5+ questions to earn a badge!</div>`;
    }

    const returnBtn = document.createElement('button');
    returnBtn.className = 'btn btn-primary';
    returnBtn.textContent = t('returnToTown');
    returnBtn.style.marginTop = '20px';
    returnBtn.addEventListener('click', () => {
        challenge = null;
        updateHUD();
        showScreen('game');
    });
    result.appendChild(returnBtn);
    body.appendChild(result);

    document.getElementById('challenge-choices').innerHTML = '';
    document.getElementById('challenge-question').textContent = '';
    document.getElementById('challenge-feedback').textContent = '';
    document.querySelector('.challenge-footer').style.display = 'none';

    playSound(voluntary ? 'victory' : 'defeat');
}

// Quit button
document.getElementById('challenge-quit').addEventListener('click', () => {
    if (challenge) endChallenge(true);
});

// ============================================================
// LESSON DIAGRAMS (canvas-drawn visuals for each lesson)
// ============================================================
function drawLessonDiagram(lessonId, container) {
    const canvas = document.createElement('canvas');
    canvas.width = 520;
    canvas.height = 260;
    canvas.style.cssText = 'width:100%;max-width:520px;display:block;margin:12px auto;image-rendering:pixelated;border:1px solid #2a2a5a;background:#0a0a18;';
    container.appendChild(canvas);
    const c = canvas.getContext('2d');
    c.textBaseline = 'middle';

    function text(str, x, y, color, size) {
        c.font = `${size || 10}px "Press Start 2P", monospace`;
        c.fillStyle = color || '#e0e0e0';
        c.textAlign = 'center';
        c.fillText(str, x, y);
    }

    function box(x, y, w, h, color, label) {
        c.fillStyle = color || '#1a1a3e';
        c.fillRect(x, y, w, h);
        c.strokeStyle = '#4a4a7a';
        c.lineWidth = 2;
        c.strokeRect(x, y, w, h);
        if (label) text(label, x + w / 2, y + h / 2, '#e0e0e0', 9);
    }

    function arrow(x1, y1, x2, y2, color) {
        c.strokeStyle = color || '#f5c842';
        c.lineWidth = 2;
        c.beginPath(); c.moveTo(x1, y1); c.lineTo(x2, y2); c.stroke();
        // Arrowhead
        const angle = Math.atan2(y2 - y1, x2 - x1);
        c.beginPath();
        c.moveTo(x2, y2);
        c.lineTo(x2 - 8 * Math.cos(angle - 0.4), y2 - 8 * Math.sin(angle - 0.4));
        c.lineTo(x2 - 8 * Math.cos(angle + 0.4), y2 - 8 * Math.sin(angle + 0.4));
        c.closePath();
        c.fillStyle = color || '#f5c842';
        c.fill();
    }

    function venn(x, y, r, label1, label2, colorA, colorB) {
        // Circle A
        c.globalAlpha = 0.3;
        c.fillStyle = colorA || '#e94560';
        c.beginPath(); c.arc(x - r * 0.4, y, r, 0, Math.PI * 2); c.fill();
        // Circle B
        c.fillStyle = colorB || '#4ecca3';
        c.beginPath(); c.arc(x + r * 0.4, y, r, 0, Math.PI * 2); c.fill();
        c.globalAlpha = 1;
        // Outlines
        c.strokeStyle = '#888';
        c.lineWidth = 2;
        c.beginPath(); c.arc(x - r * 0.4, y, r, 0, Math.PI * 2); c.stroke();
        c.beginPath(); c.arc(x + r * 0.4, y, r, 0, Math.PI * 2); c.stroke();
        // Labels
        text(label1, x - r * 0.9, y - r - 10, colorA || '#e94560', 9);
        text(label2, x + r * 0.9, y - r - 10, colorB || '#4ecca3', 9);
    }

    function gate(x, y, type, inputA, inputB, output) {
        // Gate box
        box(x, y, 60, 40, '#1a2a4e');
        text(type, x + 30, y + 20, '#f5c842', 10);
        // Inputs
        c.strokeStyle = '#888'; c.lineWidth = 2;
        c.beginPath(); c.moveTo(x - 30, y + 12); c.lineTo(x, y + 12); c.stroke();
        c.beginPath(); c.moveTo(x - 30, y + 28); c.lineTo(x, y + 28); c.stroke();
        // Output
        c.beginPath(); c.moveTo(x + 60, y + 20); c.lineTo(x + 90, y + 20); c.stroke();
        // Labels
        text(inputA, x - 40, y + 12, inputA === 'T' ? '#4ecca3' : '#e94560', 9);
        text(inputB, x - 40, y + 28, inputB === 'T' ? '#4ecca3' : '#e94560', 9);
        text(output, x + 100, y + 20, output === 'T' ? '#4ecca3' : '#e94560', 10);
    }

    switch (lessonId) {
        case 'propositional-basics': {
            text(td('Statements vs Non-Statements'), 260, 18, '#f5c842', 11);
            // Statements column
            box(20, 35, 220, 90, '#0a2a1a');
            text(td('STATEMENTS'), 130, 50, '#4ecca3', 10);
            text('"The sky is blue" = TRUE', 130, 72, '#e0e0e0', 8);
            text('"2+2=5" = FALSE', 130, 92, '#e0e0e0', 8);
            text('"Fish can fly" = FALSE', 130, 112, '#e0e0e0', 8);
            // Non-statements column
            box(280, 35, 220, 90, '#2a0a1a');
            text(td('NOT STATEMENTS'), 390, 50, '#e94560', 10);
            text('"How are you?" (question)', 390, 72, '#e0e0e0', 8);
            text('"Close the door!" (command)', 390, 92, '#e0e0e0', 8);
            text('"Wow!" (exclamation)', 390, 112, '#e0e0e0', 8);
            // AND / NOT diagram
            text(td('AND: Both must be true'), 140, 150, '#f5c842', 9);
            box(30, 165, 80, 30, '#0a2a1a'); text('TRUE', 70, 180, '#4ecca3', 9);
            text('AND', 140, 180, '#f5c842', 10);
            box(170, 165, 80, 30, '#0a2a1a'); text('TRUE', 210, 180, '#4ecca3', 9);
            text('=', 270, 180, '#888', 10);
            box(290, 165, 80, 30, '#0a2a1a'); text('TRUE', 330, 180, '#4ecca3', 10);

            text(td('NOT: Flips the value'), 140, 215, '#f5c842', 9);
            box(50, 230, 80, 25, '#0a2a1a'); text('TRUE', 90, 242, '#4ecca3', 9);
            arrow(140, 242, 180, 242, '#f5c842');
            text('NOT', 160, 232, '#f5c842', 8);
            box(190, 230, 80, 25, '#2a0a1a'); text('FALSE', 230, 242, '#e94560', 9);
            break;
        }
        case 'truth-tables': {
            text(td('AND vs OR Truth Tables'), 260, 18, '#f5c842', 11);
            // AND gate diagram
            gate(80, 40, 'AND', 'T', 'T', 'T');
            gate(80, 95, 'AND', 'T', 'F', 'F');
            // OR gate diagram
            gate(310, 40, 'OR', 'T', 'F', 'T');
            gate(310, 95, 'OR', 'F', 'F', 'F');
            // Visual comparison
            text(td('AND = ALL must be true'), 150, 160, '#4ecca3', 9);
            text(td('OR = At least ONE true'), 380, 160, '#4ecca3', 9);
            // Checklist metaphor
            box(30, 180, 200, 70, '#0a1a2a');
            text(td('AND Checklist:'), 130, 195, '#f5c842', 8);
            text('[x] Sunny  [x] Warm', 130, 215, '#4ecca3', 8);
            text('= TRUE (both checked!)', 130, 235, '#4ecca3', 8);
            box(280, 180, 210, 70, '#0a1a2a');
            text(td('OR Checklist:'), 385, 195, '#f5c842', 8);
            text('[x] Pizza  [ ] Pasta', 385, 215, '#4ecca3', 8);
            text('= TRUE (one is enough!)', 385, 235, '#4ecca3', 8);
            break;
        }
        case 'implication': {
            text(td('IF-THEN (Implication)'), 260, 18, '#f5c842', 11);
            text('Promise: "If you clean, you get ice cream"', 260, 42, '#e0e0e0', 8);
            // Four scenarios as flow boxes
            const scenarios = [
                { ifV: 'Clean: YES', thenV: 'Ice cream: YES', result: 'TRUE', ok: true, why: 'Promise kept!' },
                { ifV: 'Clean: YES', thenV: 'Ice cream: NO',  result: 'FALSE', ok: false, why: 'Promise BROKEN!' },
                { ifV: 'Clean: NO',  thenV: 'Ice cream: YES', result: 'TRUE', ok: true, why: 'Not broken!' },
                { ifV: 'Clean: NO',  thenV: 'Ice cream: NO',  result: 'TRUE', ok: true, why: 'Not broken!' }
            ];
            scenarios.forEach((s, i) => {
                const y = 62 + i * 46;
                box(20, y, 130, 36, '#0a1a2a');
                text(s.ifV, 85, y + 18, '#e0e0e0', 8);
                arrow(155, y + 18, 185, y + 18, '#f5c842');
                box(190, y, 130, 36, '#0a1a2a');
                text(s.thenV, 255, y + 18, '#e0e0e0', 8);
                text('=', 340, y + 18, '#888', 10);
                box(360, y, 60, 36, s.ok ? '#0a2a1a' : '#2a0a1a');
                text(s.result, 390, y + 18, s.ok ? '#4ecca3' : '#e94560', 10);
                text(s.why, 470, y + 18, '#8888aa', 7);
            });
            break;
        }
        case 'equivalence': {
            text(td("De Morgan's Rules"), 260, 18, '#f5c842', 11);
            // Rule 1: NOT(A AND B) = NOT A OR NOT B
            text(td('Rule 1:'), 50, 50, '#f5c842', 9);
            box(90, 38, 180, 26, '#1a1a3e');
            text('NOT (A AND B)', 180, 50, '#e0e0e0', 9);
            text('=', 290, 50, '#888', 12);
            box(310, 38, 190, 26, '#1a1a3e');
            text('NOT A  OR  NOT B', 405, 50, '#e0e0e0', 9);
            // Venn diagram for Rule 1
            venn(150, 120, 45, 'A', 'B', '#e94560', '#4ecca3');
            text('Shaded = NOT(A AND B)', 150, 180, '#8888aa', 7);
            // Rule 2: NOT(A OR B) = NOT A AND NOT B
            text(td('Rule 2:'), 50, 210, '#f5c842', 9);
            box(90, 198, 180, 26, '#1a1a3e');
            text('NOT (A OR B)', 180, 210, '#e0e0e0', 9);
            text('=', 290, 210, '#888', 12);
            box(310, 198, 200, 26, '#1a1a3e');
            text('NOT A  AND  NOT B', 410, 210, '#e0e0e0', 9);
            // Second Venn
            venn(420, 120, 40, 'A', 'B', '#e94560', '#4ecca3');
            text('Outside = NOT(A OR B)', 420, 175, '#8888aa', 7);
            break;
        }
        case 'valid-reasoning': {
            text(td('Valid Reasoning Patterns'), 260, 18, '#f5c842', 11);
            // Modus Ponens
            text(td('Modus Ponens (Forward)'), 130, 45, '#4ecca3', 9);
            box(20, 58, 220, 24, '#0a1a2a'); text('If dog -> animal', 130, 70, '#e0e0e0', 8);
            box(20, 86, 220, 24, '#0a1a2a'); text('Buddy IS a dog', 130, 98, '#e0e0e0', 8);
            arrow(130, 114, 130, 128, '#4ecca3');
            box(20, 130, 220, 24, '#0a2a1a'); text('Buddy IS an animal', 130, 142, '#4ecca3', 8);
            // Modus Tollens
            text(td('Modus Tollens (Backward)'), 390, 45, '#e94560', 9);
            box(280, 58, 220, 24, '#0a1a2a'); text('If dog -> animal', 390, 70, '#e0e0e0', 8);
            box(280, 86, 220, 24, '#0a1a2a'); text('Zorp is NOT animal', 390, 98, '#e0e0e0', 8);
            arrow(390, 114, 390, 128, '#e94560');
            box(280, 130, 220, 24, '#2a0a1a'); text('Zorp is NOT a dog', 390, 142, '#e94560', 8);
            // Invalid pattern
            text(td('INVALID (The Trick!)'), 260, 180, '#e94560', 10);
            box(100, 194, 320, 24, '#2a0a1a'); text('If dog -> animal.  Mittens IS animal.', 260, 206, '#e0e0e0', 8);
            box(140, 225, 240, 24, '#2a0a0a'); text('Mittens is a dog?? WRONG!', 260, 237, '#e94560', 8);
            text('(Mittens could be a cat!)', 260, 255, '#8888aa', 7);
            break;
        }
        case 'predicate-logic': {
            text(td('Predicates & Quantifiers'), 260, 18, '#f5c842', 11);
            // Predicate example
            text('Predicate: "is tall"', 130, 45, '#4ecca3', 9);
            box(30, 58, 90, 30, '#0a2a1a'); text('Tree', 75, 73, '#e0e0e0', 9);
            arrow(125, 73, 160, 73, '#4ecca3');
            text('TRUE', 185, 73, '#4ecca3', 10);
            box(220, 58, 90, 30, '#2a0a1a'); text('Kitten', 265, 73, '#e0e0e0', 9);
            arrow(315, 73, 350, 73, '#e94560');
            text('FALSE', 380, 73, '#e94560', 10);
            // FOR ALL
            text('FOR ALL (every single one)', 140, 115, '#f5c842', 9);
            for (let i = 0; i < 5; i++) {
                const bx = 30 + i * 50;
                box(bx, 130, 40, 25, '#0a2a1a');
                text('T', bx + 20, 142, '#4ecca3', 9);
            }
            text('= TRUE', 300, 142, '#4ecca3', 10);
            // THERE EXISTS
            text('THERE EXISTS (at least one)', 400, 115, '#f5c842', 9);
            const vals = ['F', 'F', 'T', 'F', 'F'];
            for (let i = 0; i < 5; i++) {
                const bx = 310 + i * 40;
                box(bx, 130, 32, 25, vals[i] === 'T' ? '#0a2a1a' : '#1a1a2a');
                text(vals[i], bx + 16, 142, vals[i] === 'T' ? '#4ecca3' : '#e94560', 9);
            }
            text('= TRUE', 510, 142, '#4ecca3', 10);
            // Negation
            text('NOT "for all" = "there exists NOT"', 260, 185, '#8888aa', 8);
            text('NOT "there exists" = "for all NOT"', 260, 205, '#8888aa', 8);
            break;
        }
        case 'logical-proofs': {
            text(td('Proof Chains (Dominoes!)'), 260, 18, '#f5c842', 11);
            // Chain: A -> B -> C -> D
            const labels = ['A', 'B', 'C', 'D'];
            for (let i = 0; i < 4; i++) {
                const bx = 60 + i * 110;
                box(bx, 50, 60, 40, '#0a1a2a');
                text(labels[i], bx + 30, 70, '#f5c842', 14);
                if (i < 3) arrow(bx + 65, 70, bx + 105, 70, '#4ecca3');
            }
            text('If A is TRUE, then D MUST be TRUE!', 260, 115, '#4ecca3', 9);
            // Modus Ponens mini
            box(30, 140, 200, 50, '#0a1a2a');
            text('Modus Ponens:', 130, 152, '#f5c842', 8);
            text('P -> Q,  P  =>  Q', 130, 172, '#4ecca3', 9);
            // Modus Tollens mini
            box(280, 140, 210, 50, '#0a1a2a');
            text('Modus Tollens:', 385, 152, '#f5c842', 8);
            text('P -> Q, !Q  =>  !P', 385, 172, '#e94560', 9);
            // Example
            text('Example: Rain -> Wet -> Puddles', 260, 215, '#e0e0e0', 8);
            text('It rained => There MUST be puddles!', 260, 240, '#4ecca3', 8);
            break;
        }
        case 'set-theory': {
            text(td('Set Theory: Collections'), 260, 18, '#f5c842', 11);
            // Venn diagram
            venn(170, 110, 60, 'Fruits', 'Red Things', '#e94560', '#4ecca3');
            text('Apple', 170, 110, '#f5c842', 8);
            text('Banana', 100, 110, '#e0e0e0', 7);
            text('Firetruck', 240, 110, '#e0e0e0', 7);
            // Labels
            text('UNION = everything', 170, 190, '#8888aa', 8);
            text('INTERSECTION = overlap', 170, 208, '#8888aa', 8);
            // Operations
            box(340, 45, 160, 30, '#0a1a2a');
            text('UNION (OR)', 420, 60, '#4ecca3', 9);
            box(340, 85, 160, 30, '#0a1a2a');
            text('INTERSECT (AND)', 420, 100, '#e94560', 9);
            box(340, 125, 160, 30, '#0a1a2a');
            text('SUBSET (inside)', 420, 140, '#f5c842', 9);
            // Subset example
            text('{1,2} is inside {1,2,3}', 420, 175, '#8888aa', 7);
            break;
        }
        case 'boolean-algebra': {
            text(td('Boolean Algebra Shortcuts'), 260, 18, '#f5c842', 11);
            const rules = [
                ['A AND TRUE = A', '#4ecca3'],
                ['A OR FALSE = A', '#4ecca3'],
                ['A AND FALSE = FALSE', '#e94560'],
                ['A OR TRUE = TRUE', '#f5c842'],
                ['NOT NOT A = A', '#4ecca3'],
                ['A AND NOT A = FALSE', '#e94560'],
                ['A OR NOT A = TRUE', '#f5c842']
            ];
            rules.forEach((r, i) => {
                const col = i < 4 ? 0 : 1;
                const row = i < 4 ? i : i - 4;
                const bx = 20 + col * 260;
                const by = 40 + row * 52;
                box(bx, by, 240, 40, '#0a1a2a');
                text(r[0], bx + 120, by + 20, r[1], 9);
            });
            break;
        }
        case 'modal-logic': {
            text(td('Possibility & Necessity'), 260, 18, '#f5c842', 11);
            // Three columns
            box(20, 40, 150, 130, '#0a2a1a');
            text(td('NECESSARY'), 95, 55, '#4ecca3', 9);
            text('Must be true', 95, 75, '#8888aa', 7);
            text('2 + 2 = 4', 95, 100, '#e0e0e0', 8);
            text('Triangles', 95, 118, '#e0e0e0', 8);
            text('have 3 sides', 95, 134, '#e0e0e0', 8);
            text('ALWAYS', 95, 158, '#4ecca3', 8);

            box(185, 40, 150, 130, '#1a1a2a');
            text(td('POSSIBLE'), 260, 55, '#f5c842', 9);
            text('Could be true', 260, 75, '#8888aa', 7);
            text('Rain tomorrow', 260, 100, '#e0e0e0', 8);
            text('Life on Mars', 260, 120, '#e0e0e0', 8);
            text('MAYBE', 260, 158, '#f5c842', 8);

            box(350, 40, 150, 130, '#2a0a1a');
            text(td('IMPOSSIBLE'), 425, 55, '#e94560', 9);
            text('Cannot be true', 425, 75, '#8888aa', 7);
            text('Square circle', 425, 100, '#e0e0e0', 8);
            text('2 + 2 = 7', 425, 120, '#e0e0e0', 8);
            text('NEVER', 425, 158, '#e94560', 8);

            // Contingent
            box(120, 190, 280, 55, '#1a1a2a');
            text('CONTINGENT = sometimes true, sometimes not', 260, 210, '#8888aa', 8);
            text('"I am wearing a hat" (depends on the day!)', 260, 232, '#e0e0e0', 7);
            break;
        }
        case 'paradoxes': {
            text(td('Paradoxes: Self-Reference'), 260, 18, '#f5c842', 11);
            // Liar's paradox loop
            box(130, 40, 260, 35, '#2a0a1a');
            text('"This statement is FALSE"', 260, 57, '#e0e0e0', 9);
            // Circular arrows
            arrow(260, 80, 180, 110, '#e94560');
            text('If TRUE...', 155, 100, '#e94560', 7);
            box(100, 115, 120, 28, '#2a0a1a');
            text('then it IS false', 160, 129, '#e94560', 7);
            arrow(165, 148, 260, 170, '#4ecca3');
            text('If FALSE...', 240, 155, '#4ecca3', 7);
            box(260, 165, 140, 28, '#0a2a1a');
            text('then it IS true!', 330, 179, '#4ecca3', 7);
            arrow(330, 198, 260, 78, '#f5c842');
            text('LOOP!', 350, 135, '#f5c842', 12);
            // Barber paradox
            box(30, 210, 460, 40, '#1a1a2a');
            text('Barber shaves all who dont shave themselves.', 260, 223, '#e0e0e0', 7);
            text('Who shaves the barber?? (Neither works!)', 260, 240, '#e94560', 7);
            break;
        }
        case 'analyzing-arguments': {
            text(td('Anatomy of an Argument'), 260, 18, '#f5c842', 11);
            // Premise blocks stacking up to conclusion
            box(120, 180, 280, 40, '#0a2a1a');
            text('PREMISE: All dogs are animals', 260, 200, '#4ecca3', 9);
            box(140, 135, 240, 40, '#0a2a1a');
            text('PREMISE: Rex is a dog', 260, 155, '#4ecca3', 9);
            // Arrow up
            arrow(260, 130, 260, 100, '#f5c842');
            box(160, 60, 200, 35, '#1a1a3e');
            text('CONCLUSION: Rex is an animal', 260, 78, '#f5c842', 9);
            // Signal words
            text('Signal Words:', 80, 240, '#8888aa', 8);
            text('therefore, so, hence', 80, 255, '#f5c842', 7);
            text('because, since, given', 350, 240, '#4ecca3', 7);
            text('= conclusion', 180, 255, '#f5c842', 7);
            text('= premise', 440, 240, '#4ecca3', 7);
            break;
        }
        case 'language-ambiguity': {
            text(td('Ambiguity & Vagueness'), 260, 18, '#f5c842', 11);
            // Ambiguous sentence splitting into two meanings
            box(100, 40, 320, 30, '#1a1a3e');
            text('"I saw the man with the telescope"', 260, 55, '#e0e0e0', 8);
            arrow(200, 75, 130, 100, '#e94560');
            arrow(320, 75, 390, 100, '#4ecca3');
            box(40, 105, 180, 30, '#2a0a1a');
            text('I used a telescope', 130, 120, '#e94560', 8);
            box(300, 105, 180, 30, '#0a2a1a');
            text('The man had one', 390, 120, '#4ecca3', 8);
            // Vagueness
            text('Vagueness:', 100, 165, '#f5c842', 9);
            box(40, 180, 120, 25, '#1a1a2a'); text('"tall"', 100, 192, '#e0e0e0', 9);
            text('How tall?', 200, 192, '#8888aa', 8);
            // Equivocation
            text('Equivocation:', 360, 165, '#e94560', 9);
            box(280, 180, 200, 50, '#2a0a1a');
            text('Same word,', 380, 195, '#e0e0e0', 8);
            text('different meanings!', 380, 215, '#e94560', 8);
            break;
        }
        case 'categorical-syllogisms': {
            text(td('Categorical Syllogisms'), 260, 18, '#f5c842', 11);
            // Four types
            const types = [
                ['ALL S are P', '#4ecca3'], ['NO S are P', '#e94560'],
                ['SOME S are P', '#f5c842'], ['SOME S not P', '#8888aa']
            ];
            types.forEach((t, i) => {
                const bx = 20 + (i % 2) * 260;
                const by = 40 + Math.floor(i / 2) * 40;
                box(bx, by, 240, 30, '#0a1a2a');
                text(t[0], bx + 120, by + 15, t[1], 9);
            });
            // Valid syllogism example
            text('Valid Syllogism:', 260, 140, '#f5c842', 9);
            box(80, 155, 360, 24, '#0a2a1a'); text('All humans are mortal', 260, 167, '#4ecca3', 8);
            box(80, 183, 360, 24, '#0a2a1a'); text('All Greeks are humans', 260, 195, '#4ecca3', 8);
            arrow(260, 210, 260, 220, '#f5c842');
            box(80, 222, 360, 24, '#1a1a3e'); text('All Greeks are mortal', 260, 234, '#f5c842', 9);
            break;
        }
        case 'causal-reasoning': {
            text(td('Correlation vs Causation'), 260, 18, '#f5c842', 11);
            // Two paths
            box(30, 45, 220, 80, '#2a0a1a');
            text(td('CORRELATION'), 140, 60, '#e94560', 10);
            text('Things happen together', 140, 80, '#e0e0e0', 8);
            text('(but one may NOT cause', 140, 96, '#8888aa', 7);
            text('the other)', 140, 112, '#8888aa', 7);
            box(270, 45, 220, 80, '#0a2a1a');
            text(td('CAUSATION'), 380, 60, '#4ecca3', 10);
            text('One thing MAKES', 380, 80, '#e0e0e0', 8);
            text('another happen', 380, 96, '#e0e0e0', 8);
            text('(proven by experiment)', 380, 112, '#8888aa', 7);
            // Ice cream example
            text('Ice cream sales UP + Drowning UP', 260, 155, '#e0e0e0', 8);
            text('= Hot weather causes BOTH!', 260, 175, '#f5c842', 8);
            // Hidden variable diagram
            box(200, 195, 120, 30, '#1a1a3e');
            text('HOT WEATHER', 260, 210, '#f5c842', 8);
            arrow(220, 228, 120, 245, '#f5c842');
            arrow(300, 228, 400, 245, '#f5c842');
            text('Ice Cream', 100, 252, '#4ecca3', 8);
            text('Drowning', 410, 252, '#e94560', 8);
            break;
        }
        default:
            // No diagram for this lesson
            canvas.remove();
            return;
    }
}

// ============================================================
// QUIZ SYSTEM
// ============================================================
function updateQuizScrollArrow() {
    const el = document.getElementById('quiz-lesson');
    const arrow = document.getElementById('quiz-scroll-arrow');
    if (!el || !arrow) return;
    const canScroll = el.scrollHeight > el.clientHeight;
    const atBottom = el.scrollTop + el.clientHeight >= el.scrollHeight - 10;
    arrow.classList.toggle('hidden', !canScroll || atBottom);
}

function showLessonSlideshow(lesson, onComplete) {
    // Split content into slides by double newline
    const paragraphs = lesson.content.split(/\n\n+/).filter(p => p.trim());
    let slideIdx = 0;

    const lessonEl = document.getElementById('quiz-lesson');
    const questionEl = document.getElementById('quiz-question');
    const choicesEl = document.getElementById('quiz-choices');
    const feedbackEl = document.getElementById('quiz-feedback');
    const progressEl = document.getElementById('quiz-progress');

    // Hide question area during slideshow
    questionEl.style.display = 'none';
    choicesEl.style.display = 'none';
    feedbackEl.style.display = 'none';
    resetInteractiveDisplay();

    function showSlide() {
        const isLast = slideIdx >= paragraphs.length - 1;
        const hasDiagram = slideIdx === paragraphs.length; // diagram is the final "slide"

        if (hasDiagram) {
            // Show diagram slide, then done
            lessonEl.innerHTML = `<h3>${escapeHtml(lesson.title)}</h3>`;
            drawLessonDiagram(lesson.id, lessonEl);
            // Check if diagram was actually drawn (some lessons don't have one)
            if (lessonEl.querySelectorAll('canvas').length === 0) {
                // No diagram — go straight to questions
                onComplete();
                return;
            }
            progressEl.innerHTML = '';
            choicesEl.innerHTML = '';
            const doneBtn = document.createElement('button');
            doneBtn.className = 'btn btn-primary';
            doneBtn.style.cssText = 'font-size:11px;padding:10px 24px;margin-top:12px;';
            doneBtn.textContent = t('startQuiz');
            doneBtn.addEventListener('click', () => {
                // Show full lesson content for reference during questions
                lessonEl.innerHTML = `<h3>${escapeHtml(lesson.title)}</h3><p>${lesson.content.replace(/\n/g, '<br>')}</p>`;
                drawLessonDiagram(lesson.id, lessonEl);
                lessonEl.scrollTop = 0;
                onComplete();
            });
            lessonEl.appendChild(doneBtn);
            return;
        }

        // Show current slide
        lessonEl.innerHTML = `<h3>${escapeHtml(lesson.title)}</h3><p>${paragraphs[slideIdx].replace(/\n/g, '<br>')}</p>`;
        lessonEl.scrollTop = 0;
        progressEl.textContent = `${t('slide')} ${slideIdx + 1} ${t('of')} ${paragraphs.length + 1}`;

        choicesEl.innerHTML = '';

        // Button container appended inside the lesson area (below slide text)
        const btnRow = document.createElement('div');
        btnRow.style.cssText = 'margin-top:16px;display:flex;gap:8px;';

        const nextBtn = document.createElement('button');
        nextBtn.className = 'btn btn-primary';
        nextBtn.style.cssText = 'font-size:11px;padding:10px 24px;';

        // Hide button until timer expires (1 second per line)
        const lineCount = paragraphs[slideIdx].split('\n').length;
        nextBtn.style.display = 'none';

        let remaining = lineCount;
        const countdown = setInterval(() => {
            remaining--;
            if (remaining <= 0) {
                clearInterval(countdown);
                nextBtn.textContent = isLast ? 'View Diagram' : 'Next';
                nextBtn.style.display = '';
            }
        }, 1000);

        nextBtn.addEventListener('click', () => {
            clearInterval(countdown);
            slideIdx++;
            showSlide();
        });
        btnRow.appendChild(nextBtn);

        // Add back button if not first slide
        if (slideIdx > 0) {
            const backBtn = document.createElement('button');
            backBtn.className = 'btn btn-secondary';
            backBtn.style.cssText = 'font-size:9px;padding:8px 16px;';
            backBtn.textContent = t('back');
            backBtn.addEventListener('click', () => {
                clearInterval(countdown);
                slideIdx--;
                showSlide();
            });
            btnRow.appendChild(backBtn);
        }

        lessonEl.appendChild(btnRow);
    }

    showSlide();
}

function renderQuiz() {
    const lesson = state.currentLesson;
    const qi = state.quizIndex;
    const questionSet = lesson.questionSet || lesson.questions.map(q => ({ type: 'mc', data: q }));

    if (qi >= questionSet.length) {
        resetInteractiveDisplay();
        // Check if this was an arena pre-battle quiz
        if (state._arenaPostQuiz) {
            continueArenaAfterQuiz();
            return;
        }
        // Check if this was spa training
        if (state._spaTraining) {
            state._spaTraining = false;
            const xpGain = 5 + state.quizCorrect * 5;
            grantBenchXp(xpGain);
            autoSave();
            showScreen('zordarena');
            document.getElementById('zordarena-title').textContent = t('spaComplete');
            const content = document.getElementById('zordarena-content');
            content.innerHTML = `<div class="spa-quiz-prompt">
                <span style="color:var(--gold)">Training Complete!</span><br><br>
                Score: ${state.quizCorrect}/${state.quizTotal} correct<br>
                Bench Zords earned <span style="color:var(--success)">+${xpGain} XP</span>!
            </div>`;
            const btn = document.createElement('button');
            btn.className = 'btn btn-primary';
            btn.textContent = t('backToSpa');
            btn.style.marginTop = '10px';
            btn.addEventListener('click', () => openZordSpa());
            content.appendChild(btn);
            playSound('victory');
            return;
        }
        startBattle();
        return;
    }

    const entry = questionSet[qi];

    if (qi === 0 && !state._lessonSlidesShown) {
        // Skip slideshow if user has already answered questions for this lesson
        const mastery = state.quizMastery[lesson.id];
        if (mastery && mastery.answered > 0) {
            state._lessonSlidesShown = true;
            // Show full lesson content for reference
            const lessonEl = document.getElementById('quiz-lesson');
            lessonEl.innerHTML = `<h3>${escapeHtml(lesson.title)}</h3><p>${lesson.content.replace(/\n/g, '<br>')}</p>`;
            drawLessonDiagram(lesson.id, lessonEl);
            lessonEl.scrollTop = 0;
        } else {
            showLessonSlideshow(lesson, () => {
                state._lessonSlidesShown = true;
                renderQuiz();
            });
            return;
        }
    }

    // Restore question elements after slideshow
    document.getElementById('quiz-question').style.display = 'block';
    document.getElementById('quiz-choices').style.display = 'flex';
    document.getElementById('quiz-feedback').style.display = 'block';
    // Scroll to top of quiz container
    document.querySelector('.quiz-container').scrollTop = 0;
    document.getElementById('quiz-feedback').textContent = '';
    document.getElementById('quiz-feedback').className = 'quiz-feedback';
    document.getElementById('quiz-progress').textContent = `${t('question')} ${qi + 1} ${t('of')} ${questionSet.length} | ${t('correct')} ${state.quizCorrect}`;

    // Reset interactive display
    resetInteractiveDisplay();

    if (entry.type === 'interactive') {
        // Render interactive question
        document.getElementById('quiz-question').textContent = `Q${qi + 1}: Interactive Challenge`;
        const rendered = renderInteractiveQuestion(entry.lessonId, entry.level, (correct) => {
            if (correct) {
                state.quizCorrect++;
                document.getElementById('quiz-feedback').textContent = t('correct');
                document.getElementById('quiz-feedback').className = 'quiz-feedback correct';
            } else {
                document.getElementById('quiz-feedback').textContent = t('notQuiteRight');
                document.getElementById('quiz-feedback').className = 'quiz-feedback incorrect';
            }
            document.getElementById('quiz-progress').textContent = `${t('question')} ${qi + 1} ${t('of')} ${questionSet.length} | ${t('correct')} ${state.quizCorrect}`;
            tryRespawnGems();
            setTimeout(() => { state.quizIndex++; renderQuiz(); }, 1500);
        });
        if (!rendered) {
            // Fallback to MC if no interactive questions available
            entry.type = 'mc';
            entry.data = lesson.questions[Math.floor(Math.random() * lesson.questions.length)];
            renderQuiz(); // re-render as MC
            return;
        }
    } else {
        // Standard MC question
        const question = entry.data;
        document.getElementById('quiz-question').textContent = `Q${qi + 1}: ${question.q}`;

        const choicesEl = document.getElementById('quiz-choices');
        choicesEl.innerHTML = '';

        // Shuffle choices while tracking the correct answer
        const indexed = question.choices.map((text, i) => ({ text, isCorrect: i === question.answer }));
        for (let i = indexed.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
        }
        const correctShuffled = indexed.findIndex(c => c.isCorrect);

        indexed.forEach((choice, i) => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-choice';
            btn.textContent = choice.text;
            btn.addEventListener('click', () => answerQuiz(i, correctShuffled, btn));
            choicesEl.appendChild(btn);
        });
    }
}

function answerQuiz(selected, correct, btnEl) {
    const buttons = document.querySelectorAll('#quiz-choices .btn-choice');
    buttons.forEach(b => b.style.pointerEvents = 'none');
    buttons[correct].classList.add('correct');

    const isCorrect = selected === correct;
    trackQuizAnswer(isCorrect);
    // Update mastery tracking for this lesson
    if (state.currentLesson && state.currentLesson.id) {
        updateMasteryAfterAnswer(state.currentLesson.id, isCorrect);
        // Track per-question stats
        const qSet = state.currentLesson.questionSet || state.currentLesson.questions.map(q2 => ({ type: 'mc', data: q2 }));
        const entry = qSet[state.quizIndex];
        if (entry && entry.data) trackQuestionResult(state.currentLesson.id, entry.data.q, isCorrect);
    }
    if (isCorrect) {
        state.quizCorrect++;
        document.getElementById('quiz-feedback').textContent = t('correct');
        document.getElementById('quiz-feedback').className = 'quiz-feedback correct';
        document.getElementById('quiz-progress').textContent = `${t('question')} ${state.quizIndex + 1} ${t('of')} ${state.quizTotal} | ${t('correct')} ${state.quizCorrect}`;
        tryRespawnGems();
        setTimeout(() => { state.quizIndex++; renderQuiz(); }, 1500);
    } else {
        btnEl.classList.add('incorrect');
        // Show walkthrough with explanation and retry
        showQuizWalkthrough(selected, correct, buttons);
    }
}

function generateExplanation(question, selectedIdx, correctIdx, lessonId) {
    const selectedText = question.choices[selectedIdx] || 'your answer';
    const correctText = question.choices[correctIdx] || 'the correct answer';

    // Check if translated explanations exist
    const lang = LANGUAGES[currentLang];
    if (lang && lang.explanations && lang.explanations[lessonId]) {
        return lang.explanations[lessonId].replace('{correct}', escapeHtml(correctText)).replace('{selected}', escapeHtml(selectedText));
    }

    const explanations = {
        'propositional-basics': `In logic, a statement must be either TRUE or FALSE. "{correct}" is correct because it properly identifies whether something is a statement, and whether AND/NOT are applied correctly. "{selected}" is wrong because it misapplies these rules.`,
        'truth-tables': `Remember: AND means BOTH must be true (like a checklist). OR means at least ONE must be true. "{correct}" follows these rules correctly. "{selected}" confuses how AND and OR work.`,
        'implication': `An IF-THEN statement is only FALSE when the IF part is true but the THEN part is false (a broken promise). "{correct}" correctly applies this rule. "{selected}" misunderstands when a promise is broken.`,
        'equivalence': `De Morgan's Rules: NOT(A AND B) = NOT A OR NOT B, and NOT(A OR B) = NOT A AND NOT B. "{correct}" correctly applies these equivalences. "{selected}" confuses the transformation.`,
        'valid-reasoning': `Good reasoning means: if the clues are true, the conclusion MUST be true. Watch out for the trick of assuming the conclusion proves the clue! "{correct}" uses valid logic. "{selected}" falls for a common logical trap.`,
        'predicate-logic': `"For all" means EVERY single one must satisfy the condition (like AND for a group). "There exists" means at least ONE does (like OR). "{correct}" correctly applies quantifiers. "{selected}" confuses "all" with "some" or vice versa.`,
        'logical-proofs': `Modus Ponens: If P then Q, and P is true, then Q must be true. Modus Tollens: If P then Q, and Q is NOT true, then P is NOT true. "{correct}" correctly follows these proof patterns.`,
        'set-theory': `Union combines everything from both sets (OR). Intersection is only what appears in BOTH sets (AND). A subset means every element is contained in the larger set. "{correct}" correctly applies set operations.`,
        'boolean-algebra': `Key shortcuts: A AND TRUE = A, A OR FALSE = A, A AND FALSE = FALSE, A OR TRUE = TRUE, NOT NOT A = A. "{correct}" correctly simplifies the expression.`,
        'modal-logic': `Necessary = must ALWAYS be true. Possible = could be true. Impossible = can NEVER be true. Contingent = sometimes true, sometimes not. "{correct}" correctly classifies the statement.`,
        'paradoxes': `A paradox leads to a logical contradiction — it cannot be true AND cannot be false. Self-reference (a statement talking about itself) is often the cause. "{correct}" correctly identifies the paradoxical nature.`,
        'analyzing-arguments': `Every argument has premises (reasons) and a conclusion (what you're trying to prove). Look for signal words: "therefore/so" = conclusion, "because/since" = premise. "{correct}" correctly identifies the argument structure.`,
        'language-ambiguity': `Words can be tricky! Ambiguity = multiple meanings. Vagueness = not precise enough. Equivocation = same word, two meanings in one argument. "{correct}" correctly identifies the language issue.`,
        'categorical-syllogisms': `Categorical syllogisms use ALL, NO, and SOME with exactly 2 premises and 1 conclusion. The middle term connects premises but doesn't appear in the conclusion. "{correct}" correctly applies syllogism rules.`,
        'causal-reasoning': `Correlation (things happening together) does NOT mean causation (one causes the other). Watch for hidden confounding variables! "{correct}" correctly distinguishes cause from coincidence.`
    };

    const tmpl = explanations[lessonId] || `The correct answer is "{correct}" because it correctly applies the logical rules. "{selected}" does not follow these rules correctly.`;
    return tmpl.replace('{correct}', escapeHtml(correctText)).replace('{selected}', escapeHtml(selectedText));
}

function showQuizWalkthrough(selectedIdx, correctIdx, buttons) {
    const lesson = state.currentLesson;
    const questionSet = lesson.questionSet || lesson.questions.map(q => ({ type: 'mc', data: q }));
    const entry = questionSet[state.quizIndex];
    const question = entry ? entry.data : lesson.questions[state.quizIndex];
    const correctAnswer = buttons[correctIdx].textContent;
    const selectedAnswer = buttons[selectedIdx].textContent;

    // Generate contextual explanation
    const explanation = generateExplanation(question, selectedIdx, correctIdx, lesson.id);

    const feedbackEl = document.getElementById('quiz-feedback');
    feedbackEl.className = 'quiz-feedback incorrect';
    feedbackEl.innerHTML =
        `<div style="margin-bottom:10px;font-size:11px;">${t('incorrect')}</div>` +
        `<div style="color:var(--accent);font-size:9px;line-height:2;margin-bottom:8px;padding:8px;background:rgba(233,69,96,0.1);border-left:3px solid var(--accent);">` +
        `<strong>${t('wrongAnswer')}</strong> "${escapeHtml(selectedAnswer)}" <span style="color:var(--accent);">&#x2718;</span></div>` +
        `<div style="color:var(--success);font-size:9px;line-height:2;margin-bottom:8px;padding:8px;background:rgba(78,204,163,0.1);border-left:3px solid var(--success);">` +
        `<strong>${t('correctAnswer')}</strong> "${escapeHtml(correctAnswer)}" <span style="color:var(--success);">&#x2714;</span></div>` +
        `<div style="color:var(--text);font-size:9px;line-height:2.2;margin-bottom:12px;padding:10px;background:var(--bg-dark);border:1px solid var(--border);">` +
        `<strong style="color:var(--gold);">Why?</strong> ${explanation}</div>`;

    // Scroll feedback into view
    feedbackEl.scrollIntoView({ behavior: 'smooth', block: 'center' });

    // Add retry button with 10 second delay
    const retryBtn = document.createElement('button');
    retryBtn.className = 'btn btn-primary';
    retryBtn.style.cssText = 'font-size:9px;padding:8px 16px;';
    retryBtn.disabled = true;
    retryBtn.style.opacity = '0.4';

    let remaining = 10;
    retryBtn.textContent = `Try Again (${remaining}s)`;
    const countdown = setInterval(() => {
        remaining--;
        if (remaining <= 0) {
            clearInterval(countdown);
            retryBtn.textContent = t('tryAgain');
            retryBtn.disabled = false;
            retryBtn.style.opacity = '1';
        } else {
            retryBtn.textContent = `Try Again (${remaining}s)`;
        }
    }, 1000);
    retryBtn.addEventListener('click', () => {
        // Re-render the same question with shuffled choices
        feedbackEl.textContent = '';
        feedbackEl.className = 'quiz-feedback';
        document.getElementById('quiz-progress').textContent = `${t('question')} ${state.quizIndex + 1} ${t('of')} ${state.quizTotal} | ${t('correct')} ${state.quizCorrect} (retry)`;

        const choicesEl = document.getElementById('quiz-choices');
        choicesEl.innerHTML = '';

        const indexed = question.choices.map((text, i) => ({ text, isCorrect: i === question.answer }));
        for (let i = indexed.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
        }
        const newCorrect = indexed.findIndex(c => c.isCorrect);

        indexed.forEach((choice, i) => {
            const btn = document.createElement('button');
            btn.className = 'btn btn-choice';
            btn.textContent = choice.text;
            btn.addEventListener('click', () => {
                choicesEl.querySelectorAll('.btn-choice').forEach(b => b.style.pointerEvents = 'none');
                choicesEl.children[newCorrect].classList.add('correct');
                if (i === newCorrect) {
                    feedbackEl.textContent = t('gotIt');
                    feedbackEl.className = 'quiz-feedback correct';
                    playSound('gem');
                } else {
                    btn.classList.add('incorrect');
                    feedbackEl.textContent = `The answer is: ${escapeHtml(indexed[newCorrect].text)}`;
                    feedbackEl.className = 'quiz-feedback incorrect';
                }
                tryRespawnGems();
                setTimeout(() => { state.quizIndex++; renderQuiz(); }, 1500);
            });
            choicesEl.appendChild(btn);
        });
    });
    feedbackEl.appendChild(retryBtn);
}

// ============================================================
// CATCH QUIZ (quiz question before Zord catch confirms)
// ============================================================
function showCatchQuiz(enemy, b) {
    // Pick a random question from the enemy's lesson
    const lesson = getLesson(enemy.lessonId);
    if (!lesson || !lesson.questions.length) {
        // No questions available — just catch directly
        completeCatch(enemy, b);
        return;
    }
    const question = lesson.questions[Math.floor(Math.random() * lesson.questions.length)];

    // Show quiz overlay using the existing quiz screen elements
    // But we need to overlay it on the battle — use a simple HTML overlay approach
    const overlay = document.createElement('div');
    overlay.id = 'catch-quiz-overlay';
    overlay.style.cssText = 'position:fixed;top:0;left:0;width:100%;height:100%;background:rgba(0,0,0,0.85);z-index:100;display:flex;align-items:center;justify-content:center;';

    const box = document.createElement('div');
    box.style.cssText = 'background:var(--panel-bg);border:3px solid var(--gold);padding:24px;max-width:550px;width:90%;font-family:"Press Start 2P",monospace;';

    const header = document.createElement('div');
    header.style.cssText = 'color:var(--gold);font-size:10px;margin-bottom:12px;text-align:center;';
    header.textContent = `Answer correctly to catch ${enemy.name}!`;
    box.appendChild(header);

    const qText = document.createElement('div');
    qText.style.cssText = 'font-size:10px;color:var(--text);line-height:2;margin-bottom:16px;';
    qText.textContent = question.q;
    box.appendChild(qText);

    // Shuffle choices
    const indexed = question.choices.map((text, i) => ({ text, isCorrect: i === question.answer }));
    for (let i = indexed.length - 1; i > 0; i--) {
        const j = Math.floor(Math.random() * (i + 1));
        [indexed[i], indexed[j]] = [indexed[j], indexed[i]];
    }
    const correctIdx = indexed.findIndex(c => c.isCorrect);

    const choicesDiv = document.createElement('div');
    choicesDiv.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

    indexed.forEach((choice, i) => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.textContent = choice.text;
        btn.addEventListener('click', () => {
            // Disable all buttons
            choicesDiv.querySelectorAll('.btn-choice').forEach(b2 => b2.style.pointerEvents = 'none');
            choicesDiv.children[correctIdx].classList.add('correct');

            if (i === correctIdx) {
                // Correct! Catch succeeds
                btn.classList.add('correct');
                trackQuizAnswer(true);
                if (enemy.lessonId) updateMasteryAfterAnswer(enemy.lessonId, true);
                const fb = document.createElement('div');
                fb.style.cssText = 'color:var(--success);font-size:10px;margin-top:12px;text-align:center;';
                fb.textContent = t('catchSuccessful');
                box.appendChild(fb);
                playSound('victory');
                setTimeout(() => {
                    overlay.remove();
                    completeCatch(enemy, b);
                }, 1200);
            } else {
                // Wrong — show walkthrough with second chance
                btn.classList.add('incorrect');
                trackQuizAnswer(false);
                if (enemy.lessonId) updateMasteryAfterAnswer(enemy.lessonId, false);
                playSound('hurt');

                // Remove old choices
                choicesDiv.innerHTML = '';

                const fb = document.createElement('div');
                fb.style.cssText = 'color:var(--accent);font-size:10px;margin-top:10px;text-align:center;line-height:2.2;';
                fb.innerHTML = `Wrong! The correct answer is:<br><span style="color:var(--success)">${escapeHtml(indexed[correctIdx].text)}</span>`;
                box.appendChild(fb);

                const hint = document.createElement('div');
                hint.style.cssText = 'color:var(--text-dim);font-size:9px;margin-top:8px;text-align:center;line-height:2;';
                hint.textContent = t('studyAnswer');
                box.appendChild(hint);

                const retryBtn = document.createElement('button');
                retryBtn.className = 'btn btn-primary';
                retryBtn.style.cssText = 'font-size:9px;margin-top:12px;display:block;margin-left:auto;margin-right:auto;';
                retryBtn.textContent = t('tryAgain');
                retryBtn.addEventListener('click', () => {
                    // Remove walkthrough elements
                    fb.remove(); hint.remove(); retryBtn.remove();

                    // Re-shuffle and show choices again
                    const indexed2 = question.choices.map((text2, i2) => ({ text: text2, isCorrect: i2 === question.answer }));
                    for (let k = indexed2.length - 1; k > 0; k--) {
                        const j2 = Math.floor(Math.random() * (k + 1));
                        [indexed2[k], indexed2[j2]] = [indexed2[j2], indexed2[k]];
                    }
                    const correctIdx2 = indexed2.findIndex(c2 => c2.isCorrect);

                    const choicesDiv2 = document.createElement('div');
                    choicesDiv2.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

                    indexed2.forEach((choice2, i2) => {
                        const btn2 = document.createElement('button');
                        btn2.className = 'btn btn-choice';
                        btn2.textContent = choice2.text;
                        btn2.addEventListener('click', () => {
                            choicesDiv2.querySelectorAll('.btn-choice').forEach(b3 => b3.style.pointerEvents = 'none');
                            choicesDiv2.children[correctIdx2].classList.add('correct');

                            if (i2 === correctIdx2) {
                                // Second chance success — catch!
                                const fb2 = document.createElement('div');
                                fb2.style.cssText = 'color:var(--success);font-size:10px;margin-top:10px;text-align:center;';
                                fb2.textContent = t('catchSuccessful');
                                box.appendChild(fb2);
                                playSound('victory');
                                setTimeout(() => { overlay.remove(); completeCatch(enemy, b); }, 1200);
                            } else {
                                // Failed twice — breaks free
                                btn2.classList.add('incorrect');
                                const fb2 = document.createElement('div');
                                fb2.style.cssText = 'color:var(--accent);font-size:10px;margin-top:10px;text-align:center;';
                                fb2.textContent = `${enemy.name} broke free!`;
                                box.appendChild(fb2);
                                playSound('hurt');
                                setTimeout(() => {
                                    overlay.remove();
                                    b.over = false;
                                    b.cageThrown = false;
                                    b.pendingCatch = null;
                                    b.damageNums.push({ x: b.ex, y: b.ey - 40, text: 'BROKE FREE!', color: '#e94560', life: 50 });
                                    if (battle && !battle.running) { battle.running = true; battleLoop(); }
                                }, 1500);
                            }
                        });
                        choicesDiv2.appendChild(btn2);
                    });
                    box.appendChild(choicesDiv2);
                });
                box.appendChild(retryBtn);
            }
        });
        choicesDiv.appendChild(btn);
    });

    box.appendChild(choicesDiv);
    overlay.appendChild(box);
    document.body.appendChild(overlay);
}

function completeCatch(enemy, b) {
    console.log('[CATCH] completeCatch called', { enemy: enemy.name, battleExists: !!battle, bOver: b.over, screen: state.screen });
    playSound('victory');

    // Show naming overlay — draw pixel sprite on canvas
    const spriteCanvas = document.getElementById('zordname-sprite');
    const spriteCtx = spriteCanvas.getContext('2d');
    spriteCtx.clearRect(0, 0, spriteCanvas.width, spriteCanvas.height);
    drawBattleEnemy(spriteCtx, 60, 65, { name: enemy.name, element: enemy.element }, 0);
    document.getElementById('zordname-species').textContent = enemy.name;
    const nameInput = document.getElementById('zordname-input');
    nameInput.value = enemy.name;
    document.getElementById('zordname-overlay').style.display = 'flex';
    console.log('[CATCH] Naming overlay shown');
    setTimeout(() => { nameInput.focus(); nameInput.select(); }, 100);

    // Remove any stale listeners before adding new ones
    const confirmBtn = document.getElementById('zordname-confirm');
    const newConfirmBtn = confirmBtn.cloneNode(true);
    confirmBtn.parentNode.replaceChild(newConfirmBtn, confirmBtn);

    const onConfirm = () => {
        console.log('[CATCH] Confirm clicked');
        newConfirmBtn.removeEventListener('click', onConfirm);
        nameInput.removeEventListener('keydown', onEnter);
        const nickname = (nameInput.value.trim() || enemy.name).slice(0, 16);
        document.getElementById('zordname-overlay').style.display = 'none';

        state.zordList.push({
            nickname,
            species: b.pendingCatch.species,
            sprite: b.pendingCatch.sprite,
            maxHp: b.pendingCatch.maxHp,
            currentHp: b.pendingCatch.maxHp,
            attack: b.pendingCatch.attack,
            element: b.pendingCatch.element,
            power: { ...b.pendingCatch.power },
            level: 1, xp: 0,
            catchLocation: state.location
        });
        // Join the team if there's room, so Deploy works right away
        if (state.zordBench.length < 3) state.zordBench.push(state.zordList.length - 1);
        trackZordCaught();
        if (battle) state.hp = battle.playerHp;
        state.rubies += b.pendingCatch.rubies;
        if (!state.defeatedEnemies.includes(enemy.name)) state.defeatedEnemies.push(enemy.name);
        markZoneDefeated(state._pendingZoneKey);
        state._pendingZoneKey = null;
        autoSave();
        console.log('[CATCH] Zord added, showing result. battle:', !!battle, 'screen:', state.screen);

        // Show result on battle screen
        showScreen('battle');
        const resultEl = document.getElementById('battle-result');
        const textEl = document.getElementById('battle-result-text');
        resultEl.style.display = 'flex';
        textEl.innerHTML = `${escapeHtml(b.pendingCatch.species)} caught!<br><br>Named: <span style="color:var(--gold)">${escapeHtml(nickname)}</span><br>+${b.pendingCatch.rubies} rubies`;
        document.getElementById('battle-result-btn').textContent = t('continue');
        document.getElementById('battle-result-btn').onclick = () => {
            console.log('[CATCH] Continue clicked, returning to game');
            resultEl.style.display = 'none';
            if (battle) { battle.running = false; battle = null; }
            updateHUD(); showScreen('game');
        };
    };
    const onEnter = (e) => { if (e.key === 'Enter') onConfirm(); };
    newConfirmBtn.addEventListener('click', onConfirm);
    nameInput.addEventListener('keydown', onEnter);
}

// ============================================================
// INTERACTIVE QUIZ TYPES (Level 1-3 unlocks)
// ============================================================

// Interactive question banks per lesson — keyed by lessonId, then by type
const INTERACTIVE_QUESTIONS = {};

// Type 1: Statement Classifier
function addClassifierQuestions(lessonId, questions) {
    if (!INTERACTIVE_QUESTIONS[lessonId]) INTERACTIVE_QUESTIONS[lessonId] = {};
    INTERACTIVE_QUESTIONS[lessonId].classifier = questions;
}

// Type 2: Spot the Fallacy
function addFallacyQuestions(lessonId, questions) {
    if (!INTERACTIVE_QUESTIONS[lessonId]) INTERACTIVE_QUESTIONS[lessonId] = {};
    INTERACTIVE_QUESTIONS[lessonId].fallacy = questions;
}

// Type 3: Truth Table Fill-in
function addTruthTableQuestions(lessonId, questions) {
    if (!INTERACTIVE_QUESTIONS[lessonId]) INTERACTIVE_QUESTIONS[lessonId] = {};
    INTERACTIVE_QUESTIONS[lessonId].truthTable = questions;
}

// Type 4: Pattern Matching
function addPatternQuestions(lessonId, questions) {
    if (!INTERACTIVE_QUESTIONS[lessonId]) INTERACTIVE_QUESTIONS[lessonId] = {};
    INTERACTIVE_QUESTIONS[lessonId].pattern = questions;
}

// Type 5: Logic Builder
function addBuilderQuestions(lessonId, questions) {
    if (!INTERACTIVE_QUESTIONS[lessonId]) INTERACTIVE_QUESTIONS[lessonId] = {};
    INTERACTIVE_QUESTIONS[lessonId].builder = questions;
}

// Type 6: Logic Circuit
function addCircuitQuestions(lessonId, questions) {
    if (!INTERACTIVE_QUESTIONS[lessonId]) INTERACTIVE_QUESTIONS[lessonId] = {};
    INTERACTIVE_QUESTIONS[lessonId].circuit = questions;
}

// --- CLASSIFIER QUESTIONS (Level 1) ---
addClassifierQuestions('propositional-basics', [
    { statement: '"The sky is blue."', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"What time is it?"', answer: 'Not a Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"It is raining OR it is not raining."', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"It is sunny AND it is not sunny."', answer: 'Contradiction', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"Please close the door."', answer: 'Not a Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"2 + 2 = 5"', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"Wow, that is amazing!"', answer: 'Not a Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"A cat is a cat."', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"This shape is a circle AND a square at the same time."', answer: 'Contradiction', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"Fish live in water."', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] }
]);

addClassifierQuestions('truth-tables', [
    { statement: '"TRUE AND TRUE"', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"A OR NOT A"', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"A AND NOT A"', answer: 'Contradiction', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"How does OR work?"', answer: 'Not a Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"TRUE OR FALSE"', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"FALSE AND FALSE"', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"(A OR B) OR NOT (A OR B)"', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"Please calculate A AND B."', answer: 'Not a Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] }
]);

addClassifierQuestions('implication', [
    { statement: '"If TRUE then FALSE"', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"If A then A"', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"If TRUE then FALSE AND if FALSE then TRUE"', answer: 'Contradiction', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"What does if-then mean?"', answer: 'Not a Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"If it rains, the ground gets wet."', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"If P then P, always."', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] }
]);

addClassifierQuestions('equivalence', [
    { statement: '"NOT NOT A is the same as A"', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"NOT (A AND B) equals NOT A AND NOT B"', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"A is equivalent to NOT A"', answer: 'Contradiction', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"Explain De Morgan\'s rules."', answer: 'Not a Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"NOT (A OR B) means NOT A AND NOT B"', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] }
]);

addClassifierQuestions('valid-reasoning', [
    { statement: '"If all dogs bark, and Rex is a dog, then Rex barks."', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"All X are Y AND X is Z, therefore Z is Y" - always valid?', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"If P then Q, and P, therefore Q."', answer: 'Tautology', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"Is this argument valid?"', answer: 'Not a Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] },
    { statement: '"All cats are dogs AND all dogs are cats."', answer: 'Proposition', choices: ['Proposition', 'Not a Proposition', 'Tautology', 'Contradiction'] }
]);

// --- FALLACY QUESTIONS (Level 1) ---
addFallacyQuestions('propositional-basics', [
    { argument: '"The sky looks blue to me, so it must be blue for everyone everywhere."', answer: 'Hasty Generalization', choices: ['Hasty Generalization', 'False Dilemma', 'Appeal to Authority', 'Circular Reasoning'] },
    { argument: '"You either love math or you hate it. There is no in between!"', answer: 'False Dilemma', choices: ['Hasty Generalization', 'False Dilemma', 'Ad Hominem', 'Circular Reasoning'] },
    { argument: '"Logic is true because logic proves it is true."', answer: 'Circular Reasoning', choices: ['Hasty Generalization', 'False Dilemma', 'Appeal to Authority', 'Circular Reasoning'] },
    { argument: '"My teacher said cats have 5 legs, so it must be true!"', answer: 'Appeal to Authority', choices: ['Hasty Generalization', 'False Dilemma', 'Appeal to Authority', 'Circular Reasoning'] },
    { argument: '"Your argument is wrong because you are only 10 years old."', answer: 'Ad Hominem', choices: ['Ad Hominem', 'False Dilemma', 'Appeal to Authority', 'Straw Man'] },
    { argument: '"I said we should eat less candy, and you say I want to ban ALL food!"', answer: 'Straw Man', choices: ['Ad Hominem', 'False Dilemma', 'Appeal to Authority', 'Straw Man'] },
    { argument: '"Everyone in my class likes pizza, so everyone in the world likes pizza."', answer: 'Hasty Generalization', choices: ['Hasty Generalization', 'Circular Reasoning', 'Straw Man', 'False Dilemma'] },
    { argument: '"This is right because it is correct, and it is correct because it is right."', answer: 'Circular Reasoning', choices: ['Appeal to Authority', 'Circular Reasoning', 'Ad Hominem', 'Straw Man'] }
]);

addFallacyQuestions('valid-reasoning', [
    { argument: '"All birds fly. Penguins are birds. Therefore penguins fly." The clue is wrong but the reasoning pattern is valid.', answer: 'False Premise', choices: ['False Premise', 'Circular Reasoning', 'Hasty Generalization', 'No Fallacy'] },
    { argument: '"It rained after I washed my car, so washing my car caused the rain."', answer: 'False Cause', choices: ['False Cause', 'Hasty Generalization', 'Ad Hominem', 'Straw Man'] },
    { argument: '"If you let kids have phones, next they will want to drive cars!"', answer: 'Slippery Slope', choices: ['Slippery Slope', 'False Dilemma', 'Circular Reasoning', 'False Cause'] },
    { argument: '"We have always done it this way, so it must be the right way."', answer: 'Appeal to Tradition', choices: ['Appeal to Tradition', 'Appeal to Authority', 'Circular Reasoning', 'Hasty Generalization'] },
    { argument: '"All cats are animals. Buddy is an animal. So Buddy is a cat."', answer: 'Affirming the Consequent', choices: ['Affirming the Consequent', 'Circular Reasoning', 'False Premise', 'No Fallacy'] },
    { argument: '"If A then B. A is true. Therefore B." This is actually...', answer: 'No Fallacy', choices: ['Circular Reasoning', 'No Fallacy', 'False Cause', 'Hasty Generalization'] },
    { argument: '"Millions of people believe it, so it must be true!"', answer: 'Appeal to Popularity', choices: ['Appeal to Popularity', 'Appeal to Authority', 'Hasty Generalization', 'False Cause'] },
    { argument: '"You cannot prove ghosts don\'t exist, so they must exist!"', answer: 'Appeal to Ignorance', choices: ['Appeal to Ignorance', 'Circular Reasoning', 'False Dilemma', 'Straw Man'] }
]);

addFallacyQuestions('implication', [
    { argument: '"If it rains, the ground is wet. The ground is wet, so it rained."', answer: 'Affirming the Consequent', choices: ['Affirming the Consequent', 'Denying the Antecedent', 'No Fallacy', 'False Cause'] },
    { argument: '"If you study, you pass. You did NOT study, so you did NOT pass."', answer: 'Denying the Antecedent', choices: ['Affirming the Consequent', 'Denying the Antecedent', 'No Fallacy', 'Circular Reasoning'] },
    { argument: '"If it is a dog, it is an animal. Buddy is NOT an animal, so Buddy is NOT a dog."', answer: 'No Fallacy', choices: ['Affirming the Consequent', 'Denying the Antecedent', 'No Fallacy', 'False Cause'] },
    { argument: '"If you eat candy you get cavities. You got cavities, so you ate candy."', answer: 'Affirming the Consequent', choices: ['Affirming the Consequent', 'Denying the Antecedent', 'No Fallacy', 'Straw Man'] },
    { argument: '"If it is Tuesday the store is closed. It is NOT Tuesday so the store is NOT closed."', answer: 'Denying the Antecedent', choices: ['Affirming the Consequent', 'Denying the Antecedent', 'No Fallacy', 'False Dilemma'] },
    { argument: '"If P then Q. P is true. Therefore Q."', answer: 'No Fallacy', choices: ['Affirming the Consequent', 'Denying the Antecedent', 'No Fallacy', 'Circular Reasoning'] }
]);

addFallacyQuestions('equivalence', [
    { argument: '"NOT (A AND B) means the same as NOT A AND NOT B."', answer: 'Incorrect Equivalence', choices: ['Incorrect Equivalence', 'No Error', 'Circular Reasoning', 'False Dilemma'] },
    { argument: '"NOT (A OR B) means NOT A AND NOT B."', answer: 'No Error', choices: ['Incorrect Equivalence', 'No Error', 'Circular Reasoning', 'Appeal to Authority'] },
    { argument: '"A implies B is the same as B implies A."', answer: 'Incorrect Equivalence', choices: ['Incorrect Equivalence', 'No Error', 'Circular Reasoning', 'False Cause'] },
    { argument: '"A implies B is the same as NOT B implies NOT A."', answer: 'No Error', choices: ['Incorrect Equivalence', 'No Error', 'False Dilemma', 'Straw Man'] },
    { argument: '"Since A OR B is true, both A AND B must be true."', answer: 'Incorrect Equivalence', choices: ['Incorrect Equivalence', 'No Error', 'Hasty Generalization', 'False Cause'] }
]);

// --- TRUTH TABLE QUESTIONS (Level 2) ---
// Each has: headers, rows (arrays), blanks (array of {row, col} positions), answers (parallel to blanks)
addTruthTableQuestions('propositional-basics', [
    {
        prompt: 'Fill in the AND truth table:',
        headers: ['A', 'B', 'A AND B'],
        rows: [['T','T','?'], ['T','F','?'], ['F','T','?'], ['F','F','?']],
        blanks: [{r:0,c:2},{r:1,c:2},{r:2,c:2},{r:3,c:2}],
        answers: ['T','F','F','F']
    },
    {
        prompt: 'Fill in the NOT column:',
        headers: ['A', 'NOT A'],
        rows: [['T','?'], ['F','?']],
        blanks: [{r:0,c:1},{r:1,c:1}],
        answers: ['F','T']
    },
    {
        prompt: 'Complete this AND table (some values given):',
        headers: ['P', 'Q', 'P AND Q'],
        rows: [['T','T','T'], ['T','F','?'], ['F','?','F'], ['?','F','F']],
        blanks: [{r:1,c:2},{r:2,c:1},{r:3,c:0}],
        answers: ['F','T','F']
    }
]);

addTruthTableQuestions('truth-tables', [
    {
        prompt: 'Fill in the OR truth table:',
        headers: ['A', 'B', 'A OR B'],
        rows: [['T','T','?'], ['T','F','?'], ['F','T','?'], ['F','F','?']],
        blanks: [{r:0,c:2},{r:1,c:2},{r:2,c:2},{r:3,c:2}],
        answers: ['T','T','T','F']
    },
    {
        prompt: 'Fill in the missing values:',
        headers: ['A', 'B', 'A AND B', 'A OR B'],
        rows: [['T','T','?','?'], ['T','F','?','?'], ['F','T','?','?'], ['F','F','?','?']],
        blanks: [{r:0,c:2},{r:0,c:3},{r:1,c:2},{r:1,c:3},{r:2,c:2},{r:2,c:3},{r:3,c:2},{r:3,c:3}],
        answers: ['T','T','F','T','F','T','F','F']
    },
    {
        prompt: 'Complete this mixed table:',
        headers: ['P', 'Q', 'P OR Q'],
        rows: [['T','T','T'], ['T','?','T'], ['?','T','T'], ['F','F','?']],
        blanks: [{r:1,c:1},{r:2,c:0},{r:3,c:2}],
        answers: ['F','F','F']
    }
]);

addTruthTableQuestions('implication', [
    {
        prompt: 'Fill in the IF-THEN (implies) truth table:',
        headers: ['P', 'Q', 'IF P THEN Q'],
        rows: [['T','T','?'], ['T','F','?'], ['F','T','?'], ['F','F','?']],
        blanks: [{r:0,c:2},{r:1,c:2},{r:2,c:2},{r:3,c:2}],
        answers: ['T','F','T','T']
    },
    {
        prompt: 'Complete the implication table:',
        headers: ['A', 'B', 'A -> B'],
        rows: [['T','T','T'], ['?','F','F'], ['F','?','T'], ['F','F','?']],
        blanks: [{r:1,c:0},{r:2,c:1},{r:3,c:2}],
        answers: ['T','T','T']
    }
]);

addTruthTableQuestions('equivalence', [
    {
        prompt: 'De Morgan: NOT(A AND B) = NOT A OR NOT B',
        headers: ['A', 'B', 'NOT(A AND B)', 'NOT A OR NOT B'],
        rows: [['T','T','?','?'], ['T','F','?','?'], ['F','T','?','?'], ['F','F','?','?']],
        blanks: [{r:0,c:2},{r:0,c:3},{r:1,c:2},{r:1,c:3},{r:2,c:2},{r:2,c:3},{r:3,c:2},{r:3,c:3}],
        answers: ['F','F','T','T','T','T','T','T']
    }
]);

addTruthTableQuestions('valid-reasoning', [
    {
        prompt: 'Modus Ponens: P, P->Q, therefore Q',
        headers: ['P', 'P->Q', 'Q'],
        rows: [['T','T','?'], ['T','F','?'], ['F','T','?'], ['F','T','?']],
        blanks: [{r:0,c:2},{r:1,c:2},{r:2,c:2},{r:3,c:2}],
        answers: ['T','F','T','T']
    }
]);

// --- PATTERN MATCHING QUESTIONS (Level 2) ---
// Each has: pairs [{left, right}] where left matches right
addPatternQuestions('propositional-basics', [
    { prompt: 'Match each statement with its truth value:', pairs: [
        { left: '"2 + 2 = 4"', right: 'TRUE' },
        { left: '"Fish can fly"', right: 'FALSE' },
        { left: '"How are you?"', right: 'NOT A STATEMENT' },
        { left: '"Close the door!"', right: 'COMMAND' }
    ]},
    { prompt: 'Match the operator with its meaning:', pairs: [
        { left: 'AND', right: 'Both must be true' },
        { left: 'OR', right: 'At least one true' },
        { left: 'NOT', right: 'Flips the truth value' },
        { left: 'IF-THEN', right: 'Promise/implication' }
    ]}
]);

addPatternQuestions('truth-tables', [
    { prompt: 'Match each expression with its result:', pairs: [
        { left: 'TRUE AND TRUE', right: 'TRUE' },
        { left: 'TRUE AND FALSE', right: 'FALSE' },
        { left: 'FALSE OR TRUE', right: 'TRUE' },
        { left: 'FALSE OR FALSE', right: 'FALSE' }
    ]},
    { prompt: 'Match equivalent expressions:', pairs: [
        { left: 'A AND TRUE', right: 'A' },
        { left: 'A OR FALSE', right: 'A' },
        { left: 'A AND FALSE', right: 'FALSE' },
        { left: 'A OR TRUE', right: 'TRUE' }
    ]}
]);

addPatternQuestions('equivalence', [
    { prompt: 'Match De Morgan equivalences:', pairs: [
        { left: 'NOT (A AND B)', right: 'NOT A OR NOT B' },
        { left: 'NOT (A OR B)', right: 'NOT A AND NOT B' },
        { left: 'NOT NOT A', right: 'A' },
        { left: 'A implies B', right: 'NOT A OR B' }
    ]},
    { prompt: 'Match the statement with its contrapositive:', pairs: [
        { left: 'If dog then animal', right: 'If not animal then not dog' },
        { left: 'If rain then wet', right: 'If not wet then not rain' },
        { left: 'If study then pass', right: 'If not pass then not study' }
    ]}
]);

addPatternQuestions('implication', [
    { prompt: 'Match IF-THEN with TRUE or FALSE:', pairs: [
        { left: 'If T then T', right: 'TRUE' },
        { left: 'If T then F', right: 'FALSE' },
        { left: 'If F then T', right: 'TRUE' },
        { left: 'If F then F', right: 'TRUE' }
    ]}
]);

addPatternQuestions('valid-reasoning', [
    { prompt: 'Match reasoning pattern with its name:', pairs: [
        { left: 'P, P->Q, so Q', right: 'Modus Ponens' },
        { left: 'P->Q, NOT Q, so NOT P', right: 'Modus Tollens' },
        { left: 'All A are B, x is A, so x is B', right: 'Syllogism' },
        { left: 'P->Q, Q, so P', right: 'INVALID (affirming consequent)' }
    ]}
]);

// --- LOGIC BUILDER QUESTIONS (Level 3) ---
// Each has: prompt, target (the expression to build), elements available
addBuilderQuestions('propositional-basics', [
    { prompt: 'Build: "P AND Q"', target: ['P', 'AND', 'Q'], elements: ['P', 'Q', 'AND', 'OR', 'NOT'] },
    { prompt: 'Build: "NOT P"', target: ['NOT', 'P'], elements: ['P', 'Q', 'AND', 'OR', 'NOT'] },
    { prompt: 'Build: "P OR Q"', target: ['P', 'OR', 'Q'], elements: ['P', 'Q', 'AND', 'OR', 'NOT'] },
    { prompt: 'Build: "NOT P AND Q"', target: ['NOT', 'P', 'AND', 'Q'], elements: ['P', 'Q', 'AND', 'OR', 'NOT'] },
    { prompt: 'Build: "P AND NOT Q"', target: ['P', 'AND', 'NOT', 'Q'], elements: ['P', 'Q', 'AND', 'OR', 'NOT'] }
]);

addBuilderQuestions('truth-tables', [
    { prompt: 'Build: "P AND Q OR R"', target: ['P', 'AND', 'Q', 'OR', 'R'], elements: ['P', 'Q', 'R', 'AND', 'OR', 'NOT'] },
    { prompt: 'Build: "NOT P OR Q"', target: ['NOT', 'P', 'OR', 'Q'], elements: ['P', 'Q', 'AND', 'OR', 'NOT'] },
    { prompt: 'Build: "NOT (P AND Q)" using elements', target: ['NOT', '(', 'P', 'AND', 'Q', ')'], elements: ['P', 'Q', 'AND', 'OR', 'NOT', '(', ')'] },
    { prompt: 'Build: "P OR NOT Q"', target: ['P', 'OR', 'NOT', 'Q'], elements: ['P', 'Q', 'AND', 'OR', 'NOT'] }
]);

addBuilderQuestions('equivalence', [
    { prompt: 'Build De Morgan: NOT A OR NOT B', target: ['NOT', 'A', 'OR', 'NOT', 'B'], elements: ['A', 'B', 'AND', 'OR', 'NOT'] },
    { prompt: 'Build: NOT A AND NOT B', target: ['NOT', 'A', 'AND', 'NOT', 'B'], elements: ['A', 'B', 'AND', 'OR', 'NOT'] },
    { prompt: 'Build the contrapositive: NOT Q implies NOT P', target: ['NOT', 'Q', 'IMPLIES', 'NOT', 'P'], elements: ['P', 'Q', 'NOT', 'IMPLIES', 'AND', 'OR'] }
]);

addBuilderQuestions('valid-reasoning', [
    { prompt: 'Build modus ponens conclusion: Q', target: ['Q'], elements: ['P', 'Q', 'NOT', 'AND', 'OR'] },
    { prompt: 'Build modus tollens conclusion: NOT P', target: ['NOT', 'P'], elements: ['P', 'Q', 'NOT', 'AND', 'OR'] }
]);

// --- CIRCUIT QUESTIONS (Level 3) ---
// Each has: inputs, gates (array of slot objects), targetOutput
addCircuitQuestions('propositional-basics', [
    { prompt: 'Make the output TRUE', inputs: [true, true], gates: [{type: null, inputIndices: [0, 1]}], targetOutput: true, hint: 'Both inputs are TRUE...' },
    { prompt: 'Make the output FALSE', inputs: [true, false], gates: [{type: null, inputIndices: [0, 1]}], targetOutput: false, hint: 'One input is TRUE, one is FALSE...' },
    { prompt: 'Make the output TRUE', inputs: [false, true], gates: [{type: null, inputIndices: [0, 1]}], targetOutput: true, hint: 'Use an OR gate!' },
    { prompt: 'Make the output FALSE', inputs: [true, true], gates: [{type: null, inputIndices: [0, 1]}], targetOutput: false, hint: 'What gate makes T,T become F?' },
    { prompt: 'Make the output TRUE', inputs: [false, false], gates: [{type: null, inputIndices: [0, 1]}], targetOutput: true, hint: 'No standard 2-input gate does this easily... try NOR? (NOT OR gives... hmm)' }
]);

addCircuitQuestions('truth-tables', [
    { prompt: 'Chain: make output TRUE', inputs: [true, false, true], gates: [{type: null, inputIndices: [0, 1]}, {type: null, inputIndices: ['g0', 2]}], targetOutput: true, hint: 'First combine inputs 1&2, then combine with input 3' },
    { prompt: 'Chain: make output FALSE', inputs: [true, true, false], gates: [{type: null, inputIndices: [0, 1]}, {type: null, inputIndices: ['g0', 2]}], targetOutput: false, hint: 'T AND T = T, then T AND F = ?' },
    { prompt: 'Make output TRUE with these inputs', inputs: [false, false], gates: [{type: null, inputIndices: [0, 1]}], targetOutput: true, hint: 'NOR: NOT(F OR F) = NOT F = T' }
]);

addCircuitQuestions('equivalence', [
    { prompt: 'Verify De Morgan: NOT(A AND B) when A=T, B=F', inputs: [true, false], gates: [{type: null, inputIndices: [0, 1]}], targetOutput: true, hint: 'NOT(T AND F) = NOT(F) = T. Use NAND!' },
    { prompt: 'Make output match NOT A OR NOT B when A=T, B=T', inputs: [true, true], gates: [{type: null, inputIndices: [0, 1]}], targetOutput: false, hint: 'NOT T OR NOT T = F OR F = F. Use NAND!' }
]);

// ============================================================
// INTERACTIVE QUIZ RENDERERS
// ============================================================

// Get available interactive question types for a lesson at a given mastery level
function getInteractiveTypes(lessonId, level) {
    const types = [];
    const bank = INTERACTIVE_QUESTIONS[lessonId];
    if (!bank) return types;
    if (level >= 1 && bank.classifier && bank.classifier.length) types.push('classifier');
    if (level >= 1 && bank.fallacy && bank.fallacy.length) types.push('fallacy');
    if (level >= 2 && bank.truthTable && bank.truthTable.length) types.push('truthTable');
    if (level >= 2 && bank.pattern && bank.pattern.length) types.push('pattern');
    if (level >= 3 && bank.builder && bank.builder.length) types.push('builder');
    if (level >= 3 && bank.circuit && bank.circuit.length) types.push('circuit');
    return types;
}

// Render an interactive question into #quiz-interactive, returns true if rendered
function renderInteractiveQuestion(lessonId, level, onComplete) {
    const types = getInteractiveTypes(lessonId, level);
    if (!types.length) return false;

    const type = types[Math.floor(Math.random() * types.length)];
    const bank = INTERACTIVE_QUESTIONS[lessonId][type];
    const q = bank[Math.floor(Math.random() * bank.length)];

    const container = document.getElementById('quiz-interactive');
    const choicesEl = document.getElementById('quiz-choices');
    container.innerHTML = '';
    container.style.display = 'block';
    choicesEl.style.display = 'none';

    switch (type) {
        case 'classifier': renderClassifier(q, container, onComplete, lessonId); break;
        case 'fallacy': renderFallacy(q, container, onComplete, lessonId); break;
        case 'truthTable': renderTruthTable(q, container, onComplete, lessonId); break;
        case 'pattern': renderPatternMatch(q, container, onComplete, lessonId); break;
        case 'builder': renderLogicBuilder(q, container, onComplete, lessonId); break;
        case 'circuit': renderCircuit(q, container, onComplete, lessonId); break;
    }
    return true;
}

function resetInteractiveDisplay() {
    const container = document.getElementById('quiz-interactive');
    if (container) { container.style.display = 'none'; container.innerHTML = ''; }
    const choicesEl = document.getElementById('quiz-choices');
    if (choicesEl) choicesEl.style.display = 'flex';
}

// --- Type 1: Statement Classifier ---
function renderClassifier(q, container, onComplete, lessonId) {
    const label = document.createElement('div');
    label.style.cssText = 'font-size:10px;color:var(--text);margin-bottom:12px;line-height:2;';
    label.textContent = t('classify');
    container.appendChild(label);

    const stmt = document.createElement('div');
    stmt.style.cssText = 'font-size:11px;color:var(--gold);margin-bottom:16px;padding:10px;background:var(--bg-dark);border:1px solid var(--border);line-height:2;';
    stmt.textContent = q.statement;
    container.appendChild(stmt);

    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;flex-wrap:wrap;gap:8px;';

    q.choices.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.style.width = 'auto';
        btn.textContent = choice;
        btn.addEventListener('click', () => {
            btns.querySelectorAll('.btn-choice').forEach(b => b.style.pointerEvents = 'none');
            const correct = choice === q.answer;
            btn.classList.add(correct ? 'correct' : 'incorrect');
            if (!correct) {
                btns.querySelectorAll('.btn-choice').forEach(b => { if (b.textContent === q.answer) b.classList.add('correct'); });
            }
            trackQuizAnswer(correct);
            updateMasteryAfterAnswer(lessonId, correct);
            onComplete(correct);
        });
        btns.appendChild(btn);
    });
    container.appendChild(btns);
}

// --- Type 2: Spot the Fallacy ---
function renderFallacy(q, container, onComplete, lessonId) {
    const label = document.createElement('div');
    label.style.cssText = 'font-size:10px;color:var(--text);margin-bottom:8px;';
    label.textContent = t('spotFallacy');
    container.appendChild(label);

    const quote = document.createElement('blockquote');
    quote.style.cssText = 'font-size:10px;color:var(--gold);margin:0 0 16px 0;padding:10px 14px;background:var(--bg-dark);border-left:3px solid var(--gold);line-height:2.2;font-style:italic;';
    quote.textContent = q.argument;
    container.appendChild(quote);

    const btns = document.createElement('div');
    btns.style.cssText = 'display:flex;flex-direction:column;gap:6px;';

    // Shuffle choices
    const shuffled = [...q.choices].sort(() => Math.random() - 0.5);

    shuffled.forEach(choice => {
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.textContent = choice;
        btn.addEventListener('click', () => {
            btns.querySelectorAll('.btn-choice').forEach(b => b.style.pointerEvents = 'none');
            const correct = choice === q.answer;
            btn.classList.add(correct ? 'correct' : 'incorrect');
            if (!correct) {
                btns.querySelectorAll('.btn-choice').forEach(b => { if (b.textContent === q.answer) b.classList.add('correct'); });
            }
            trackQuizAnswer(correct);
            updateMasteryAfterAnswer(lessonId, correct);
            onComplete(correct);
        });
        btns.appendChild(btn);
    });
    container.appendChild(btns);
}

// --- Type 3: Truth Table Fill-in ---
function renderTruthTable(q, container, onComplete, lessonId) {
    const label = document.createElement('div');
    label.style.cssText = 'font-size:10px;color:var(--text);margin-bottom:10px;line-height:2;';
    label.textContent = q.prompt;
    container.appendChild(label);

    const table = document.createElement('table');
    table.className = 'truth-table';

    // Header
    const thead = document.createElement('tr');
    q.headers.forEach(h => {
        const th = document.createElement('th');
        th.textContent = h;
        thead.appendChild(th);
    });
    table.appendChild(thead);

    // Track user answers
    const userAnswers = new Array(q.blanks.length).fill(null);
    const blankCells = [];

    // Rows
    q.rows.forEach((row, ri) => {
        const tr = document.createElement('tr');
        row.forEach((cell, ci) => {
            const td = document.createElement('td');
            // Check if this cell is a blank
            const blankIdx = q.blanks.findIndex(b => b.r === ri && b.c === ci);
            if (blankIdx >= 0) {
                td.className = 'truth-cell-input';
                td.textContent = '?';
                td.dataset.blankIdx = blankIdx;
                td.addEventListener('click', () => {
                    // Toggle: ? -> T -> F -> ?
                    if (td.textContent === '?') td.textContent = 'T';
                    else if (td.textContent === 'T') td.textContent = 'F';
                    else td.textContent = '?';
                    userAnswers[blankIdx] = td.textContent === '?' ? null : td.textContent;
                });
                blankCells.push(td);
            } else {
                td.textContent = cell;
            }
            tr.appendChild(td);
        });
        table.appendChild(tr);
    });
    container.appendChild(table);

    // Submit button
    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn btn-primary';
    submitBtn.style.marginTop = '12px';
    submitBtn.textContent = t('checkAnswers');
    submitBtn.addEventListener('click', () => {
        submitBtn.style.pointerEvents = 'none';
        let allCorrect = true;
        blankCells.forEach(td => {
            const idx = parseInt(td.dataset.blankIdx);
            td.style.pointerEvents = 'none';
            if (userAnswers[idx] === q.answers[idx]) {
                td.classList.add('correct-cell');
            } else {
                td.classList.add('incorrect-cell');
                td.textContent = q.answers[idx];
                allCorrect = false;
            }
        });
        trackQuizAnswer(allCorrect);
        updateMasteryAfterAnswer(lessonId, allCorrect);
        onComplete(allCorrect);
    });
    container.appendChild(submitBtn);
}

// --- Type 4: Pattern Matching ---
function renderPatternMatch(q, container, onComplete, lessonId) {
    const label = document.createElement('div');
    label.style.cssText = 'font-size:10px;color:var(--text);margin-bottom:10px;line-height:2;';
    label.textContent = q.prompt;
    container.appendChild(label);

    const cols = document.createElement('div');
    cols.className = 'pattern-columns';

    const leftCol = document.createElement('div');
    leftCol.className = 'pattern-col';
    const leftLabel = document.createElement('div');
    leftLabel.className = 'pattern-col-label';
    leftLabel.textContent = t('matchFrom');
    leftCol.appendChild(leftLabel);

    const rightCol = document.createElement('div');
    rightCol.className = 'pattern-col';
    const rightLabel = document.createElement('div');
    rightLabel.className = 'pattern-col-label';
    rightLabel.textContent = t('matchTo');
    rightCol.appendChild(rightLabel);

    // Shuffle right side
    const shuffledRight = [...q.pairs].sort(() => Math.random() - 0.5);

    let selectedLeft = null;
    let matchedCount = 0;
    let correctCount = 0;
    const totalPairs = q.pairs.length;

    q.pairs.forEach((pair, i) => {
        const item = document.createElement('div');
        item.className = 'pattern-item';
        item.textContent = pair.left;
        item.dataset.pairIndex = i;
        item.addEventListener('click', () => {
            if (item.classList.contains('matched')) return;
            leftCol.querySelectorAll('.pattern-item').forEach(el => el.classList.remove('selected'));
            item.classList.add('selected');
            selectedLeft = i;
        });
        leftCol.appendChild(item);
    });

    shuffledRight.forEach((pair, si) => {
        const item = document.createElement('div');
        item.className = 'pattern-item';
        item.textContent = pair.right;
        item.addEventListener('click', () => {
            if (matchedCount >= totalPairs || item.classList.contains('matched') || selectedLeft === null) return;
            matchedCount++;
            const leftItem = leftCol.querySelectorAll('.pattern-item')[selectedLeft];
            // Compare the text: two answers can read the same (e.g. TRUE twice)
            if (q.pairs[selectedLeft].right === pair.right) {
                // Correct match
                item.classList.add('matched');
                leftItem.classList.remove('selected');
                leftItem.classList.add('matched');
                correctCount++;
                playSound('gem');
            } else {
                // Wrong match
                item.classList.add('incorrect-match');
                leftItem.classList.remove('selected');
                leftItem.classList.add('incorrect-match');
                setTimeout(() => {
                    item.classList.remove('incorrect-match');
                    leftItem.classList.remove('incorrect-match');
                }, 800);
                playSound('hurt');
            }
            selectedLeft = null;
            if (matchedCount >= totalPairs || correctCount >= totalPairs) {
                const allCorrect = correctCount >= totalPairs;
                trackQuizAnswer(allCorrect);
                updateMasteryAfterAnswer(lessonId, allCorrect);
                setTimeout(() => onComplete(allCorrect), 600);
            }
        });
        rightCol.appendChild(item);
    });

    cols.appendChild(leftCol);
    cols.appendChild(rightCol);
    container.appendChild(cols);
}

// --- Type 5: Logic Builder ---
function renderLogicBuilder(q, container, onComplete, lessonId) {
    const label = document.createElement('div');
    label.style.cssText = 'font-size:10px;color:var(--text);margin-bottom:10px;line-height:2;';
    label.textContent = q.prompt;
    container.appendChild(label);

    const bar = document.createElement('div');
    bar.className = 'logic-bar';
    const emptyHint = document.createElement('span');
    emptyHint.className = 'logic-bar-empty';
    emptyHint.textContent = t('clickToBuild');
    bar.appendChild(emptyHint);
    container.appendChild(bar);

    const built = [];

    function updateBar() {
        bar.innerHTML = '';
        if (built.length === 0) {
            const hint = document.createElement('span');
            hint.className = 'logic-bar-empty';
            hint.textContent = t('clickToBuild');
            bar.appendChild(hint);
        } else {
            built.forEach(token => {
                const span = document.createElement('span');
                span.textContent = token;
                span.style.marginRight = '4px';
                bar.appendChild(span);
            });
        }
    }

    const elements = document.createElement('div');
    elements.className = 'logic-elements';

    q.elements.forEach(el => {
        const btn = document.createElement('div');
        btn.className = 'logic-element' + (['AND','OR','NOT','IMPLIES','XOR','(', ')'].includes(el) ? ' operator' : '');
        btn.textContent = el;
        btn.addEventListener('click', () => {
            built.push(el);
            updateBar();
        });
        elements.appendChild(btn);
    });
    container.appendChild(elements);

    const actions = document.createElement('div');
    actions.className = 'logic-actions';

    const backBtn = document.createElement('button');
    backBtn.className = 'btn btn-secondary';
    backBtn.textContent = t('undo');
    backBtn.style.fontSize = '9px';
    backBtn.addEventListener('click', () => {
        built.pop();
        updateBar();
    });
    actions.appendChild(backBtn);

    const clearBtn = document.createElement('button');
    clearBtn.className = 'btn btn-secondary';
    clearBtn.textContent = t('clear');
    clearBtn.style.fontSize = '9px';
    clearBtn.addEventListener('click', () => {
        built.length = 0;
        updateBar();
    });
    actions.appendChild(clearBtn);

    const submitBtn = document.createElement('button');
    submitBtn.className = 'btn btn-primary';
    submitBtn.textContent = t('submit');
    submitBtn.style.fontSize = '9px';
    submitBtn.addEventListener('click', () => {
        submitBtn.style.pointerEvents = 'none';
        const correct = built.length === q.target.length && built.every((t, i) => t === q.target[i]);
        bar.style.borderColor = correct ? 'var(--success)' : 'var(--accent)';
        if (!correct) {
            // Show correct answer
            const hint = document.createElement('div');
            hint.style.cssText = 'font-size:9px;color:var(--text-dim);margin-top:6px;';
            hint.textContent = 'Answer: ' + q.target.join(' ');
            container.appendChild(hint);
        }
        trackQuizAnswer(correct);
        updateMasteryAfterAnswer(lessonId, correct);
        onComplete(correct);
    });
    actions.appendChild(submitBtn);
    container.appendChild(actions);
}

// --- Type 6: Logic Circuit ---
function renderCircuit(q, container, onComplete, lessonId) {
    const label = document.createElement('div');
    label.style.cssText = 'font-size:10px;color:var(--text);margin-bottom:6px;line-height:2;';
    label.textContent = q.prompt;
    container.appendChild(label);

    if (q.hint) {
        const hint = document.createElement('div');
        hint.style.cssText = 'font-size:8px;color:var(--text-dim);margin-bottom:10px;';
        hint.textContent = q.hint;
        container.appendChild(hint);
    }

    const gateTypes = ['AND', 'OR', 'NOT', 'XOR', 'NAND', 'NOR'];
    const gateState = q.gates.map(() => 0); // index into gateTypes

    const circuitDiv = document.createElement('div');
    circuitDiv.className = 'circuit-container';

    // Input display
    const inputRow = document.createElement('div');
    inputRow.className = 'circuit-row';
    q.inputs.forEach((val, i) => {
        const inp = document.createElement('div');
        inp.className = 'circuit-input';
        inp.textContent = val ? 'T' : 'F';
        inp.style.color = val ? 'var(--success)' : 'var(--accent)';
        inputRow.appendChild(inp);
        if (i < q.inputs.length - 1) {
            const wire = document.createElement('div');
            wire.className = 'circuit-wire';
            inputRow.appendChild(wire);
        }
    });
    circuitDiv.appendChild(inputRow);

    // Gate slots
    const gateSlots = [];
    q.gates.forEach((gate, gi) => {
        const gateRow = document.createElement('div');
        gateRow.className = 'circuit-row';

        const wire1 = document.createElement('div');
        wire1.className = 'circuit-wire';
        wire1.style.height = '16px';
        wire1.style.width = '2px';
        gateRow.appendChild(wire1);

        const slot = document.createElement('div');
        slot.className = 'circuit-slot';
        slot.textContent = gateTypes[0];
        slot.addEventListener('click', () => {
            gateState[gi] = (gateState[gi] + 1) % gateTypes.length;
            slot.textContent = gateTypes[gateState[gi]];
        });
        gateSlots.push(slot);
        gateRow.appendChild(slot);

        circuitDiv.appendChild(gateRow);
    });

    // Output display
    const outputRow = document.createElement('div');
    outputRow.className = 'circuit-row';
    const wireOut = document.createElement('div');
    wireOut.className = 'circuit-wire';
    wireOut.style.height = '16px';
    wireOut.style.width = '2px';
    outputRow.appendChild(wireOut);
    const outputEl = document.createElement('div');
    outputEl.className = 'circuit-output';
    outputEl.textContent = '?';
    outputRow.appendChild(outputEl);
    circuitDiv.appendChild(outputRow);

    const targetDiv = document.createElement('div');
    targetDiv.className = 'circuit-target';
    targetDiv.textContent = `Target output: ${q.targetOutput ? 'TRUE' : 'FALSE'}`;
    circuitDiv.appendChild(targetDiv);

    container.appendChild(circuitDiv);

    // Evaluate circuit
    function evalGate(type, a, b) {
        switch (type) {
            case 'AND': return a && b;
            case 'OR': return a || b;
            case 'NOT': return !a;
            case 'XOR': return a !== b;
            case 'NAND': return !(a && b);
            case 'NOR': return !(a || b);
            default: return false;
        }
    }

    function evalCircuit() {
        const values = [...q.inputs];
        const gateOutputs = [];
        for (let gi = 0; gi < q.gates.length; gi++) {
            const gate = q.gates[gi];
            const type = gateTypes[gateState[gi]];
            const inputs = gate.inputIndices.map(idx => {
                if (typeof idx === 'string' && idx.startsWith('g')) return gateOutputs[parseInt(idx.slice(1))];
                return values[idx];
            });
            gateOutputs.push(evalGate(type, inputs[0], inputs.length > 1 ? inputs[1] : inputs[0]));
        }
        return gateOutputs[gateOutputs.length - 1];
    }

    // Test button
    const testBtn = document.createElement('button');
    testBtn.className = 'btn btn-primary';
    testBtn.textContent = t('testCircuit');
    testBtn.style.marginTop = '10px';
    testBtn.addEventListener('click', () => {
        const result = evalCircuit();
        outputEl.textContent = result ? 'TRUE' : 'FALSE';
        const correct = result === q.targetOutput;
        outputEl.className = 'circuit-output ' + (correct ? 'pass' : 'fail');

        if (correct) {
            testBtn.style.pointerEvents = 'none';
            gateSlots.forEach(s => s.style.pointerEvents = 'none');
            playSound('victory');
            trackQuizAnswer(true);
            updateMasteryAfterAnswer(lessonId, true);
            onComplete(true);
        } else {
            playSound('hurt');
            // Allow retry — don't finalize yet
            outputEl.textContent += ' (try again)';
        }
    });
    container.appendChild(testBtn);

    // Give up after 3 tries
    let tries = 0;
    const origTestClick = testBtn.onclick;
    testBtn.onclick = null;
    testBtn.addEventListener('click', () => {
        tries++;
        if (tries >= 4 && !evalCircuit() === q.targetOutput) {
            // After 4 failed attempts, mark as incorrect and move on
            testBtn.style.pointerEvents = 'none';
            gateSlots.forEach(s => s.style.pointerEvents = 'none');
            trackQuizAnswer(false);
            updateMasteryAfterAnswer(lessonId, false);
            onComplete(false);
        }
    });
}

// ============================================================
// QUIZ SYSTEM INTEGRATION — mix interactive + MC questions
// ============================================================

// Modified encounterEnemy to consider mastery for question selection
function buildQuizQuestionSet(lesson, masteryLevel) {
    const mcQuestions = [...lesson.questions].sort(() => Math.random() - 0.5);
    const numQ = Math.min(lesson.questions.length, 3 + Math.floor(Math.random() * 3));

    if (masteryLevel <= 0) {
        // Basic: all MC
        return mcQuestions.slice(0, numQ).map(q => ({ type: 'mc', data: q }));
    }

    // Mix: 50% MC, 50% interactive
    const numMC = Math.ceil(numQ / 2);
    const numInteractive = numQ - numMC;

    const questions = mcQuestions.slice(0, numMC).map(q => ({ type: 'mc', data: q }));
    for (let i = 0; i < numInteractive; i++) {
        questions.push({ type: 'interactive', lessonId: lesson.id, level: masteryLevel });
    }

    // Shuffle the mix
    return questions.sort(() => Math.random() - 0.5);
}

// ============================================================
// ACTION BATTLE SYSTEM (Canvas-based minigame)
// ============================================================
const BW = 600; // battle canvas width
const BH = 400; // battle canvas height

let battleCanvas, battleCtx;
let battle = null; // active battle state

function getBestWeapon() {
    if (state.inventory.staff > 0) return WEAPONS.staff;
    if (state.inventory.sword > 0) return WEAPONS.sword;
    return WEAPONS.shovel;
}

function hasShield() { return (state.inventory.shield || 0) > 0; }

// Apply character perks to incoming damage
function applyDamageReduction(dmg) {
    if (state.character.perk === 'tank') return Math.max(1, Math.floor(dmg * 0.7));
    return dmg;
}

function startBattle() {
    showScreen('battle');
    battleCanvas = document.getElementById('battle-canvas');
    battleCtx = battleCanvas.getContext('2d');
    scaleCanvasToFit(battleCanvas, BW, BH);

    const enemy = state.currentEnemy;
    const weapon = getBestWeapon();

    battle = {
        running: true,
        over: false,
        frame: 0,
        weapon: weapon,
        // Player (restricted to ground area)
        px: 80, py: BH * 0.7, pSpeed: 4, pFacing: 1, // 1=right, -1=left
        playerHp: state.hp, playerMaxHp: state.maxHp,
        attackCooldown: 0,
        swingAngle: 0, swinging: false,
        blocking: false,
        iframes: 0, // invincibility frames after hit
        // Enemy (restricted to ground area)
        ex: BW - 120, ey: BH * 0.7, eSpeed: 1.5 + enemy.attack * 0.1,
        enemyHp: enemy.hp, enemyMaxHp: enemy.hp,
        enemyDir: 1,
        enemyAttackTimer: 60 + Math.floor(Math.random() * 60),
        enemyCharging: false, enemyChargeX: 0,
        // Projectiles
        playerProjectiles: [],
        enemyProjectiles: [],
        // Particles
        particles: [],
        // Damage numbers
        damageNums: [],
        // Quiz bonus
        quizBonus: state.quizCorrect,
        // ZordCage
        cageThrown: false,
        cageFlying: false,
        cageX: 0, cageY: 0,
        cageTargetX: 0, cageTargetY: 0,
        // Escape door: fixed spot on the back wall behind the player's start,
        // away from the corner and the middle of the fight. The player must
        // stand in it and hold Up, then confirm, so it can't be run through.
        escapeDoorX: 120,
        escapeDoorY: BH * 0.55,
        escapeDoorBlocked: false,
        escapeHold: 0,          // frames spent pushing into the door
        escapeDeclined: false,  // said No; must step away before asking again
        escapeRate: enemy.escapeRate !== undefined ? enemy.escapeRate : 1 // only bosses can block the way
    };

    // Controls hint with highlighted Deploy/Catch actions
    const ctrls = document.getElementById('battle-controls-text');
    let hint = '<span class="kbd" style="color:#8888aa">WASD: Move | Space: Attack</span>';
    if (hasShield()) hint += ' <span class="kbd" style="color:#8888aa">| Shift: Block</span>';
    if ((state.inventory.potion || 0) > 0) hint += ` <span style="color:#4ecca3"><span class="kbd">| [P] </span>Potion x${state.inventory.potion}</span>`;
    if ((state.inventory.zordcage || 0) > 0) hint += ` <span style="color:#f5c842;font-size:10px"><span class="kbd">| [C] </span>Catch Zord (x${state.inventory.zordcage})</span>`;
    if (state.zordBench.length > 0) hint += ` <span class="kbd" style="color:#e94560;font-size:10px">| [D] Deploy Zord</span>`;
    ctrls.innerHTML = hint;

    // HUD
    document.getElementById('battle-hud-name').textContent = state.name;
    document.getElementById('battle-enemy-name').textContent = enemy.name;
    document.getElementById('battle-hud-info').textContent = `${weapon.name} | Quiz Bonus: +${state.quizCorrect}`;
    document.getElementById('battle-result').style.display = 'none';

    updateBattleHUD();
    battleLoop();
}

function updateBattleHUD() {
    if (!battle) return;
    const pPct = Math.max(0, (battle.playerHp / battle.playerMaxHp) * 100);
    const ePct = Math.max(0, (battle.enemyHp / battle.enemyMaxHp) * 100);
    const pBar = document.getElementById('battle-player-hp');
    pBar.style.width = pPct + '%';
    pBar.className = 'battle-hp-fill' + (pPct < 30 ? ' low' : '');
    const eBar = document.getElementById('battle-enemy-hp');
    eBar.style.width = ePct + '%';
    eBar.className = 'battle-hp-fill' + (ePct < 30 ? ' low' : '');
    document.getElementById('battle-player-hp-text').textContent = `${battle.playerHp}/${battle.playerMaxHp}`;
    document.getElementById('battle-enemy-hp-text').textContent = `${battle.enemyHp}/${battle.enemyMaxHp}`;
}

function battleLoop() {
    if (!battle || !battle.running) return;
    battle.frame++;
    battleUpdate();
    battleRender();
    updateBattleHUD();
    requestAnimationFrame(battleLoop);
}

const ESCAPE_HOLD_FRAMES = 30; // ~0.5s of holding Up in the doorway

// Roll the escape chance. Only called after the player confirms.
function attemptEscape(b) {
    if (Math.random() < b.escapeRate) {
        // Success - escaped, enemy stays on map
        b.over = true;
        state.hp = b.playerHp;
        state._pendingZoneKey = null;
        state._encounterCooldown = 90;
        playSound('gem');
        const resultEl = document.getElementById('battle-result');
        document.getElementById('battle-result-text').innerHTML = t('escaped');
        resultEl.style.display = 'flex';
        document.getElementById('battle-result-btn').textContent = t('continue');
        document.getElementById('battle-result-btn').onclick = () => {
            battle.running = false; battle = null;
            updateHUD(); showScreen('game');
        };
    } else {
        // Failed - door is now blocked
        b.escapeDoorBlocked = true;
        b.damageNums.push({ x: b.escapeDoorX, y: b.escapeDoorY - 20, text: 'BLOCKED!', color: '#e94560', life: 60 });
        playSound('hurt');
    }
}

function battleUpdate() {
    if (battle.over) return;
    const b = battle;

    // --- Player movement (restricted to ground area) ---
    const groundTop = BH * 0.55 + 10;  // top of walkable ground
    const groundBot = BH - 15;          // bottom of walkable ground
    if (keys['arrowup'] || keys['w']) b.py = Math.max(groundTop, b.py - b.pSpeed);
    if (keys['arrowdown'] || keys['s']) b.py = Math.min(groundBot, b.py + b.pSpeed);
    if (keys['arrowleft'] || keys['a']) { b.px = Math.max(40, b.px - b.pSpeed); b.pFacing = -1; }
    if (keys['arrowright'] || keys['d']) { b.px = Math.min(BW - 40, b.px + b.pSpeed); b.pFacing = 1; }

    // Check escape door. Escaping takes intent: stand inside the doorway,
    // against the back wall, and hold Up for ESCAPE_HOLD_FRAMES, then confirm.
    if (!b.escapeDoorBlocked && !b.over) {
        const inDoor = Math.abs(b.px - b.escapeDoorX) < 14 && b.py <= groundTop + 2;
        const pushingUp = !!(keys['arrowup'] || keys['w']);
        if (!inDoor) {
            b.escapeHold = 0;
            b.escapeDeclined = false;
        } else if (!pushingUp || b.escapeDeclined) {
            b.escapeHold = 0;
        } else if (++b.escapeHold >= ESCAPE_HOLD_FRAMES) {
            b.escapeHold = 0;
            b.running = false; // pause the fight while the player decides
            const resume = () => {
                if (battle !== b || b.running || state.screen !== 'battle') return;
                b.running = true;
                battleLoop();
            };
            const odds = b.escapeRate < 1 ? ` (${Math.round(b.escapeRate * 100)}%)` : '';
            showGameConfirm(t('escapeConfirm') + odds, () => {
                if (battle !== b || state.screen !== 'battle') return;
                attemptEscape(b);
                resume();
            }, () => {
                b.escapeDeclined = true;
                resume();
            }, { keys: true });
            return;
        }
    }

    // Blocking
    b.blocking = hasShield() && (keys['shift'] || keys['shiftleft'] || keys['shiftright']);

    // Attack cooldown
    if (b.attackCooldown > 0) b.attackCooldown--;

    // Attack input
    if (keys[' '] && b.attackCooldown <= 0) {
        const cooldownFrames = Math.floor(30 / b.weapon.speed);
        b.attackCooldown = cooldownFrames;

        if (b.weapon.type === 'melee') {
            b.swinging = true;
            b.swingAngle = 0;
            playSound('swing');
        } else if (b.weapon.type === 'ranged') {
            b.playerProjectiles.push({
                x: b.px + 30 * b.pFacing, y: b.py, vx: 7 * b.pFacing, vy: 0,
                damage: (state.attack + b.quizBonus) * b.weapon.damage,
                color: b.weapon.color, size: 6, life: 120
            });
            playSound('shoot');
        }
    }

    // Potion / consumables (P key — uses best available healing item)
    if (keys['p'] && b.playerHp < b.playerMaxHp) {
        // Pick best healing item available
        let healItem = null, healAmt = 0;
        if ((state.inventory.potion || 0) > 0) { healItem = 'potion'; healAmt = 30; }
        else if ((state.inventory.islandbar || 0) > 0) { healItem = 'islandbar'; healAmt = 25; }
        else if ((state.inventory.coconut || 0) > 0) { healItem = 'coconut'; healAmt = 15; }
        if (!healItem) { keys['p'] = false; }
        else {
        keys['p'] = false;
        state.inventory[healItem]--;
        const healed = Math.min(healAmt, b.playerMaxHp - b.playerHp);
        b.playerHp += healed;
        b.damageNums.push({ x: b.px, y: b.py - 20, text: `+${healed}`, color: '#4ecca3', life: 40 });
        }
    }

    // Deploy Zord (switch to turn-based)
    if (keys['d'] && state.zordBench.length > 0 && !b.over) {
        keys['d'] = false;
        // Pause action battle and switch to Zord battle
        battle.running = false;
        startZordBattle();
        return;
    }

    // Throw ZordCage
    if (keys['c'] && (state.inventory.zordcage || 0) > 0 && !b.cageThrown) {
        keys['c'] = false;
        const enemy = state.currentEnemy;
        if (enemy.catchRate <= 0) {
            b.damageNums.push({ x: b.ex, y: b.ey - 40, text: 'UNCATCHABLE!', color: '#e94560', life: 50 });
        } else {
            state.inventory.zordcage--;
            b.cageThrown = true;
            b.cageX = b.px + 20;
            b.cageY = b.py;
            b.cageTargetX = b.ex;
            b.cageTargetY = b.ey;
            b.cageFlying = true;
            playSound('swing');
        }
    }

    // Animate cage throw
    if (b.cageFlying) {
        const cdx = b.cageTargetX - b.cageX;
        const cdy = b.cageTargetY - b.cageY;
        const cdist = Math.sqrt(cdx * cdx + cdy * cdy);
        if (cdist < 10) {
            b.cageFlying = false;
            // Calculate catch chance
            const enemy = state.currentEnemy;
            const hpRatio = b.enemyHp / enemy.hp;
            // Lower HP = higher chance. Base catch rate * (2 - hpRatio)
            const catchMult = state.character.perk === 'tamer' ? 2 : 1;
            const chance = enemy.catchRate * (2 - hpRatio) * catchMult;
            const roll = Math.random();
            if (roll < chance) {
                // Cage hit! Now ask a catch quiz question before confirming
                b.over = true;
                b.pendingCatch = {
                    species: enemy.name,
                    sprite: enemy.sprite,
                    maxHp: enemy.hp,
                    attack: enemy.attack,
                    element: enemy.element,
                    power: { ...enemy.power },
                    rubies: Math.floor(enemy.rubies / 2)
                };
                showCatchQuiz(enemy, b);
                return; // control passes to catch quiz flow
            } else {
                b.cageThrown = false;
                b.damageNums.push({ x: b.ex, y: b.ey - 40, text: 'Broke free!', color: '#e94560', life: 50 });
                playSound('hurt');
            }
        } else {
            b.cageX += (cdx / cdist) * 8;
            b.cageY += (cdy / cdist) * 8;
        }
    }

    // --- Swing animation & melee hit detection ---
    if (b.swinging) {
        b.swingAngle += 12 * b.weapon.speed;
        if (b.swingAngle >= 120) {
            b.swinging = false;
            // Check if enemy in range AND in facing direction
            const dist = Math.sqrt((b.ex - b.px) ** 2 + (b.ey - b.py) ** 2);
            const inFacingDir = (b.pFacing > 0 && b.ex > b.px - 10) || (b.pFacing < 0 && b.ex < b.px + 10);
            if (dist < b.weapon.range + 40 && inFacingDir) {
                const dmg = Math.max(1, Math.floor((state.attack + b.quizBonus) * b.weapon.damage));
                b.enemyHp = Math.max(0, b.enemyHp - dmg);
                b.damageNums.push({ x: b.ex, y: b.ey - 30, text: `-${dmg}`, color: '#f5c842', life: 40 });
                b.particles.push(...createHitParticles(b.ex - 20, b.ey, '#f5c842'));
                // Warrior perk: 20% lifesteal
                if (state.character.perk === 'warrior') {
                    const heal = Math.max(1, Math.floor(dmg * 0.2));
                    b.playerHp = Math.min(b.playerMaxHp, b.playerHp + heal);
                    b.damageNums.push({ x: b.px, y: b.py - 30, text: `+${heal}`, color: '#4ecca3', life: 30 });
                }
                playSound('hit');
                if (b.enemyHp <= 0) { endBattle(true); return; }
            }
        }
    }

    // --- Player projectiles ---
    for (let i = b.playerProjectiles.length - 1; i >= 0; i--) {
        const p = b.playerProjectiles[i];
        p.x += p.vx; p.y += p.vy; p.life--;
        // Trail particles
        if (b.frame % 2 === 0) {
            b.particles.push({ x: p.x, y: p.y, vx: -1 + Math.random() * 2, vy: -1 + Math.random() * 2,
                color: p.color, life: 10, size: 3 });
        }
        // Hit enemy
        if (Math.abs(p.x - b.ex) < 30 && Math.abs(p.y - b.ey) < 30) {
            const dmg = Math.max(1, Math.floor(p.damage));
            b.enemyHp = Math.max(0, b.enemyHp - dmg);
            b.damageNums.push({ x: b.ex, y: b.ey - 30, text: `-${dmg}`, color: '#e879f9', life: 40 });
            b.particles.push(...createHitParticles(b.ex - 20, b.ey, '#e879f9'));
            playSound('hit');
            b.playerProjectiles.splice(i, 1);
            if (b.enemyHp <= 0) { endBattle(true); return; }
            continue;
        }
        if (p.x > BW || p.life <= 0) b.playerProjectiles.splice(i, 1);
    }

    // --- Enemy AI ---
    const enemy = state.currentEnemy;
    const mt = enemy.moveType || 'vertical';
    const spd = (enemy.speed || 1) * b.eSpeed;
    const eGroundTop = BH * 0.55 + 10;
    const eGroundBot = BH - 15;

    // Movement patterns
    if (mt === 'vertical') {
        b.ey += spd * b.enemyDir;
        if (b.ey > eGroundBot || b.ey < eGroundTop) b.enemyDir *= -1;
    } else if (mt === 'roam') {
        b.ey += spd * b.enemyDir;
        if (b.ey > eGroundBot || b.ey < eGroundTop) b.enemyDir *= -1;
        // Also move horizontally
        if (!b.enemyHDir) b.enemyHDir = -1;
        b.ex += spd * 0.5 * b.enemyHDir;
        if (b.ex > BW - 50 || b.ex < BW * 0.4) b.enemyHDir *= -1;
    } else if (mt === 'fly') {
        // Fast back-and-forth with vertical weaving
        if (!b.flyDirX) b.flyDirX = -1;
        if (!b.flyDirY) b.flyDirY = 1;
        b.ex += spd * 1.2 * b.flyDirX;
        b.ey += spd * 0.6 * b.flyDirY;
        if (b.ex > BW - 50 || b.ex < BW * 0.35) b.flyDirX *= -1;
        if (b.ey > eGroundBot || b.ey < eGroundTop) b.flyDirY *= -1;
        // Randomly change vertical direction
        if (Math.random() < 0.01) b.flyDirY *= -1;
    } else if (mt === 'slow') {
        b.ey += spd * 0.3 * b.enemyDir;
        if (b.ey > eGroundBot || b.ey < eGroundTop) b.enemyDir *= -1;
    }

    // Attack timer
    b.enemyAttackTimer--;
    const atkType = enemy.attackType || 'fireball';
    const atkDmg = Math.max(1, enemy.attack - state.defense);
    const elColor = ELEMENTS[enemy.element] ? ELEMENTS[enemy.element].color : '#e94560';

    if (b.enemyAttackTimer <= 0 && !b.enemyCharging) {
        // Charge attack (all types can charge occasionally)
        if (enemy.attack >= 12 && Math.random() < 0.25 && mt !== 'slow') {
            b.enemyCharging = true;
            b.enemyChargeX = b.ex;
        } else if (atkType === 'fireball') {
            b.enemyProjectiles.push({
                x: b.ex - 20, y: b.ey, vx: -(3.5 + enemy.attack * 0.12), vy: 0,
                damage: atkDmg, color: elColor, size: 6, life: 150, type: 'fireball'
            });
        } else if (atkType === 'icebeam') {
            // Solid beam - long thin projectile that moves fast
            b.enemyProjectiles.push({
                x: b.ex - 20, y: b.ey, vx: -8, vy: 0,
                damage: atkDmg, color: '#5dade2', size: 3, life: 80, type: 'icebeam',
                beamLen: 40
            });
        } else if (atkType === 'electric') {
            // Charge up then zap everything nearby
            if (!b.electricCharging) {
                b.electricCharging = true;
                b.electricTimer = 45;
            }
        } else if (atkType === 'shadow') {
            // Homing projectile that tracks the player
            b.enemyProjectiles.push({
                x: b.ex - 20, y: b.ey, vx: -2, vy: 0,
                damage: atkDmg, color: '#8040c0', size: 5, life: 200, type: 'shadow',
                targetX: b.px, targetY: b.py
            });
        } else if (atkType === 'spread') {
            // 3-5 projectiles in a fan
            const count = 3 + Math.floor(enemy.attack / 8);
            for (let s = 0; s < count; s++) {
                const angle = -0.4 + (s / (count - 1)) * 0.8;
                b.enemyProjectiles.push({
                    x: b.ex - 16, y: b.ey,
                    vx: -(3 + enemy.attack * 0.1) * Math.cos(angle),
                    vy: -(3 + enemy.attack * 0.1) * Math.sin(angle),
                    damage: Math.max(1, Math.floor(atkDmg * 0.7)),
                    color: elColor, size: 4, life: 120, type: 'fireball'
                });
            }
        } else if (atkType === 'bomb') {
            // Arcing projectile that explodes on landing
            b.enemyProjectiles.push({
                x: b.ex - 16, y: b.ey, vx: -2.5, vy: -4,
                damage: atkDmg, color: '#a06020', size: 7, life: 120, type: 'bomb',
                gravity: 0.08
            });
        } else if (atkType === 'laser') {
            // Instant beam across the screen at enemy's Y
            b.enemyProjectiles.push({
                x: b.ex, y: b.ey, vx: 0, vy: 0,
                damage: Math.floor(atkDmg * 1.3), color: elColor, size: 4, life: 20, type: 'laser',
                laserWarning: 15
            });
        } else if (atkType === 'bite') {
            // Lunge at player - charge attack but always
            b.enemyCharging = true;
            b.enemyChargeX = b.ex;
        }
        b.enemyAttackTimer = 40 + Math.floor(Math.random() * 50) - Math.floor(enemy.attack * 0.5);
        if (b.enemyAttackTimer < 20) b.enemyAttackTimer = 20;
    }

    // Electric pulse attack (delayed)
    if (b.electricCharging) {
        b.electricTimer--;
        if (b.electricTimer <= 0) {
            b.electricCharging = false;
            // Zap: damage player if within range
            const dist = Math.sqrt((b.ex - b.px) ** 2 + (b.ey - b.py) ** 2);
            if (dist < 150) {
                const rawDmg2 = b.blocking ? Math.max(1, Math.floor(atkDmg * 0.3)) : atkDmg;
                const dmg2 = applyDamageReduction(rawDmg2);
                b.playerHp = Math.max(0, b.playerHp - dmg2);
                b.iframes = 20;
                playSound('hurt');
                b.damageNums.push({ x: b.px, y: b.py - 25, text: `-${dmg2}`, color: '#f0e040', life: 40 });
            }
            // Visual: add electric particles
            for (let i = 0; i < 12; i++) {
                b.particles.push({
                    x: b.ex + (Math.random() - 0.5) * 100,
                    y: b.ey + (Math.random() - 0.5) * 80,
                    vx: (Math.random() - 0.5) * 8, vy: (Math.random() - 0.5) * 6,
                    color: '#f0e040', life: 15, size: 3
                });
            }
            playSound('hit');
        }
    }

    // Charge attack
    if (b.enemyCharging) {
        b.ex -= 6;
        if (b.ex < 60) {
            // Reset
            b.enemyCharging = false;
            b.ex = b.enemyChargeX;
            b.enemyAttackTimer = 60;
        }
        // Hit player while charging
        if (Math.abs(b.ex - b.px) < 35 && Math.abs(b.ey - b.py) < 30 && b.iframes <= 0) {
            const rawDmg = b.blocking ? Math.max(1, Math.floor(state.currentEnemy.attack * 0.3)) : Math.max(1, state.currentEnemy.attack - state.defense);
            const dmg = applyDamageReduction(rawDmg);
            b.playerHp = Math.max(0, b.playerHp - dmg);
            b.iframes = 30;
            if (b.blocking) {
                playSound('block');
                b.damageNums.push({ x: b.px, y: b.py - 25, text: `BLOCKED -${dmg}`, color: '#5dade2', life: 40 });
            } else {
                playSound('hurt');
                b.damageNums.push({ x: b.px, y: b.py - 25, text: `-${dmg}`, color: '#e94560', life: 40 });
            }
            b.particles.push(...createHitParticles(b.px + 20, b.py, '#e94560'));
            b.enemyCharging = false;
            b.ex = b.enemyChargeX;
            b.enemyAttackTimer = 40;
            if (b.playerHp <= 0) { endBattle(false); return; }
        }
    }

    // --- Enemy projectiles ---
    for (let i = b.enemyProjectiles.length - 1; i >= 0; i--) {
        const p = b.enemyProjectiles[i];

        // Type-specific movement
        if (p.type === 'shadow' && p.life > 50) {
            // Homing: steer toward player
            const dx = b.px - p.x, dy = b.py - p.y;
            const dist = Math.sqrt(dx * dx + dy * dy) || 1;
            p.vx += (dx / dist) * 0.15;
            p.vy += (dy / dist) * 0.15;
            const spd = Math.sqrt(p.vx * p.vx + p.vy * p.vy);
            if (spd > 4) { p.vx *= 4 / spd; p.vy *= 4 / spd; }
        }
        if (p.type === 'bomb' && p.gravity) {
            p.vy += p.gravity; // arc downward
            if (p.y > BH - 20) {
                // Explode on landing
                for (let s = 0; s < 8; s++) {
                    b.particles.push({ x: p.x, y: p.y, vx: (Math.random()-0.5)*6, vy: -Math.random()*4,
                        color: p.color, life: 20, size: 4 });
                }
                // Damage if near
                if (Math.abs(p.x - b.px) < 50 && Math.abs(p.y - b.py) < 50 && b.iframes <= 0) {
                    let dmg = p.damage;
                    if (b.blocking) dmg = Math.max(1, Math.floor(dmg * 0.3));
                    dmg = applyDamageReduction(dmg);
                    b.playerHp = Math.max(0, b.playerHp - dmg);
                    b.iframes = 20;
                    playSound('hurt');
                    b.damageNums.push({ x: b.px, y: b.py - 25, text: `-${dmg}`, color: '#e94560', life: 40 });
                    if (b.playerHp <= 0) { endBattle(false); return; }
                }
                playSound('hit');
                b.enemyProjectiles.splice(i, 1);
                continue;
            }
        }
        if (p.type === 'laser') {
            // Laser: warning phase then instant damage across Y band
            if (p.laserWarning > 0) {
                p.laserWarning--;
            } else if (p.life > 0 && !p.laserFired) {
                p.laserFired = true;
                // Check if player is in the laser Y band
                if (Math.abs(p.y - b.py) < 20 && b.iframes <= 0) {
                    let dmg = p.damage;
                    if (b.blocking) dmg = Math.max(1, Math.floor(dmg * 0.3));
                    dmg = applyDamageReduction(dmg);
                    b.playerHp = Math.max(0, b.playerHp - dmg);
                    b.iframes = 25;
                    playSound('hurt');
                    b.damageNums.push({ x: b.px, y: b.py - 25, text: `-${dmg}`, color: p.color, life: 40 });
                    if (b.playerHp <= 0) { endBattle(false); return; }
                }
            }
            p.life--;
            if (p.life <= 0) b.enemyProjectiles.splice(i, 1);
            continue;
        }

        p.x += p.vx; p.y += p.vy; p.life--;

        // Hit detection (for non-laser/bomb types)
        const hitRange = p.type === 'icebeam' ? 25 : 20;
        if (Math.abs(p.x - b.px) < hitRange && Math.abs(p.y - b.py) < 20 && b.iframes <= 0) {
            let dmg = p.damage;
            if (b.blocking) dmg = Math.max(1, Math.floor(dmg * 0.3));
            dmg = applyDamageReduction(dmg);
            b.playerHp = Math.max(0, b.playerHp - dmg);
            b.iframes = 20;
            if (b.blocking) {
                playSound('block');
                b.damageNums.push({ x: b.px, y: b.py - 25, text: `BLOCKED -${dmg}`, color: '#5dade2', life: 40 });
            } else {
                playSound('hurt');
                b.damageNums.push({ x: b.px, y: b.py - 25, text: `-${dmg}`, color: '#e94560', life: 40 });
            }
            b.particles.push(...createHitParticles(b.px, b.py, p.color));
            b.enemyProjectiles.splice(i, 1);
            if (b.playerHp <= 0) { endBattle(false); return; }
            continue;
        }
        if (p.x < -30 || p.x > BW + 30 || p.y < -30 || p.y > BH + 30 || p.life <= 0) b.enemyProjectiles.splice(i, 1);
    }

    // iframes countdown
    if (b.iframes > 0) b.iframes--;

    // Particles update
    for (let i = b.particles.length - 1; i >= 0; i--) {
        const p = b.particles[i];
        p.x += p.vx; p.y += p.vy; p.life--;
        if (p.life <= 0) b.particles.splice(i, 1);
    }

    // Damage numbers
    for (let i = b.damageNums.length - 1; i >= 0; i--) {
        const d = b.damageNums[i];
        d.y -= 0.8; d.life--;
        if (d.life <= 0) b.damageNums.splice(i, 1);
    }
}

function createHitParticles(x, y, color) {
    const ps = [];
    for (let i = 0; i < 8; i++) {
        ps.push({
            x, y,
            vx: -3 + Math.random() * 6,
            vy: -3 + Math.random() * 6,
            color, life: 15 + Math.floor(Math.random() * 10),
            size: 2 + Math.random() * 3
        });
    }
    return ps;
}

function drawBattleBackground(c) {
    const loc = state.location;
    const f = battle.frame;

    const templeFloor = loc.startsWith('temple_') ? parseInt(loc.split('_')[1]) : 0;
    const highTemple = templeFloor >= 5; // floors 5-7 have sky views

    if (loc === 'cave' || (loc.startsWith('temple_') && !highTemple)) {
        // --- CAVE / LOWER TEMPLE ---
        for (let y = 0; y < BH * 0.55; y++) {
            const t = y / (BH * 0.55);
            c.fillStyle = `rgb(${Math.floor(6 + t * 12)},${Math.floor(6 + t * 10)},${Math.floor(16 + t * 20)})`;
            c.fillRect(0, y, BW, 1);
        }
        for (let y = Math.floor(BH * 0.55); y < BH; y++) {
            const t = (y - BH * 0.55) / (BH * 0.45);
            c.fillStyle = `rgb(${Math.floor(28 + t * 8)},${Math.floor(24 + t * 6)},${Math.floor(38 + t * 10)})`;
            c.fillRect(0, y, BW, 1);
        }
        for (let gx = 0; gx < BW; gx += 20) {
            c.fillStyle = 'rgba(60,50,80,0.3)';
            c.fillRect(gx, BH * 0.55 + Math.sin(gx * 0.1) * 4, 18, 3);
        }
        for (let i = 0; i < 8; i++) {
            const sx = i * 80 + 30 + Math.sin(i * 2.3) * 20;
            const sh = 30 + Math.sin(i * 1.7) * 20;
            c.fillStyle = '#1a1830'; c.fillRect(sx - 4, 0, 8, sh); c.fillRect(sx - 6, 0, 12, sh * 0.6);
            c.fillStyle = '#242040'; c.fillRect(sx - 2, 0, 4, sh);
            if (Math.sin(f * 0.02 + i) > 0.8) { c.fillStyle = 'rgba(100,140,200,0.4)'; c.fillRect(sx - 1, sh + Math.sin(f * 0.05 + i) * 10, 2, 4); }
        }
        for (let i = 0; i < 6; i++) {
            const sx = i * 100 + 50 + Math.sin(i * 3.1) * 30, sh = 15 + Math.sin(i * 2.1) * 10;
            c.fillStyle = '#222040'; c.fillRect(sx - 5, BH - sh, 10, sh); c.fillRect(sx - 3, BH - sh - 4, 6, sh + 4);
            c.fillStyle = '#2a2848'; c.fillRect(sx - 2, BH - sh, 4, sh);
        }
        for (let i = 0; i < 5; i++) {
            const cx2 = i * 130 + 40, cy2 = 40 + Math.sin(i * 1.5) * 20;
            const glow = Math.sin(f * 0.04 + i * 2) * 0.15 + 0.25;
            c.fillStyle = `rgba(120,80,200,${glow})`; c.beginPath(); c.arc(cx2, cy2, 14, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#8060c0'; c.fillRect(cx2 - 4, cy2 - 8, 8, 14);
            c.fillStyle = '#a080e0'; c.fillRect(cx2 - 2, cy2 - 6, 4, 10);
        }
        for (let y = 0; y < BH; y += 4) {
            const lw = 35 + Math.sin(y * 0.08) * 10, rw = 35 + Math.sin(y * 0.08 + 2) * 10;
            const shade = 18 + Math.sin(y * 0.12) * 4;
            c.fillStyle = `rgb(${shade+4},${shade+2},${shade+10})`;
            c.fillRect(0, y, lw, 4); c.fillRect(BW - rw, y, rw, 4);
        }
    } else if (highTemple) {
        // --- HIGH TEMPLE (floors 5-7) - Sky views through windows ---
        const isTop = templeFloor >= 7;
        const isSunset = templeFloor === 6;

        // Sky gradient (evening/sunset for higher floors)
        for (let y = 0; y < BH * 0.55; y++) {
            const t = y / (BH * 0.55);
            let r, g, b2;
            if (isTop) {
                // Night sky with stars
                r = Math.floor(8 + t * 10); g = Math.floor(6 + t * 12); b2 = Math.floor(20 + t * 30);
            } else if (isSunset) {
                // Orange/purple sunset
                r = Math.floor(60 + t * 80); g = Math.floor(20 + t * 40); b2 = Math.floor(40 + t * 50);
            } else {
                // Evening blue-green
                r = Math.floor(15 + t * 30); g = Math.floor(25 + t * 45); b2 = Math.floor(50 + t * 60);
            }
            c.fillStyle = `rgb(${r},${g},${b2})`;
            c.fillRect(0, y, BW, 1);
        }

        // Stars (on top floor)
        if (isTop) {
            for (let i = 0; i < 25; i++) {
                const sx = (i * 47 + 13) % BW, sy = (i * 29 + 7) % Math.floor(BH * 0.45);
                const tw = Math.sin(f * 0.04 + i) * 0.3 + 0.6;
                const br = Math.floor(tw * 220);
                c.fillStyle = `rgb(${br},${br},${Math.min(255, br + 30)})`;
                c.fillRect(sx, sy, 2, 2);
            }
        }

        // Sunset clouds (floor 6)
        if (isSunset) {
            for (let i = 0; i < 4; i++) {
                const cx3 = (f * 0.15 + i * 160) % (BW + 100) - 50;
                const cy3 = 30 + i * 25 + Math.sin(i * 2) * 10;
                c.fillStyle = `rgba(200,100,60,${0.15 + Math.sin(f * 0.01 + i) * 0.05})`;
                c.fillRect(cx3, cy3, 80, 12);
                c.fillStyle = `rgba(220,140,80,${0.1})`;
                c.fillRect(cx3 + 10, cy3 - 4, 60, 8);
            }
        }

        // Distant mountains/landscape
        for (let layer = 0; layer < 3; layer++) {
            const mBase = BH * 0.35 + layer * 20;
            c.fillStyle = isTop ? `rgb(${10 + layer * 5},${14 + layer * 6},${24 + layer * 8})` :
                           isSunset ? `rgb(${30 + layer * 10},${15 + layer * 8},${20 + layer * 6})` :
                           `rgb(${15 + layer * 8},${25 + layer * 10},${12 + layer * 6})`;
            c.beginPath(); c.moveTo(0, BH * 0.55);
            for (let x = 0; x <= BW; x += 8) {
                c.lineTo(x, mBase + Math.sin(x * 0.015 + layer * 2) * 20 + Math.sin(x * 0.04 + layer) * 8);
            }
            c.lineTo(BW, BH * 0.55); c.closePath(); c.fill();
        }

        // Green land at horizon
        if (!isTop) {
            c.fillStyle = isSunset ? '#2a3a18' : '#1a3a15';
            c.fillRect(0, BH * 0.48, BW, BH * 0.07);
            // Tiny trees on horizon
            for (let i = 0; i < 20; i++) {
                const tx = i * 30 + 10;
                c.fillStyle = isSunset ? '#1a2a10' : '#103010';
                c.fillRect(tx, BH * 0.46, 6, 10);
                c.fillRect(tx - 2, BH * 0.44, 10, 8);
            }
        }

        // Stone floor
        for (let y = Math.floor(BH * 0.55); y < BH; y++) {
            const t = (y - BH * 0.55) / (BH * 0.45);
            c.fillStyle = `rgb(${Math.floor(35 + t * 8)},${Math.floor(30 + t * 6)},${Math.floor(48 + t * 10)})`;
            c.fillRect(0, y, BW, 1);
        }
        for (let gx = 0; gx < BW; gx += 20) {
            c.fillStyle = 'rgba(60,50,80,0.3)';
            c.fillRect(gx, BH * 0.55 + Math.sin(gx * 0.1) * 3, 18, 3);
        }

        // Pillars framing the view
        for (const px2 of [30, BW - 50]) {
            c.fillStyle = '#3a3060'; c.fillRect(px2, 0, 20, BH * 0.55);
            c.fillStyle = '#4a4070'; c.fillRect(px2 + 4, 0, 12, BH * 0.55);
            c.fillStyle = '#5a5088'; c.fillRect(px2 + 7, 0, 6, BH * 0.55);
            // Capital
            c.fillStyle = '#3a3060'; c.fillRect(px2 - 4, 0, 28, 12);
            c.fillRect(px2 - 4, BH * 0.55 - 8, 28, 8);
        }

        // Arched window frame at top
        c.fillStyle = '#2a2050';
        c.fillRect(50, 0, BW - 100, 8);
        c.fillRect(50, BH * 0.55 - 4, BW - 100, 4);

        // Torches on pillars
        for (const tx of [38, BW - 42]) {
            c.fillStyle = '#5a3a10'; c.fillRect(tx, BH * 0.35, 4, 12);
            const fh = 6 + Math.sin(f * 0.15 + tx) * 3;
            c.fillStyle = `rgb(${220 + Math.floor(Math.sin(f * 0.2 + tx) * 25)},${120 + Math.floor(Math.sin(f * 0.15 + tx) * 30)},30)`;
            c.fillRect(tx - 1, BH * 0.35 - fh, 6, fh);
            c.fillStyle = `rgba(255,150,50,${0.04 + Math.sin(f * 0.1 + tx) * 0.02})`;
            c.beginPath(); c.arc(tx + 2, BH * 0.35, 25, 0, Math.PI * 2); c.fill();
        }
    } else if (loc === 'forest') {
        // --- FOREST ENVIRONMENT (rich, detailed) ---
        // Dappled sky through canopy
        for (let y2 = 0; y2 < BH * 0.5; y2++) {
            const t = y2 / (BH * 0.5);
            const r = Math.floor(15 + t * 25 + Math.sin(y2 * 0.1) * 4);
            const g = Math.floor(30 + t * 45 + Math.sin(y2 * 0.08) * 5);
            const b2 = Math.floor(10 + t * 20);
            c.fillStyle = `rgb(${r},${g},${b2})`;
            c.fillRect(0, y2, BW, 1);
        }

        // Light rays filtering through canopy
        for (let i = 0; i < 4; i++) {
            const rx = 80 + i * 150 + Math.sin(i * 2.5) * 30;
            const sway = Math.sin(f * 0.008 + i) * 8;
            c.fillStyle = `rgba(180,200,80,${0.03 + Math.sin(f * 0.01 + i) * 0.01})`;
            c.beginPath();
            c.moveTo(rx + sway - 8, 0);
            c.lineTo(rx + sway + 8, 0);
            c.lineTo(rx + sway + 30, BH * 0.55);
            c.lineTo(rx + sway - 10, BH * 0.55);
            c.closePath();
            c.fill();
        }

        // Far background trees (dark, distant)
        for (let i = 0; i < 12; i++) {
            const tx = i * 52 + 5 + Math.sin(i * 3.1) * 10;
            const th = 80 + Math.sin(i * 1.7) * 25;
            // Trunk
            c.fillStyle = '#1a2a10';
            c.fillRect(tx + 6, BH * 0.5 - th * 0.35, 5, th * 0.35);
            // Foliage (layered, dark)
            c.fillStyle = '#0e2008';
            c.fillRect(tx - 6, BH * 0.5 - th, 28, th * 0.55);
            c.fillStyle = '#122a0c';
            c.fillRect(tx - 2, BH * 0.5 - th + 6, 20, th * 0.4);
        }

        // Mid-ground trees (more detail)
        for (let i = 0; i < 6; i++) {
            const tx = i * 105 + 20 + Math.sin(i * 2.3) * 20;
            const th = 100 + Math.sin(i * 1.2) * 20;
            const trunkW = 10 + (i % 2) * 4;
            // Trunk with bark texture
            c.fillStyle = '#3a2810';
            c.fillRect(tx + 8, BH * 0.5 - th * 0.4, trunkW, th * 0.4 + 10);
            c.fillStyle = '#4a3818';
            c.fillRect(tx + 10, BH * 0.5 - th * 0.4, trunkW - 4, th * 0.4 + 10);
            // Bark lines
            c.fillStyle = '#2e2010';
            for (let by = 0; by < th * 0.4; by += 8) {
                c.fillRect(tx + 9, BH * 0.5 - th * 0.4 + by, trunkW - 2, 2);
            }
            // Knot
            if (i % 2 === 0) {
                c.fillStyle = '#2a1808';
                c.fillRect(tx + 12, BH * 0.5 - th * 0.2, 5, 5);
                c.fillStyle = '#3a2810';
                c.fillRect(tx + 13, BH * 0.5 - th * 0.2 + 1, 3, 3);
            }
            // Roots
            c.fillStyle = '#3a2810';
            c.fillRect(tx + 4, BH * 0.5 + 4, 8, 4);
            c.fillRect(tx + trunkW + 6, BH * 0.5 + 2, 8, 4);
            // Foliage (5 layers, dark to light)
            c.fillStyle = '#0c2808';
            c.fillRect(tx - 14, BH * 0.5 - th + 10, 48, th * 0.35);
            c.fillStyle = '#143810';
            c.fillRect(tx - 10, BH * 0.5 - th + 4, 40, th * 0.3);
            c.fillStyle = '#1c4818';
            c.fillRect(tx - 6, BH * 0.5 - th, 32, th * 0.25);
            c.fillStyle = '#245820';
            c.fillRect(tx, BH * 0.5 - th - 4, 20, th * 0.18);
            // Leaf highlights
            c.fillStyle = '#30682a';
            c.fillRect(tx - 4, BH * 0.5 - th + 6, 6, 5);
            c.fillRect(tx + 14, BH * 0.5 - th + 12, 8, 4);
            c.fillRect(tx + 6, BH * 0.5 - th + 20, 5, 4);
            // Branches poking out
            c.fillStyle = '#3a2810';
            c.fillRect(tx - 10, BH * 0.5 - th * 0.5, 12, 3);
            c.fillRect(tx + trunkW + 4, BH * 0.5 - th * 0.45, 10, 3);
        }

        // Ground (rich multi-shade)
        for (let y2 = Math.floor(BH * 0.5); y2 < BH; y2++) {
            const t = (y2 - BH * 0.5) / (BH * 0.5);
            c.fillStyle = `rgb(${Math.floor(30 + t * 12)},${Math.floor(60 + t * 15)},${Math.floor(24 + t * 8)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Ground texture
        for (let gx = 0; gx < BW; gx += 10) {
            const shade = Math.sin(gx * 0.3) * 5;
            c.fillStyle = `rgb(${28 + shade},${55 + shade},${22 + shade})`;
            c.fillRect(gx, BH * 0.5, 8, 3);
        }
        // Fallen leaves
        for (let i = 0; i < 8; i++) {
            const lx = (i * 73 + 20) % BW;
            const ly = BH * 0.55 + (i * 37) % Math.floor(BH * 0.35);
            c.fillStyle = ['#6a4a10', '#8a6020', '#5a6a20', '#7a5a18'][i % 4];
            c.fillRect(lx, ly, 4, 3);
        }
        // Mushrooms
        c.fillStyle = '#a03020'; c.fillRect(50, BH * 0.55, 8, 5);
        c.fillStyle = '#c04030'; c.fillRect(51, BH * 0.53, 6, 4);
        c.fillStyle = '#fff'; c.fillRect(53, BH * 0.54, 2, 2);
        c.fillStyle = '#5a3a18'; c.fillRect(53, BH * 0.55 + 4, 3, 5);

        c.fillStyle = '#a03020'; c.fillRect(420, BH * 0.58, 6, 4);
        c.fillStyle = '#c04030'; c.fillRect(421, BH * 0.56, 4, 3);
        c.fillStyle = '#fff'; c.fillRect(422, BH * 0.57, 2, 1);
        c.fillStyle = '#5a3a18'; c.fillRect(422, BH * 0.58 + 3, 2, 4);

        // Grass tufts (denser, varied)
        for (let gx = 6; gx < BW; gx += 12) {
            const sway = Math.sin(f * 0.02 + gx * 0.1) * 2;
            const shade = (gx * 3) % 20;
            c.fillStyle = `rgb(${20 + shade},${50 + shade},${18 + shade})`;
            c.fillRect(gx + sway, BH * 0.5 - 5, 2, 7);
            c.fillRect(gx + 3 + sway, BH * 0.5 - 7, 2, 9);
            c.fillRect(gx + 6 - sway, BH * 0.5 - 4, 2, 6);
        }
        // Flowers on ground
        for (let i = 0; i < 5; i++) {
            const fx2 = 100 + i * 110;
            const fy2 = BH * 0.56 + (i * 23) % 30;
            c.fillStyle = '#1e5020'; c.fillRect(fx2 + 1, fy2 + 3, 1, 4);
            c.fillStyle = ['#e84393', '#ffd93d', '#6c5ce7', '#ff6b6b', '#4ecdc4'][i];
            c.fillRect(fx2, fy2, 3, 3);
            c.fillStyle = '#ffd040'; c.fillRect(fx2 + 1, fy2 + 1, 1, 1);
        }
        // Fireflies (animated)
        for (let i = 0; i < 5; i++) {
            const ffx = 80 + i * 120 + Math.sin(f * 0.015 + i * 2) * 20;
            const ffy = BH * 0.3 + Math.sin(f * 0.02 + i * 3) * 30;
            const ffBright = Math.sin(f * 0.06 + i * 1.5) * 0.3 + 0.3;
            c.fillStyle = `rgba(200,230,80,${ffBright})`;
            c.fillRect(ffx, ffy, 2, 2);
            c.fillStyle = `rgba(200,230,80,${ffBright * 0.3})`;
            c.beginPath(); c.arc(ffx + 1, ffy + 1, 4, 0, Math.PI * 2); c.fill();
        }
    } else if (loc === 'mountains' || loc.startsWith('peak_')) {
        // --- MOUNTAIN ENVIRONMENT ---
        // Pale blue sky
        for (let y2 = 0; y2 < BH * 0.35; y2++) {
            const t = y2 / (BH * 0.35);
            c.fillStyle = `rgb(${Math.floor(140 + t * 40)},${Math.floor(170 + t * 40)},${Math.floor(210 + t * 20)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Distant mountain range
        for (let layer = 0; layer < 3; layer++) {
            const mBase = BH * 0.25 + layer * 25;
            const shade = 60 + layer * 20;
            c.fillStyle = `rgb(${shade},${shade - 2},${shade - 8})`;
            c.beginPath(); c.moveTo(0, BH * 0.55);
            for (let x2 = 0; x2 <= BW; x2 += 6) {
                c.lineTo(x2, mBase + Math.sin(x2 * 0.012 + layer * 1.5) * 30 + Math.sin(x2 * 0.035 + layer) * 12);
            }
            c.lineTo(BW, BH * 0.55); c.closePath(); c.fill();
            // Snow on peaks
            if (layer < 2) {
                c.fillStyle = `rgba(220,230,240,${0.5 - layer * 0.15})`;
                c.beginPath(); c.moveTo(0, BH * 0.55);
                for (let x2 = 0; x2 <= BW; x2 += 6) {
                    const peak = mBase + Math.sin(x2 * 0.012 + layer * 1.5) * 30 + Math.sin(x2 * 0.035 + layer) * 12;
                    c.lineTo(x2, peak + 8);
                }
                c.lineTo(BW, BH * 0.55); c.closePath(); c.fill();
            }
        }
        // Rocky ground
        for (let y2 = Math.floor(BH * 0.55); y2 < BH; y2++) {
            const t = (y2 - BH * 0.55) / (BH * 0.45);
            c.fillStyle = `rgb(${Math.floor(80 + t * 15)},${Math.floor(76 + t * 12)},${Math.floor(65 + t * 10)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Ground texture (rocky)
        for (let gx = 0; gx < BW; gx += 16) {
            c.fillStyle = '#5a5a4a'; c.fillRect(gx, BH * 0.55, 12, 3);
            c.fillStyle = '#6a6a58'; c.fillRect(gx + 5, BH * 0.57, 8, 2);
        }
        // Scattered rocks
        for (let i = 0; i < 6; i++) {
            const rx = (i * 97 + 30) % BW;
            const ry = BH * 0.6 + (i * 43) % Math.floor(BH * 0.25);
            c.fillStyle = '#5a5850'; c.fillRect(rx, ry, 12, 8);
            c.fillStyle = '#6a6860'; c.fillRect(rx + 2, ry, 8, 6);
        }
        // Pine tree silhouettes
        for (const px2 of [40, 180, 350, 500]) {
            c.fillStyle = '#3a2810'; c.fillRect(px2 + 4, BH * 0.38, 4, BH * 0.17);
            c.fillStyle = '#1a4020';
            c.fillRect(px2 - 4, BH * 0.32, 20, 8);
            c.fillRect(px2 - 2, BH * 0.28, 16, 6);
            c.fillRect(px2, BH * 0.25, 12, 5);
        }
        // Clouds
        for (let i = 0; i < 2; i++) {
            const cx3 = (f * 0.08 + i * 300) % (BW + 80) - 40;
            c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(cx3, 15 + i * 20, 50, 8);
            c.fillStyle = 'rgba(255,255,255,0.25)'; c.fillRect(cx3 + 8, 10 + i * 20, 34, 6);
        }
        // Snow particles
        for (let i = 0; i < 8; i++) {
            const sx = (f * 0.3 + i * 73) % BW;
            const sy = (f * 0.5 + i * 51) % (BH * 0.55);
            c.fillStyle = 'rgba(220,230,240,0.6)';
            c.fillRect(sx, sy, 2, 2);
        }
    } else if (loc === 'beach') {
        // --- BEACH ENVIRONMENT ---
        // Sky gradient (bright blue)
        for (let y2 = 0; y2 < BH * 0.35; y2++) {
            const t = y2 / (BH * 0.35);
            c.fillStyle = `rgb(${Math.floor(80 + t * 60)},${Math.floor(160 + t * 50)},${Math.floor(220 + t * 20)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Clouds
        for (let i = 0; i < 3; i++) {
            const cx3 = (f * 0.1 + i * 200) % (BW + 100) - 50;
            const cy3 = 20 + i * 18;
            c.fillStyle = 'rgba(255,255,255,0.6)'; c.fillRect(cx3, cy3, 60, 10);
            c.fillStyle = 'rgba(255,255,255,0.4)'; c.fillRect(cx3 + 10, cy3 - 5, 40, 8);
            c.fillRect(cx3 + 5, cy3 + 8, 50, 6);
        }
        // Ocean
        for (let y2 = Math.floor(BH * 0.35); y2 < Math.floor(BH * 0.55); y2++) {
            const t = (y2 - BH * 0.35) / (BH * 0.2);
            const wave = Math.sin(y2 * 0.15 + f * 0.03) * 3;
            c.fillStyle = `rgb(${Math.floor(20 + t * 20 + wave)},${Math.floor(80 + t * 40 + wave)},${Math.floor(140 + t * 40)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Wave crests
        for (let i = 0; i < 5; i++) {
            const wy = BH * 0.4 + i * 8;
            const wx = Math.sin(f * 0.02 + i * 1.5) * 15;
            c.fillStyle = 'rgba(200,230,255,0.2)';
            c.fillRect(wx + i * 120, wy, 40, 2);
        }
        // Shore foam line
        const foam = BH * 0.55;
        for (let fx2 = 0; fx2 < BW; fx2 += 6) {
            const fwy = Math.sin(fx2 * 0.1 + f * 0.04) * 3;
            c.fillStyle = 'rgba(220,240,255,0.7)'; c.fillRect(fx2, foam - 4 + fwy, 5, 3);
            c.fillStyle = 'rgba(200,230,255,0.4)'; c.fillRect(fx2 + 2, foam - 7 + fwy, 3, 2);
        }
        // Sandy ground
        for (let y2 = Math.floor(BH * 0.55); y2 < BH; y2++) {
            const t = (y2 - BH * 0.55) / (BH * 0.45);
            c.fillStyle = `rgb(${Math.floor(220 - t * 15)},${Math.floor(195 - t * 15)},${Math.floor(140 - t * 10)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Sand texture
        for (let gx = 0; gx < BW; gx += 14) {
            c.fillStyle = '#c8a860'; c.fillRect(gx, BH * 0.55 + 2, 10, 2);
        }
        // Beach items: shells, starfish
        c.fillStyle = '#f0c8a0'; c.fillRect(100, BH * 0.65, 5, 4);
        c.fillStyle = '#e8a878'; c.fillRect(350, BH * 0.7, 4, 4);
        c.fillStyle = '#f08050'; c.fillRect(450, BH * 0.62, 5, 5); // starfish
        c.fillRect(448, BH * 0.64, 2, 2); c.fillRect(456, BH * 0.64, 2, 2);
        // Palm tree silhouettes in background
        for (const px2 of [60, BW - 80]) {
            c.fillStyle = '#6a4a28'; c.fillRect(px2, BH * 0.3, 5, BH * 0.25);
            c.fillStyle = '#2a7030'; c.fillRect(px2 - 14, BH * 0.26, 20, 8);
            c.fillRect(px2 + 2, BH * 0.24, 18, 8);
            c.fillRect(px2 - 8, BH * 0.22, 14, 6);
        }
    } else if (loc === 'island') {
        // --- ISLAND TROPICAL ENVIRONMENT ---
        // Bright tropical sky
        for (let y2 = 0; y2 < BH * 0.3; y2++) {
            const t = y2 / (BH * 0.3);
            c.fillStyle = `rgb(${Math.floor(60 + t * 80)},${Math.floor(180 + t * 50)},${Math.floor(230 + t * 15)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Fluffy clouds
        for (let i = 0; i < 4; i++) {
            const cx3 = (f * 0.08 + i * 170) % (BW + 120) - 60;
            const cy3 = 15 + i * 15 + Math.sin(i * 2) * 5;
            c.fillStyle = 'rgba(255,255,255,0.7)'; c.fillRect(cx3, cy3, 70, 12);
            c.fillStyle = 'rgba(255,255,255,0.5)'; c.fillRect(cx3 + 8, cy3 - 6, 50, 10);
            c.fillRect(cx3 + 12, cy3 + 10, 45, 8);
        }
        // Distant ocean
        for (let y2 = Math.floor(BH * 0.3); y2 < Math.floor(BH * 0.45); y2++) {
            const t = (y2 - BH * 0.3) / (BH * 0.15);
            const wave = Math.sin(y2 * 0.12 + f * 0.025) * 3;
            c.fillStyle = `rgb(${Math.floor(30 + t * 20 + wave)},${Math.floor(120 + t * 30 + wave)},${Math.floor(180 + t * 30)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Wave crests on ocean
        for (let i = 0; i < 6; i++) {
            const wy = BH * 0.33 + i * 6;
            const wx = Math.sin(f * 0.015 + i * 1.8) * 20;
            c.fillStyle = 'rgba(200,235,255,0.25)';
            c.fillRect(wx + i * 100, wy, 35, 2);
        }
        // Sandy beach strip
        for (let y2 = Math.floor(BH * 0.45); y2 < Math.floor(BH * 0.55); y2++) {
            const t = (y2 - BH * 0.45) / (BH * 0.1);
            c.fillStyle = `rgb(${Math.floor(230 - t * 10)},${Math.floor(210 - t * 15)},${Math.floor(160 - t * 10)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Foam at shoreline
        for (let fx2 = 0; fx2 < BW; fx2 += 7) {
            const fwy = Math.sin(fx2 * 0.08 + f * 0.03) * 2;
            c.fillStyle = 'rgba(220,240,255,0.6)'; c.fillRect(fx2, BH * 0.45 - 2 + fwy, 5, 2);
        }
        // Grassy ground
        for (let y2 = Math.floor(BH * 0.55); y2 < BH; y2++) {
            const t = (y2 - BH * 0.55) / (BH * 0.45);
            c.fillStyle = `rgb(${Math.floor(40 + t * 15)},${Math.floor(100 - t * 15)},${Math.floor(35 + t * 10)})`;
            c.fillRect(0, y2, BW, 1);
        }
        // Grass texture
        for (let gx = 0; gx < BW; gx += 10) {
            c.fillStyle = '#2a7a30'; c.fillRect(gx, BH * 0.55, 8, 3);
        }
        // Palm trees (left and right)
        for (const px2 of [40, BW - 60]) {
            // Trunk (curved)
            c.fillStyle = '#7a5a30';
            for (let ty = 0; ty < 8; ty++) {
                const lean = Math.sin(ty * 0.3) * 3;
                c.fillRect(px2 + lean, BH * 0.25 + ty * 10, 6, 10);
            }
            c.fillStyle = '#8a6a38';
            for (let ty = 0; ty < 8; ty++) {
                const lean = Math.sin(ty * 0.3) * 3;
                c.fillRect(px2 + lean + 2, BH * 0.25 + ty * 10, 3, 10);
            }
            // Fronds (drooping leaves)
            c.fillStyle = '#1a6a20';
            c.fillRect(px2 - 20, BH * 0.22, 30, 6);
            c.fillRect(px2 + 4, BH * 0.20, 28, 6);
            c.fillRect(px2 - 14, BH * 0.18, 22, 5);
            c.fillStyle = '#2a8a30';
            c.fillRect(px2 - 16, BH * 0.24, 24, 4);
            c.fillRect(px2 + 8, BH * 0.22, 20, 4);
            // Coconuts
            c.fillStyle = '#6a4a20';
            c.fillRect(px2 + 2, BH * 0.24, 4, 4);
            c.fillRect(px2 - 2, BH * 0.26, 3, 3);
        }
        // Tiki torch (center background)
        c.fillStyle = '#5a3a10'; c.fillRect(BW / 2, BH * 0.38, 4, 20);
        const fh = 5 + Math.sin(f * 0.12) * 3;
        c.fillStyle = `rgb(${220 + Math.floor(Math.sin(f * 0.18) * 25)},${100 + Math.floor(Math.sin(f * 0.12) * 30)},20)`;
        c.fillRect(BW / 2 - 1, BH * 0.38 - fh, 6, fh);
        c.fillStyle = `rgba(255,140,40,${0.05 + Math.sin(f * 0.08) * 0.02})`;
        c.beginPath(); c.arc(BW / 2 + 2, BH * 0.38, 18, 0, Math.PI * 2); c.fill();
        // Seashells on sand
        c.fillStyle = '#f0d0a0'; c.fillRect(180, BH * 0.52, 4, 3);
        c.fillStyle = '#e8c090'; c.fillRect(380, BH * 0.50, 3, 3);
        c.fillStyle = '#f0b878'; c.fillRect(280, BH * 0.53, 4, 3);
        // Flowers on grass
        for (let i = 0; i < 4; i++) {
            const fx3 = 120 + i * 130;
            const fy3 = BH * 0.6 + (i * 19) % 25;
            c.fillStyle = '#1a6020'; c.fillRect(fx3 + 1, fy3 + 3, 1, 4);
            c.fillStyle = ['#ff6b6b', '#ffd93d', '#ff69b4', '#ff8c42'][i];
            c.fillRect(fx3, fy3, 4, 3);
        }
    } else {
        // --- DEFAULT / TOWN ---
        for (let y = 0; y < BH * 0.55; y++) {
            const t = y / (BH * 0.55);
            c.fillStyle = `rgb(${Math.floor(30 + t * 40)},${Math.floor(50 + t * 50)},${Math.floor(80 + t * 30)})`;
            c.fillRect(0, y, BW, 1);
        }
        c.fillStyle = '#4a7a40'; c.fillRect(0, BH * 0.55, BW, BH * 0.45);
        c.fillStyle = '#3a6a30';
        for (let gx = 0; gx < BW; gx += 12) c.fillRect(gx, BH * 0.55, 10, 3);
    }
}

// Pixel art helper: draw a filled rect with black outline
function px(c, x, y, w, h, color) {
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
}
function pxo(c, x, y, w, h, color) {
    // Outlined pixel block
    c.fillStyle = '#111';
    c.fillRect(x - 1, y - 1, w + 2, h + 2);
    c.fillStyle = color;
    c.fillRect(x, y, w, h);
}

// Sprite category lookup
function getEnemySpriteType(name) {
    const map = {
        'Glitch Goblin': 'goblin', 'Rune Beetle': 'goblin',
        'Paradox Bat': 'bat', 'Fang Bat': 'bat', 'Gloom Moth': 'bat', 'Wind Hawk': 'bat',
        'Fallacy Fox': 'fox', 'Shadow Lynx': 'fox',
        'Cave Slug': 'slime', 'Thorn Sprite': 'slime',
        'Crystal Spider': 'spider', 'Cinder Scorpion': 'spider',
        'Riddle Wraith': 'ghost', 'Shadow Negator': 'ghost', 'Ice Wraith': 'ghost', 'Void Walker': 'ghost', 'Null Entity': 'ghost', 'Ink Phantom': 'ghost',
        'Logic Lord': 'dragon', 'Prismatic Drake': 'dragon',
        'Moss Troll': 'golem', 'Stone Sentinel': 'golem', 'Page Golem': 'golem', 'Frost Construct': 'golem', 'Temple Guardian': 'golem',
        'Ember Wisp': 'fire', 'Magma Beast': 'fire', 'Lava Serpent': 'snake', 'Sand Serpent': 'snake',
        'Phase Jellyfish': 'jelly', 'Jellyfish Drift': 'jelly',
        'Tide Crab': 'spider', 'Coral Sprite': 'slime', 'Gull Phantom': 'bat', 'Shell Golem': 'golem',
        'Frost Wolf': 'fox', 'Boulder Beetle': 'golem', 'Peak Eagle': 'bat', 'Snow Wraith': 'ghost',
        'Iron Ram': 'ram', 'Crystal Yeti': 'golem',
        'Granite Hound': 'fox', 'Gale Hawk': 'bat', 'Rime Spider': 'spider', 'Blizzard Wraith': 'ghost',
        'Magma Mole': 'slime', 'Storm Condor': 'bat', 'Obsidian Golem': 'golem',
        'Titan Frostclaw': 'dragon',
        'Arch-Logician Zephyr': 'wizard',
        'Coconut Crab': 'spider', 'Reef Serpent': 'snake', 'Tropic Parrot': 'bat',
        'Lava Turtle': 'golem', 'Tiki Spirit': 'ghost', 'Storm Manta': 'jelly'
    };
    return map[name] || 'goblin';
}

// Create a small inline canvas element with a Zord sprite drawn on it
function createZordSpriteEl(name, element, size) {
    const s = size || 32;
    const canvas = document.createElement('canvas');
    canvas.width = s; canvas.height = s;
    canvas.style.cssText = `display:inline-block;vertical-align:middle;image-rendering:pixelated;width:${s}px;height:${s}px;`;
    const ctx = canvas.getContext('2d');
    const scale = s / 80; // drawBattleEnemy expects ~80px space
    ctx.save(); ctx.scale(scale, scale);
    drawBattleEnemy(ctx, 40, 42, { name, element }, 0);
    ctx.restore();
    return canvas;
}

// Return an HTML string with an inline data-URL image of the Zord sprite
function zordSpriteHTML(name, element, size) {
    const el = createZordSpriteEl(name, element, size || 32);
    return el.outerHTML;
}

function drawBattleEnemy(c, ex, ey, enemy, frame) {
    const eBob = Math.sin(frame * 0.06) * 5;
    const el = ELEMENTS[enemy.element] || { color: '#804040' };
    const elColor = el.color;

    const dk = elColor.replace(/[0-9a-f]{2}/gi, m => Math.max(0, parseInt(m, 16) - 40).toString(16).padStart(2, '0'));
    const lt = elColor.replace(/[0-9a-f]{2}/gi, m => Math.min(255, parseInt(m, 16) + 40).toString(16).padStart(2, '0'));
    const y = ey + eBob;
    const P = 3; // pixel scale

    // Shadow
    c.fillStyle = 'rgba(0,0,0,0.35)';
    c.beginPath(); c.ellipse(ex, ey + 42, 28, 7, 0, 0, Math.PI * 2); c.fill();

    const spriteType = getEnemySpriteType(enemy.name);

    if (spriteType === 'goblin') {
        // --- GOBLIN: pointy ears, hunched, big nose ---
        pxo(c, ex-12, y-8, 24, 28, elColor);       // body
        px(c, ex-8, y+2, 16, 14, lt);                // belly
        pxo(c, ex-10, y-22, 20, 16, elColor);        // head
        px(c, ex-8, y-18, 16, 10, lt);               // face
        // Ears
        pxo(c, ex-16, y-24, 6, 10, elColor); px(c, ex-14, y-22, 3, 6, lt);
        pxo(c, ex+10, y-24, 6, 10, elColor); px(c, ex+12, y-22, 3, 6, lt);
        // Eyes
        px(c, ex-6, y-16, 5, 4, '#fff'); px(c, ex+2, y-16, 5, 4, '#fff');
        px(c, ex-4, y-15, 3, 3, '#200'); px(c, ex+4, y-15, 3, 3, '#200');
        px(c, ex-4, y-16, 2, 1, '#fff'); px(c, ex+4, y-16, 2, 1, '#fff');
        // Nose
        px(c, ex-1, y-12, 4, 4, dk);
        // Mouth
        px(c, ex-5, y-7, 12, 3, '#1a0808');
        px(c, ex-3, y-7, 3, 2, '#fff'); px(c, ex+3, y-7, 3, 2, '#fff');
        // Arms
        pxo(c, ex-18, y-4, 8, 5, dk); pxo(c, ex+12, y-4, 8, 5, dk);
        // Legs
        const la = Math.sin(frame * 0.1) * 2;
        pxo(c, ex-8, y+20+la, 8, 10, dk); pxo(c, ex+2, y+20-la, 8, 10, dk);
        px(c, ex-10, y+28+la, 12, 3, dk); px(c, ex, y+28-la, 12, 3, dk);

    } else if (spriteType === 'bat') {
        // --- BAT: wide wings, small body, fangs, BITES when charging ---
        const biting = battle && battle.enemyCharging;
        const wingFlap = Math.sin(frame * 0.2) * (biting ? 6 : 12);
        const jawOpen = biting ? Math.abs(Math.sin(frame * 0.35)) * 6 : 0;
        // Wings
        pxo(c, ex-35-wingFlap, y-10, 24, 14, dk); px(c, ex-32-wingFlap, y-8, 18, 8, elColor);
        pxo(c, ex+12+wingFlap, y-10, 24, 14, dk); px(c, ex+14+wingFlap, y-8, 18, 8, elColor);
        // Wing tips
        px(c, ex-38-wingFlap, y-14, 6, 6, dk); px(c, ex+34+wingFlap, y-14, 6, 6, dk);
        // Body
        pxo(c, ex-10, y-6, 20, 18, elColor); px(c, ex-6, y-2, 12, 10, lt);
        // Head
        pxo(c, ex-8, y-16, 16, 12, elColor);
        // Ears
        px(c, ex-8, y-22, 4, 8, dk); px(c, ex+4, y-22, 4, 8, dk);
        // Eyes (brighter when biting)
        px(c, ex-5, y-13, 4, 3, biting ? '#ff4040' : '#ff2020');
        px(c, ex+2, y-13, 4, 3, biting ? '#ff4040' : '#ff2020');
        px(c, ex-4, y-12, 2, 2, '#fff'); px(c, ex+3, y-12, 2, 2, '#fff');
        // Mouth/Fangs (jaw opens when biting)
        if (biting) {
            // Open mouth
            px(c, ex-5, y-6-jawOpen, 10, 3, dk); // upper jaw
            px(c, ex-5, y-2+jawOpen, 10, 3, dk); // lower jaw
            px(c, ex-4, y-3, 8, jawOpen + 2, '#600'); // mouth interior
            // Long fangs
            px(c, ex-3, y-5, 2, 5+jawOpen, '#fff');
            px(c, ex+2, y-5, 2, 5+jawOpen, '#fff');
        } else {
            px(c, ex-3, y-5, 2, 4, '#fff'); px(c, ex+2, y-5, 2, 4, '#fff');
        }
        // Feet
        px(c, ex-6, y+12, 4, 4, dk); px(c, ex+3, y+12, 4, 4, dk);

    } else if (spriteType === 'fox') {
        // --- FOX/LYNX: sleek, tail, pointed snout, BITES when charging ---
        const biting = battle && battle.enemyCharging;
        const jawOpen = biting ? Math.abs(Math.sin(frame * 0.3)) * 5 : 0;
        // Body (horizontal)
        pxo(c, ex-18, y-4, 36, 18, elColor); px(c, ex-14, y, 28, 10, lt);
        // Head
        pxo(c, ex-26, y-12, 16, 16, elColor); px(c, ex-24, y-8, 12, 10, lt);
        // Snout (opens when biting)
        px(c, ex-30, y-6-jawOpen, 8, 4, lt); // upper jaw
        px(c, ex-30, y-2+jawOpen, 8, 4, dk); // lower jaw
        px(c, ex-32, y-4-jawOpen, 3, 2, '#111'); // nose
        // Teeth (visible when biting)
        if (biting) {
            px(c, ex-30, y-3, 2, 2+jawOpen, '#fff');
            px(c, ex-26, y-3, 2, 2+jawOpen, '#fff');
            // Red mouth inside
            px(c, ex-29, y-2, 5, jawOpen, '#c03030');
        }
        // Ears
        px(c, ex-24, y-20, 4, 10, elColor); px(c, ex-16, y-20, 4, 10, elColor);
        px(c, ex-23, y-18, 2, 6, '#e8a0a0'); px(c, ex-15, y-18, 2, 6, '#e8a0a0');
        // Eyes (angry when biting)
        px(c, ex-22, y-8, 4, 3, biting ? '#ff2020' : '#fff');
        px(c, ex-21, y-7, 2, 2, biting ? '#ff0' : '#0a0');
        // Tail (flowing)
        const tailW = Math.sin(frame * 0.08) * 6;
        pxo(c, ex+16, y-8+tailW, 14, 6, elColor); pxo(c, ex+26, y-12+tailW, 8, 6, lt);
        // Legs
        const la = Math.sin(frame * 0.12) * 2;
        pxo(c, ex-14, y+14+la, 6, 12, dk); pxo(c, ex-4, y+14-la, 6, 12, dk);
        pxo(c, ex+6, y+14+la, 6, 12, dk); pxo(c, ex+14, y+14-la, 6, 12, dk);

    } else if (spriteType === 'slime') {
        // --- SLIME: blobby, jiggly, cute/menacing ---
        const jiggle = Math.sin(frame * 0.1) * 3;
        pxo(c, ex-16, y-10+jiggle, 32, 30, elColor);
        pxo(c, ex-20, y+4, 40, 16, elColor);
        px(c, ex-12, y-4+jiggle, 24, 18, lt);
        // Drips
        px(c, ex-18, y+18, 4, 6, dk); px(c, ex+14, y+16, 4, 8, dk);
        // Face
        px(c, ex-8, y-4+jiggle, 5, 5, '#fff'); px(c, ex+4, y-4+jiggle, 5, 5, '#fff');
        px(c, ex-6, y-2+jiggle, 3, 3, '#111'); px(c, ex+6, y-2+jiggle, 3, 3, '#111');
        // Mouth
        px(c, ex-4, y+6+jiggle, 10, 3, '#1a0808');
        // Shine
        px(c, ex-10, y-8+jiggle, 4, 4, lt);

    } else if (spriteType === 'spider') {
        // --- SPIDER: 8 legs, round body, fangs ---
        // Abdomen
        pxo(c, ex-4, y+2, 18, 14, dk);
        // Body
        pxo(c, ex-10, y-10, 20, 18, elColor); px(c, ex-6, y-6, 12, 10, lt);
        // Eyes (8 eyes!)
        for (let i = 0; i < 4; i++) { px(c, ex-8+i*5, y-8, 3, 3, '#ff2020'); px(c, ex-7+i*5, y-7, 1, 1, '#fff'); }
        // Fangs
        px(c, ex-4, y+6, 2, 5, '#ddd'); px(c, ex+4, y+6, 2, 5, '#ddd');
        // Legs (4 per side)
        for (let i = 0; i < 4; i++) {
            const la2 = Math.sin(frame * 0.15 + i) * 3;
            px(c, ex-16-i*4, y-6+i*5+la2, 8, 2, '#111');
            px(c, ex+10+i*4, y-6+i*5-la2, 8, 2, '#111');
        }

    } else if (spriteType === 'ghost') {
        // --- GHOST/WRAITH: floating, wispy tail, hollow eyes ---
        const float = Math.sin(frame * 0.07) * 4;
        // Wispy bottom
        for (let i = 0; i < 5; i++) {
            const wx = ex - 16 + i * 8;
            const wy = y + 16 + float + Math.sin(frame * 0.1 + i) * 4;
            px(c, wx, wy, 6, 10, `rgba(${parseInt(elColor.slice(1,3),16)},${parseInt(elColor.slice(3,5),16)},${parseInt(elColor.slice(5,7),16)},0.5)`);
        }
        // Body
        c.globalAlpha = 0.85;
        pxo(c, ex-16, y-18+float, 32, 36, elColor);
        px(c, ex-12, y-12+float, 24, 24, lt);
        c.globalAlpha = 1;
        // Hood/head
        pxo(c, ex-14, y-26+float, 28, 14, dk);
        px(c, ex-10, y-24+float, 20, 8, elColor);
        // Eyes (hollow, glowing)
        px(c, ex-8, y-16+float, 6, 6, '#000'); px(c, ex+3, y-16+float, 6, 6, '#000');
        px(c, ex-6, y-14+float, 3, 3, elColor); px(c, ex+5, y-14+float, 3, 3, elColor);

    } else if (spriteType === 'dragon') {
        // --- DRAGON: wings, long neck, tail, scales ---
        const wingF = Math.sin(frame * 0.08) * 8;
        // Wings
        pxo(c, ex-36, y-24-wingF, 20, 20, dk); px(c, ex-32, y-20-wingF, 14, 12, elColor);
        pxo(c, ex+18, y-24-wingF, 20, 20, dk); px(c, ex+20, y-20-wingF, 14, 12, elColor);
        // Body
        pxo(c, ex-14, y-6, 28, 26, elColor); px(c, ex-10, y-2, 20, 16, lt);
        // Scales
        for (let i = 0; i < 3; i++) px(c, ex-8+i*8, y+2, 5, 4, dk);
        // Neck/Head
        pxo(c, ex-22, y-22, 18, 18, elColor); px(c, ex-18, y-18, 12, 10, lt);
        // Snout
        px(c, ex-28, y-16, 10, 8, elColor); px(c, ex-30, y-14, 4, 3, '#111');
        // Eye
        px(c, ex-18, y-18, 5, 4, '#fff'); px(c, ex-16, y-17, 3, 3, '#c02020');
        px(c, ex-16, y-18, 2, 1, '#fff');
        // Horns
        px(c, ex-18, y-28, 3, 8, '#c0a040'); px(c, ex-12, y-28, 3, 8, '#c0a040');
        // Teeth
        px(c, ex-26, y-10, 2, 3, '#fff'); px(c, ex-22, y-10, 2, 3, '#fff');
        // Tail
        const tw = Math.sin(frame * 0.06) * 5;
        pxo(c, ex+12, y+6+tw, 16, 6, dk); pxo(c, ex+26, y+4+tw, 10, 5, dk);
        px(c, ex+34, y+2+tw, 6, 4, elColor);
        // Legs
        pxo(c, ex-10, y+20, 8, 12, dk); pxo(c, ex+4, y+20, 8, 12, dk);
        px(c, ex-12, y+30, 12, 3, dk); px(c, ex+2, y+30, 12, 3, dk);

    } else if (spriteType === 'golem') {
        // --- GOLEM: massive, blocky, rocky ---
        // Body (large rectangular)
        pxo(c, ex-18, y-14, 36, 34, elColor);
        px(c, ex-14, y-10, 28, 26, lt);
        // Rock texture
        px(c, ex-10, y-4, 8, 6, dk); px(c, ex+6, y+2, 6, 5, dk); px(c, ex-4, y+10, 10, 4, dk);
        // Head
        pxo(c, ex-12, y-28, 24, 16, dk);
        px(c, ex-8, y-24, 16, 8, elColor);
        // Eyes (glowing)
        px(c, ex-6, y-22, 5, 4, '#fff'); px(c, ex+3, y-22, 5, 4, '#fff');
        px(c, ex-4, y-21, 3, 3, '#40a0ff'); px(c, ex+5, y-21, 3, 3, '#40a0ff');
        // Mouth (crack)
        px(c, ex-4, y-16, 10, 2, '#1a1a1a');
        // Arms (massive)
        pxo(c, ex-30, y-8, 14, 10, dk); pxo(c, ex-28, y, 10, 16, elColor);
        pxo(c, ex+18, y-8, 14, 10, dk); pxo(c, ex+20, y, 10, 16, elColor);
        // Fists
        px(c, ex-30, y+14, 12, 8, dk); px(c, ex+20, y+14, 12, 8, dk);
        // Legs (thick)
        pxo(c, ex-14, y+20, 12, 14, dk); pxo(c, ex+4, y+20, 12, 14, dk);

    } else if (spriteType === 'fire') {
        // --- FIRE CREATURE: flames, ember eyes ---
        const flicker = Math.sin(frame * 0.15) * 3;
        // Flame body
        pxo(c, ex-14, y-6, 28, 26, elColor);
        px(c, ex-10, y-2, 20, 16, lt);
        // Flame top
        px(c, ex-8, y-14+flicker, 16, 10, elColor);
        px(c, ex-4, y-22+flicker, 8, 10, '#ff8800');
        px(c, ex-2, y-28+flicker, 4, 8, '#ffcc00');
        // Side flames
        px(c, ex-18, y-8+flicker, 6, 10, '#ff6600');
        px(c, ex+14, y-10-flicker, 6, 12, '#ff6600');
        // Eyes
        px(c, ex-6, y-2, 5, 5, '#fff'); px(c, ex+3, y-2, 5, 5, '#fff');
        px(c, ex-4, y, 3, 3, '#111'); px(c, ex+5, y, 3, 3, '#111');
        // Mouth
        px(c, ex-5, y+8, 12, 4, '#1a0000');
        px(c, ex-3, y+8, 3, 3, '#ff0'); px(c, ex+3, y+8, 3, 3, '#ff0');

    } else if (spriteType === 'snake') {
        // --- SNAKE: coiled body, forked tongue ---
        // Coils
        const sw = Math.sin(frame * 0.06) * 3;
        pxo(c, ex-10, y+6, 24, 10, elColor); px(c, ex-6, y+8, 16, 6, lt);
        pxo(c, ex-16, y-2+sw, 20, 10, dk); px(c, ex-12, y+sw, 14, 6, elColor);
        pxo(c, ex-6, y-10, 18, 10, elColor); px(c, ex-2, y-8, 12, 6, lt);
        // Head
        pxo(c, ex-18, y-20, 16, 14, elColor); px(c, ex-14, y-16, 10, 8, lt);
        // Eyes
        px(c, ex-14, y-16, 4, 3, '#fff'); px(c, ex-6, y-16, 4, 3, '#fff');
        px(c, ex-12, y-15, 2, 2, '#c02020'); px(c, ex-4, y-15, 2, 2, '#c02020');
        // Tongue
        const tFlick = Math.sin(frame * 0.2) > 0 ? 1 : 0;
        if (tFlick) { px(c, ex-22, y-14, 6, 1, '#c03030'); px(c, ex-24, y-15, 2, 1, '#c03030'); px(c, ex-24, y-13, 2, 1, '#c03030'); }
        // Tail
        pxo(c, ex+12, y+4+sw, 12, 5, dk); px(c, ex+22, y+2+sw, 4, 3, elColor);

    } else if (spriteType === 'ram') {
        // --- RAM: stocky body, big curled horns, hooves ---
        const headBob = Math.sin(frame * 0.08) * 2;
        // Body (thick, barrel-shaped)
        pxo(c, ex-16, y-4, 32, 22, elColor); px(c, ex-12, y, 24, 14, lt);
        // Woolly texture on body
        px(c, ex-10, y-2, 6, 4, dk); px(c, ex+4, y+2, 5, 4, dk); px(c, ex-4, y+6, 8, 3, dk);
        // Head (lower, forward-facing)
        pxo(c, ex-26, y-14+headBob, 18, 18, elColor); px(c, ex-22, y-10+headBob, 12, 10, lt);
        // Snout
        px(c, ex-30, y-6+headBob, 8, 8, lt);
        px(c, ex-32, y-2+headBob, 3, 3, '#222'); // nose
        // Eyes
        px(c, ex-22, y-10+headBob, 4, 3, '#fff'); px(c, ex-20, y-9+headBob, 2, 2, '#111');
        // Curled horns (big, distinctive)
        // Left horn (curls back and down)
        px(c, ex-24, y-24+headBob, 6, 4, '#8a7a58');
        px(c, ex-28, y-22+headBob, 6, 4, '#8a7a58');
        px(c, ex-30, y-18+headBob, 4, 6, '#8a7a58');
        px(c, ex-28, y-14+headBob, 4, 4, '#8a7a58');
        // Horn highlight
        px(c, ex-24, y-23+headBob, 4, 2, '#a89868');
        px(c, ex-29, y-20+headBob, 2, 4, '#a89868');
        // Right horn (curls other way)
        px(c, ex-14, y-24+headBob, 6, 4, '#8a7a58');
        px(c, ex-10, y-22+headBob, 6, 4, '#8a7a58');
        px(c, ex-8, y-18+headBob, 4, 6, '#8a7a58');
        px(c, ex-10, y-14+headBob, 4, 4, '#8a7a58');
        px(c, ex-14, y-23+headBob, 4, 2, '#a89868');
        px(c, ex-9, y-20+headBob, 2, 4, '#a89868');
        // Ears (small, between horns)
        px(c, ex-22, y-20+headBob, 3, 5, dk); px(c, ex-15, y-20+headBob, 3, 5, dk);
        // Legs (sturdy, with hooves)
        const la = Math.sin(frame * 0.1) * 2;
        pxo(c, ex-12, y+18+la, 8, 14, dk); pxo(c, ex-2, y+18-la, 8, 14, dk);
        pxo(c, ex+6, y+18+la, 8, 14, dk);
        // Hooves
        px(c, ex-13, y+30+la, 10, 4, '#333'); px(c, ex-3, y+30-la, 10, 4, '#333');
        px(c, ex+5, y+30+la, 10, 4, '#333');
        // Short tail
        px(c, ex+14, y-2, 6, 5, dk); px(c, ex+18, y-4, 4, 4, elColor);

    } else if (spriteType === 'jelly') {
        // --- JELLYFISH: dome top, trailing tentacles ---
        const pulse = Math.sin(frame * 0.1) * 3;
        // Dome
        c.globalAlpha = 0.8;
        pxo(c, ex-16, y-16+pulse, 32, 20, elColor);
        px(c, ex-12, y-12+pulse, 24, 12, lt);
        c.globalAlpha = 1;
        // Dome highlight
        px(c, ex-6, y-14+pulse, 8, 4, '#fff');
        // Eyes
        px(c, ex-6, y-6+pulse, 4, 4, '#fff'); px(c, ex+4, y-6+pulse, 4, 4, '#fff');
        px(c, ex-4, y-4+pulse, 2, 2, '#111'); px(c, ex+6, y-4+pulse, 2, 2, '#111');
        // Tentacles
        for (let i = 0; i < 6; i++) {
            const tx = ex - 14 + i * 6;
            const tw2 = Math.sin(frame * 0.08 + i * 0.8) * 4;
            c.fillStyle = `rgba(${parseInt(elColor.slice(1,3),16)},${parseInt(elColor.slice(3,5),16)},${parseInt(elColor.slice(5,7),16)},0.6)`;
            c.fillRect(tx + tw2, y + 4, 2, 20 + Math.sin(i) * 6);
        }

    } else { // wizard
        // --- WIZARD: robed, staff, magical aura ---
        const aura = Math.sin(frame * 0.06) * 0.15 + 0.2;
        c.fillStyle = `rgba(160,100,255,${aura})`; c.beginPath(); c.arc(ex, y, 40, 0, Math.PI * 2); c.fill();
        // Robe
        pxo(c, ex-16, y-6, 32, 30, '#2a1050');
        px(c, ex-12, y-2, 24, 22, '#3a2060');
        pxo(c, ex-18, y+18, 36, 8, '#1a0838');
        // Head
        pxo(c, ex-10, y-22, 20, 18, '#ffd5a3');
        px(c, ex-6, y-18, 12, 10, '#ffe0b0');
        // Hat (pointed wizard hat)
        pxo(c, ex-14, y-28, 28, 10, '#1a0838');
        pxo(c, ex-8, y-38, 16, 12, '#2a1050');
        pxo(c, ex-4, y-48, 8, 12, '#3a2060');
        px(c, ex-2, y-52, 4, 6, '#4a3080');
        // Hat star
        px(c, ex-1, y-50, 3, 3, '#f0e040');
        // Eyes (glowing purple)
        px(c, ex-6, y-16, 5, 4, '#fff'); px(c, ex+2, y-16, 5, 4, '#fff');
        px(c, ex-4, y-15, 3, 3, '#8040c0'); px(c, ex+4, y-15, 3, 3, '#8040c0');
        // Beard
        px(c, ex-4, y-6, 10, 8, '#ccc'); px(c, ex-2, y, 6, 6, '#ddd');
        // Staff
        px(c, ex+20, y-40, 3, 50, '#5a3010');
        // Staff orb
        c.fillStyle = '#c060ff'; c.beginPath(); c.arc(ex+21, y-44, 6, 0, Math.PI*2); c.fill();
        c.fillStyle = '#e0a0ff'; c.beginPath(); c.arc(ex+21, y-45, 3, 0, Math.PI*2); c.fill();
    }

    // Charging speed lines (all types)
    if (battle && battle.enemyCharging) {
        for (let i = 0; i < 4; i++) {
            c.fillStyle = 'rgba(255,50,50,0.3)';
            c.fillRect(ex + 30 + i * 8, ey - 10 + i * 6 + eBob, 20, 3);
        }
    }
}

function battleRender() {
    const b = battle;
    const c = battleCtx;

    // --- Environment Background ---
    drawBattleBackground(c);

    // --- Escape Door (arch flush with ground) ---
    if (!b.over) {
        const dx = b.escapeDoorX, dy = b.escapeDoorY; // dy = ground level
        const archW = 24, archH = 40;
        if (b.escapeDoorBlocked) {
            // Blocked arch - boarded up
            c.fillStyle = '#3a3030';
            c.fillRect(dx - archW/2, dy - archH, archW, archH);
            // Boards
            c.fillStyle = '#5a4020';
            c.fillRect(dx - archW/2 - 2, dy - archH * 0.7, archW + 4, 3);
            c.fillRect(dx - archW/2 - 2, dy - archH * 0.4, archW + 4, 3);
            c.fillRect(dx - archW/2 - 2, dy - archH * 0.15, archW + 4, 3);
            // X mark
            c.strokeStyle = '#a03030';
            c.lineWidth = 2;
            c.beginPath(); c.moveTo(dx - 8, dy - archH + 6); c.lineTo(dx + 8, dy - 4); c.stroke();
            c.beginPath(); c.moveTo(dx + 8, dy - archH + 6); c.lineTo(dx - 8, dy - 4); c.stroke();
        } else {
            // Open arch with glow
            const pulse = Math.sin(b.frame * 0.06) * 0.08 + 0.15;
            // Glow
            c.fillStyle = `rgba(100,200,100,${pulse})`;
            c.beginPath(); c.arc(dx, dy - archH/2, archW, 0, Math.PI * 2); c.fill();
            // Stone arch frame
            c.fillStyle = '#5a5a50';
            // Left pillar
            c.fillRect(dx - archW/2 - 3, dy - archH, 5, archH);
            // Right pillar
            c.fillRect(dx + archW/2 - 2, dy - archH, 5, archH);
            // Arch top (curved)
            c.beginPath();
            c.arc(dx, dy - archH, archW/2 + 1, Math.PI, 0, false);
            c.lineWidth = 5;
            c.strokeStyle = '#5a5a50';
            c.stroke();
            // Dark opening (the passage)
            c.fillStyle = '#0a0a08';
            c.fillRect(dx - archW/2 + 2, dy - archH + 2, archW - 4, archH - 2);
            // Arch top inner (dark)
            c.beginPath();
            c.arc(dx, dy - archH, archW/2 - 2, Math.PI, 0, false);
            c.fillStyle = '#0a0a08';
            c.fill();
            // EXIT text
            c.fillStyle = '#4ecca3';
            c.font = '6px "Press Start 2P", monospace';
            c.textAlign = 'center';
            c.fillText('EXIT', dx, dy - archH - 6);
            // Hold-to-escape progress
            if (b.escapeHold > 0) {
                c.fillStyle = '#1a1a2e';
                c.fillRect(dx - archW/2, dy + 3, archW, 4);
                c.fillStyle = '#4ecca3';
                c.fillRect(dx - archW/2, dy + 3, archW * Math.min(1, b.escapeHold / ESCAPE_HOLD_FRAMES), 4);
            }
        }
    }

    // Particles (behind characters)
    b.particles.forEach(p => {
        c.fillStyle = p.color;
        c.globalAlpha = p.life / 25;
        c.fillRect(p.x - p.size / 2, p.y - p.size / 2, p.size, p.size);
    });
    c.globalAlpha = 1;

    // --- Draw Player (using detailed sprite) ---
    if (b.iframes > 0 && b.frame % 4 < 2) {
        // Flicker when hit
    } else {
        // Shadow
        c.fillStyle = 'rgba(0,0,0,0.3)';
        c.beginPath();
        c.ellipse(b.px, b.py + 30, 16, 5, 0, 0, Math.PI * 2);
        c.fill();

        // Use the detailed character sprite (flipped based on facing)
        const f = b.pFacing;
        c.save();
        c.translate(b.px, b.py);
        c.scale(f, 1); // flip horizontally when facing left
        const bMoving = keys['arrowup'] || keys['arrowdown'] || keys['arrowleft'] || keys['arrowright'] || keys['w'] || keys['a'] || keys['s'] || keys['d'];
        drawCharSprite(c, 0, 0, state.character, b.frame, 2, bMoving);
        c.restore();

        // Shield (on facing side)
        if (b.blocking) {
            c.fillStyle = 'rgba(93, 173, 226, 0.4)';
            c.beginPath();
            c.ellipse(b.px + 20 * f, b.py, 14, 30, 0, 0, Math.PI * 2);
            c.fill();
            c.strokeStyle = '#5dade2';
            c.lineWidth = 2;
            c.stroke();
        }

        // Weapon (direction-aware)
        if (b.swinging && b.weapon.type === 'melee') {
            c.save();
            c.translate(b.px + 16 * f, b.py);
            c.scale(f, 1);
            c.rotate((b.swingAngle - 60) * Math.PI / 180);
            c.fillStyle = b.weapon.color;
            c.fillRect(0, -4, b.weapon.range, 8);
            c.fillStyle = '#fff';
            c.fillRect(b.weapon.range - 5, -5, 5, 10);
            c.restore();
        } else {
            c.fillStyle = b.weapon.color;
            if (b.weapon.type === 'melee') {
                c.fillRect(b.px + 14 * f, b.py - 6, 24 * f, 5);
            } else {
                c.fillRect(b.px + 10 * f, b.py - 24, 5, 38);
                c.fillStyle = '#e879f9';
                c.beginPath();
                c.arc(b.px + 12 * f, b.py - 26, 7, 0, Math.PI * 2);
                c.fill();
                c.fillStyle = '#fff';
                c.beginPath();
                c.arc(b.px + 12 * f, b.py - 27, 3, 0, Math.PI * 2);
                c.fill();
            }
        }
    }

    // --- Draw Enemy (large, detailed pixel creature) ---
    drawBattleEnemy(c, b.ex, b.ey, state.currentEnemy, b.frame);

    // --- Projectiles ---
    b.playerProjectiles.forEach(p => {
        c.fillStyle = p.color;
        c.beginPath();
        c.arc(p.x, p.y, p.size, 0, Math.PI * 2);
        c.fill();
        // Inner glow
        c.fillStyle = '#fff';
        c.beginPath();
        c.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2);
        c.fill();
    });

    b.enemyProjectiles.forEach(p => {
        if (p.type === 'icebeam') {
            // Solid horizontal beam
            const len = p.beamLen || 30;
            c.fillStyle = p.color;
            c.fillRect(p.x - len, p.y - 2, len, 4);
            c.fillStyle = '#c0e8ff';
            c.fillRect(p.x - len + 2, p.y - 1, len - 4, 2);
            // Frost particles
            c.fillStyle = 'rgba(200,230,255,0.4)';
            c.fillRect(p.x - len * Math.random(), p.y - 4, 2, 2);
        } else if (p.type === 'shadow') {
            // Purple homing orb with trail
            c.fillStyle = 'rgba(80,30,120,0.3)';
            c.beginPath(); c.arc(p.x + 4, p.y, p.size + 4, 0, Math.PI * 2); c.fill();
            c.fillStyle = p.color;
            c.beginPath(); c.arc(p.x, p.y, p.size, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#c080ff';
            c.beginPath(); c.arc(p.x, p.y, p.size * 0.4, 0, Math.PI * 2); c.fill();
        } else if (p.type === 'bomb') {
            // Dark arcing bomb
            c.fillStyle = '#333';
            c.beginPath(); c.arc(p.x, p.y, p.size, 0, Math.PI * 2); c.fill();
            c.fillStyle = p.color;
            c.beginPath(); c.arc(p.x, p.y, p.size - 2, 0, Math.PI * 2); c.fill();
            // Fuse spark
            c.fillStyle = '#ff8';
            c.fillRect(p.x, p.y - p.size - 2, 2, 3);
        } else if (p.type === 'laser') {
            // Warning line then full beam
            if (p.laserWarning > 0) {
                // Warning: thin blinking red line
                c.strokeStyle = `rgba(255,50,50,${(b.frame % 6 < 3) ? 0.5 : 0.2})`;
                c.lineWidth = 1;
                c.setLineDash([4, 4]);
                c.beginPath(); c.moveTo(0, p.y); c.lineTo(BW, p.y); c.stroke();
                c.setLineDash([]);
            } else {
                // Full beam
                c.fillStyle = p.color;
                c.fillRect(0, p.y - 4, BW, 8);
                c.fillStyle = '#fff';
                c.fillRect(0, p.y - 1, BW, 2);
                c.fillStyle = `rgba(255,255,255,0.2)`;
                c.fillRect(0, p.y - 8, BW, 16);
            }
        } else {
            // Default fireball
            c.fillStyle = p.color;
            c.beginPath(); c.arc(p.x, p.y, p.size, 0, Math.PI * 2); c.fill();
            c.fillStyle = '#fff';
            c.beginPath(); c.arc(p.x, p.y, p.size * 0.3, 0, Math.PI * 2); c.fill();
            // Trail
            c.fillStyle = `${p.color}60`;
            c.beginPath(); c.arc(p.x + 6, p.y, p.size * 0.6, 0, Math.PI * 2); c.fill();
        }
    });

    // Electric charge warning (visual)
    if (b.electricCharging && b.electricTimer > 0) {
        const intensity = 1 - (b.electricTimer / 45);
        c.strokeStyle = `rgba(240,224,64,${intensity * 0.4})`;
        c.lineWidth = 2;
        c.beginPath();
        c.arc(b.ex, b.ey, 40 + intensity * 60, 0, Math.PI * 2);
        c.stroke();
        // Spark particles
        for (let i = 0; i < 4; i++) {
            const angle = b.frame * 0.15 + i * Math.PI / 2;
            const sr = 30 + intensity * 50;
            c.fillStyle = '#f0e040';
            c.fillRect(b.ex + Math.cos(angle) * sr - 1, b.ey + Math.sin(angle) * sr - 1, 3, 3);
        }
    }

    // --- ZordCage in flight ---
    if (b.cageFlying) {
        const spin = Math.sin(b.frame * 0.3) * 0.3;
        c.save();
        c.translate(b.cageX, b.cageY);
        c.rotate(spin);
        drawZordCage(c);
        c.restore();
    }

    // --- Damage numbers ---
    b.damageNums.forEach(d => {
        c.fillStyle = d.color;
        c.globalAlpha = d.life / 40;
        c.font = '12px "Press Start 2P", monospace';
        c.textAlign = 'center';
        c.fillText(d.text, d.x, d.y);
    });
    c.globalAlpha = 1;
}

// Barred cage centred on the current origin (about 22 x 28 px)
function drawZordCage(c) {
    // Carry ring
    c.strokeStyle = '#c9a227';
    c.lineWidth = 2;
    c.beginPath(); c.arc(0, -13, 3, 0, Math.PI * 2); c.stroke();
    // Dark interior so the bars read against any background
    c.fillStyle = 'rgba(10,10,20,0.45)';
    c.fillRect(-9, -8, 18, 17);
    // Vertical bars
    for (let i = 0; i < 5; i++) {
        const x = -9 + i * 4;
        c.fillStyle = '#9aa0ad';
        c.fillRect(x, -8, 2, 17);
        c.fillStyle = '#d8dce6';
        c.fillRect(x, -8, 1, 17);
    }
    // Cross band
    c.fillStyle = '#7a8090';
    c.fillRect(-9, -1, 18, 2);
    // Roof and base plates
    c.fillStyle = '#c9a227';
    c.fillRect(-8, -12, 16, 2);
    c.fillRect(-11, -10, 22, 3);
    c.fillRect(-11, 9, 22, 4);
    c.fillStyle = '#8a6d14';
    c.fillRect(-11, 12, 22, 1);
    c.fillRect(-11, -8, 22, 1);
}

function endBattle(victory) {
    battle.over = true;
    const enemy = state.currentEnemy;
    const resultEl = document.getElementById('battle-result');
    const textEl = document.getElementById('battle-result-text');
    const btnEl = document.getElementById('battle-result-btn');

    if (victory) {
        const quizBonus = state.character.perk === 'scholar' ? state.quizCorrect * 4 : state.quizCorrect * 2;
        const rubiesEarned = enemy.rubies + quizBonus;
        state.rubies += rubiesEarned;
        state.hp = battle.playerHp;
        if (!state.defeatedEnemies.includes(enemy.name)) state.defeatedEnemies.push(enemy.name);
        // Mark zone enemy as defeated only on victory
        markZoneDefeated(state._pendingZoneKey);
        state._pendingZoneKey = null;
        trackEnemyDefeated();
        trackRubiesEarned(rubiesEarned);
        if (enemy.name === 'Arch-Logician Zephyr') stats.bossDefeated = true;

        textEl.innerHTML = `${enemy.name} ${t('defeated')}<br><br>+${rubiesEarned} ${t('rubies')}<br><span style="font-size:9px;color:var(--text-dim)">(${enemy.rubies} + ${quizBonus} quiz)</span>`;
        btnEl.textContent = t('continue');
        playSound('victory');
        autoSave();
    } else {
        state.hp = 1;
        state._pendingZoneKey = null;
        state._encounterCooldown = 90;
        trackDeath();
        textEl.innerHTML = `${t('youWereDefeated')}<br><br><span style="color:var(--accent)">${t('escaped')} 1 HP</span>`;
        btnEl.textContent = t('returnToTown');
        playSound('defeat');
    }

    resultEl.style.display = 'flex';
    btnEl.onclick = () => {
        battle.running = false;
        battle = null;
        updateHUD();
        showScreen('game');
    };
}

// ============================================================
// RENDERING
// ============================================================
// Pseudo-random per-tile (deterministic based on position)
function tileRand(col, row, seed) {
    return ((col * 73 + row * 137 + seed * 31) % 256) / 256;
}

function drawTile(col, row, tileType) {
    const x = col * TILE;
    const y = row * TILE;
    const S = TILE; // tile size
    const r = (s) => tileRand(col, row, s);

    // === GRASS ===
    if (tileType === T.GRASS) {
        ctx.fillStyle = (col + row) % 2 === 0 ? '#3a8044' : '#378040';
        ctx.fillRect(x, y, S, S);
        // Cross-hatch texture
        for (let dy = 0; dy < S; dy += 4) for (let dx = 0; dx < S; dx += 4) {
            if ((dx + dy + col * 3) % 8 === 0) { ctx.fillStyle = '#329038'; ctx.fillRect(x+dx, y+dy, 3, 2); }
            if ((dx + dy + row * 5) % 12 === 0) { ctx.fillStyle = '#2d7035'; ctx.fillRect(x+dx, y+dy, 2, 3); }
        }
        // Random darker patches
        ctx.fillStyle = '#2c6a32'; ctx.fillRect(x+r(1)*30+4, y+r(2)*30+4, 8, 6);
        ctx.fillStyle = '#4a9a50'; ctx.fillRect(x+r(3)*35+2, y+r(4)*35+2, 5, 3);
        // Grass blades
        if (r(5) > 0.4) {
            ctx.fillStyle = '#256828';
            for (let i = 0; i < 3; i++) {
                const gx = x + r(6+i) * (S-8) + 4;
                const gh = 6 + r(9+i) * 6;
                ctx.fillRect(gx, y + S - gh, 2, gh);
            }
        }
        return;
    }

    // === WATER ===
    if (tileType === T.WATER) {
        ctx.fillStyle = '#165880';
        ctx.fillRect(x, y, S, S);
        for (let dy = 0; dy < S; dy += 5) {
            const w = Math.sin((state.animFrame*0.04) + col*0.7 + dy*0.15) * 5;
            ctx.fillStyle = '#1e6a98'; ctx.fillRect(x, y+dy+w, S, 3);
        }
        for (let dy = 2; dy < S; dy += 10) {
            const w = Math.sin((state.animFrame*0.06) + col + row + dy*0.25) * 4;
            ctx.fillStyle = '#3890b8'; ctx.fillRect(x+6+w, y+dy, 18, 2);
        }
        ctx.fillStyle = '#50a8d0';
        const sx = Math.sin(state.animFrame*0.03+col*2+row)*12+S/2;
        const sy2 = Math.cos(state.animFrame*0.04+row*2+col)*10+S/2;
        ctx.fillRect(x+sx-1, y+sy2-1, 3, 3);
        // Foam edge hint
        ctx.fillStyle = 'rgba(200,230,255,0.15)';
        ctx.fillRect(x, y, S, 3); ctx.fillRect(x, y+S-3, S, 3);
        return;
    }

    // === PATH ===
    if (tileType === T.PATH || tileType === T.BRIDGE) {
        ctx.fillStyle = tileType === T.BRIDGE ? '#9a7845' : '#b09858';
        ctx.fillRect(x, y, S, S);
        ctx.fillStyle = tileType === T.BRIDGE ? '#886838' : '#a08848';
        for (let dy = 0; dy < S; dy += 6) ctx.fillRect(x, y+dy, S, 2);
        for (let dx = 0; dx < S; dx += 8) ctx.fillRect(x+dx, y, 2, S);
        // Pebbles
        for (let i = 0; i < 4; i++) {
            ctx.fillStyle = i%2===0 ? '#8a7848' : '#c0a868';
            ctx.fillRect(x+r(i)*36+4, y+r(i+4)*36+4, 4, 3);
        }
        ctx.fillStyle = 'rgba(0,0,0,0.08)'; ctx.fillRect(x, y, S, 2); ctx.fillRect(x, y, 2, S);
        return;
    }

    // === TREE ===
    if (tileType === T.TREE) {
        ctx.fillStyle = (col+row)%2===0 ? '#3a8044' : '#378040';
        ctx.fillRect(x, y, S, S);
        // Trunk
        ctx.fillStyle = '#4a2a10'; ctx.fillRect(x+18, y+28, 12, 20);
        ctx.fillStyle = '#5a3a1a'; ctx.fillRect(x+20, y+28, 8, 20);
        ctx.fillStyle = '#6a4a2a'; ctx.fillRect(x+22, y+30, 4, 16);
        // Foliage (5 layers)
        ctx.fillStyle = '#154018'; ctx.fillRect(x+2, y+20, 44, 14);
        ctx.fillStyle = '#1a5020'; ctx.fillRect(x+4, y+14, 40, 14);
        ctx.fillStyle = '#206828'; ctx.fillRect(x+6, y+8, 36, 12);
        ctx.fillStyle = '#288030'; ctx.fillRect(x+10, y+4, 28, 10);
        ctx.fillStyle = '#30983a'; ctx.fillRect(x+14, y+1, 20, 8);
        // Leaf highlights
        ctx.fillStyle = '#40aa48';
        ctx.fillRect(x+10, y+6, 5, 4);
        ctx.fillRect(x+28, y+10, 6, 3);
        ctx.fillRect(x+16, y+16, 4, 3);
        // Shadow under tree
        ctx.fillStyle = 'rgba(0,0,0,0.12)'; ctx.fillRect(x+6, y+S-8, 36, 8);
        return;
    }

    // === ROCK ===
    if (tileType === T.ROCK) {
        ctx.fillStyle = (col+row)%2===0 ? '#3a8044' : '#378040';
        ctx.fillRect(x, y, S, S);
        // Rock shape
        ctx.fillStyle = '#606060'; ctx.fillRect(x+6, y+10, 36, 30);
        ctx.fillRect(x+10, y+6, 28, 36);
        // 3D shading
        ctx.fillStyle = '#808080'; ctx.fillRect(x+10, y+8, 20, 14);
        ctx.fillStyle = '#909090'; ctx.fillRect(x+12, y+10, 12, 8);
        ctx.fillStyle = '#505050'; ctx.fillRect(x+10, y+30, 28, 8);
        // Cracks
        ctx.fillStyle = '#484848';
        ctx.fillRect(x+16, y+14, 1, 12);
        ctx.fillRect(x+26, y+18, 1, 8);
        ctx.fillRect(x+18, y+22, 8, 1);
        // Moss
        if (r(1) > 0.5) { ctx.fillStyle = '#406a30'; ctx.fillRect(x+8, y+8, 6, 3); }
        return;
    }

    // === CAVE FLOOR ===
    if (tileType === T.CAVE_FL) {
        ctx.fillStyle = (col+row)%2===0 ? '#3a3858' : '#383654';
        ctx.fillRect(x, y, S, S);
        // Stone texture
        for (let dy = 0; dy < S; dy += 8) for (let dx = 0; dx < S; dx += 8) {
            if ((dx+dy+col*5)%16===0) { ctx.fillStyle = '#343250'; ctx.fillRect(x+dx, y+dy, 6, 4); }
        }
        // Cracks
        ctx.fillStyle = '#2e2c48';
        ctx.fillRect(x+r(1)*30+4, y+r(2)*30+4, 1, 10);
        ctx.fillRect(x+r(3)*28+8, y+r(4)*28+8, 8, 1);
        // Pebbles
        ctx.fillStyle = '#46445e'; ctx.fillRect(x+r(5)*36+4, y+r(6)*36+4, 4, 3);
        ctx.fillStyle = '#4e4c68'; ctx.fillRect(x+r(7)*32+8, y+r(8)*32+8, 3, 3);
        return;
    }

    // === CAVE WALL ===
    if (tileType === T.CAVE_W) {
        ctx.fillStyle = '#28263c';
        ctx.fillRect(x, y, S, S);
        // Brick pattern
        const off = (row%2) * (S/2);
        ctx.fillStyle = '#222038';
        for (let bx = 0; bx < S; bx += S/2) ctx.fillRect(x+((bx+off)%S), y, 1, S);
        ctx.fillRect(x, y+S/2-1, S, 1);
        // Depth variation
        ctx.fillStyle = '#302e48'; ctx.fillRect(x+r(1)*28+4, y+r(2)*20+4, 12, 8);
        ctx.fillStyle = '#1e1c34'; ctx.fillRect(x+r(3)*24+8, y+r(4)*24+12, 8, 6);
        return;
    }

    // === BUILDINGS ===
    if (tileType === T.HOUSE || tileType === T.STORE || tileType === T.BUILD) {
        const map = MAPS[state.location];
        const bgColor = state.location === 'cave' ? '#3d3d5c' : state.location === 'beach' || state.location === 'island' ? '#e0c888' : state.location === 'zordarena' ? '#3a2040' : '#3a8044';
        ctx.fillStyle = bgColor; ctx.fillRect(x, y, S, S);

        // For STORE and BUILD, draw standalone
        if (tileType === T.STORE || tileType === T.BUILD) {
            const wc = tileType===T.STORE?'#c4a060':'#6a8a50';
            const rc = tileType===T.STORE?'#2060a0':'#506838';
            ctx.fillStyle = wc; ctx.fillRect(x+3, y+16, S-6, S-18);
            ctx.fillStyle = 'rgba(0,0,0,0.06)';
            for (let dy = 18; dy < S; dy += 6) ctx.fillRect(x+3, y+dy, S-6, 1);
            ctx.fillStyle = rc; ctx.fillRect(x-1, y+4, S+2, 16);
            ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x-1, y+18, S+2, 2);
            ctx.fillStyle = '#3a2010'; ctx.fillRect(x+S/2-6, y+30, 12, 18);
            ctx.fillStyle = '#4a3020'; ctx.fillRect(x+S/2-5, y+31, 10, 16);
            ctx.fillStyle = '#f0c040'; ctx.fillRect(x+S/2+3, y+38, 2, 2);
            ctx.fillStyle = '#80c0e0'; ctx.fillRect(x+8, y+22, 8, 8); ctx.fillRect(x+S-16, y+22, 8, 8);
            ctx.fillStyle = '#5a8aa0'; ctx.fillRect(x+11, y+22, 2, 8); ctx.fillRect(x+8, y+25, 8, 2);
            return;
        }

        // For HOUSE: detect if this is the leftmost tile of a connected group
        const hasLeft = col > 0 && map[row][col-1] === T.HOUSE;
        if (hasLeft) return; // skip — leftmost tile draws the whole building

        // Count connected house tiles to the right
        let houseWidth = 1;
        while (col + houseWidth < COLS && map[row][col + houseWidth] === T.HOUSE) houseWidth++;

        // Also check if there's a row above that's also houses (2-story)
        let houseHeight = 1;
        if (row > 0) {
            let aboveAll = true;
            for (let dc = 0; dc < houseWidth; dc++) {
                if (map[row-1][col+dc] !== T.HOUSE) { aboveAll = false; break; }
            }
            if (aboveAll) houseHeight = 2;
        }

        const bw = houseWidth * S; // total building width in pixels
        const bh = houseHeight * S;
        const bx = x; // building starts at this tile
        const by = houseHeight === 2 ? y - S : y;

        // Draw merged building
        const wc = state.location === 'island' ? '#c4a070' : '#b0885a';
        const wcDk = state.location === 'island' ? '#a08050' : '#906840';
        const rc = state.location === 'island' ? '#8a6040' : '#a04030';
        const rcLt = state.location === 'island' ? '#a07050' : '#c06048';

        // Background behind building
        ctx.fillStyle = bgColor;
        ctx.fillRect(bx, by, bw, bh);

        // Main wall
        ctx.fillStyle = wc;
        ctx.fillRect(bx + 3, by + 14, bw - 6, bh - 16);
        // Wall detail lines
        ctx.fillStyle = 'rgba(0,0,0,0.06)';
        for (let dy = 16; dy < bh; dy += 6) ctx.fillRect(bx + 3, by + dy, bw - 6, 1);
        // Darker wall base
        ctx.fillStyle = wcDk;
        ctx.fillRect(bx + 3, by + bh - 6, bw - 6, 6);

        // Roof (extends past walls slightly)
        ctx.fillStyle = rc;
        ctx.fillRect(bx - 2, by + 2, bw + 4, 16);
        ctx.fillStyle = rcLt;
        ctx.fillRect(bx, by + 2, bw, 8);
        // Roof ridge
        ctx.fillStyle = 'rgba(0,0,0,0.15)';
        ctx.fillRect(bx - 2, by + 16, bw + 4, 2);
        // Roof peak triangle hint
        ctx.fillStyle = rc;
        ctx.fillRect(bx + bw / 2 - 4, by, 8, 4);

        // Door (centered)
        const doorX = bx + bw / 2 - 6;
        const doorY = by + bh - 18;
        ctx.fillStyle = '#3a2010'; ctx.fillRect(doorX, doorY, 12, 18);
        ctx.fillStyle = '#4a3020'; ctx.fillRect(doorX + 1, doorY + 1, 10, 16);
        ctx.fillStyle = '#f0c040'; ctx.fillRect(doorX + 8, doorY + 7, 2, 2);

        // Windows — one per tile width, skipping the door tile
        for (let wi = 0; wi < houseWidth; wi++) {
            const winX = bx + wi * S + S / 2 - 5;
            const winY = by + 22;
            // Skip window if it overlaps the door area
            if (Math.abs(winX - doorX) < 14 && doorY - winY < 16) continue;
            ctx.fillStyle = '#80c0e0';
            ctx.fillRect(winX, winY, 10, 10);
            // Window cross
            ctx.fillStyle = '#5a8aa0';
            ctx.fillRect(winX + 4, winY, 2, 10);
            ctx.fillRect(winX, winY + 4, 10, 2);

            // Second floor windows (if 2-story)
            if (houseHeight === 2) {
                ctx.fillStyle = '#80c0e0';
                ctx.fillRect(winX, winY + S, 10, 10);
                ctx.fillStyle = '#5a8aa0';
                ctx.fillRect(winX + 4, winY + S, 2, 10);
                ctx.fillRect(winX, winY + S + 4, 10, 2);
            }
        }

        // Chimney for larger buildings (3+ tiles)
        if (houseWidth >= 3 && houseWidth < 5) {
            ctx.fillStyle = '#704030';
            ctx.fillRect(bx + bw - 16, by - 6, 8, 10);
            ctx.fillStyle = '#805040';
            ctx.fillRect(bx + bw - 14, by - 4, 4, 6);
        }

        // Tower for 5+ tiles — draw vertical tower instead
        if (houseWidth >= 5) {
            // Tower body (tall, narrower than full width)
            const tw = S * 2; // tower is 2 tiles wide
            const th = S * 3; // tower is 3 tiles tall visually
            const tx = bx + bw / 2 - tw / 2;
            const ty = by - S * 2; // extends above

            ctx.fillStyle = bgColor;
            ctx.fillRect(tx - 2, ty, tw + 4, th);

            // Tower stone walls
            ctx.fillStyle = '#808070';
            ctx.fillRect(tx, ty + 12, tw, th - 12);
            ctx.fillStyle = '#909080';
            ctx.fillRect(tx + 3, ty + 14, tw - 6, th - 16);
            // Brick pattern
            ctx.fillStyle = 'rgba(0,0,0,0.08)';
            for (let dy = 16; dy < th; dy += 8) {
                const brickOff = (dy / 8) % 2 === 0 ? 0 : tw / 4;
                ctx.fillRect(tx + brickOff, ty + dy, tw / 2, 1);
                ctx.fillRect(tx, ty + dy, tw, 1);
            }

            // Tower roof (pointed)
            ctx.fillStyle = '#6a3020';
            ctx.fillRect(tx - 4, ty + 4, tw + 8, 12);
            ctx.fillStyle = '#7a4030';
            ctx.fillRect(tx, ty + 4, tw, 8);
            // Spire
            ctx.fillStyle = '#6a3020';
            ctx.fillRect(tx + tw / 2 - 3, ty - 8, 6, 14);
            ctx.fillStyle = '#f0c040';
            ctx.fillRect(tx + tw / 2 - 1, ty - 10, 2, 6); // flag pole tip

            // Tower windows (stacked)
            for (let floor = 0; floor < 3; floor++) {
                const wy = ty + 20 + floor * (th / 3 - 4);
                ctx.fillStyle = '#80c0e0';
                ctx.fillRect(tx + 10, wy, 10, 12);
                ctx.fillRect(tx + tw - 20, wy, 10, 12);
                ctx.fillStyle = '#5a8aa0';
                ctx.fillRect(tx + 14, wy, 2, 12);
                ctx.fillRect(tx + 10, wy + 5, 10, 2);
            }

            // Tower door at base
            ctx.fillStyle = '#3a2010';
            ctx.fillRect(tx + tw / 2 - 6, ty + th - 18, 12, 18);
            ctx.fillStyle = '#4a3020';
            ctx.fillRect(tx + tw / 2 - 5, ty + th - 17, 10, 16);
            ctx.fillStyle = '#f0c040';
            ctx.fillRect(tx + tw / 2 + 3, ty + th - 10, 2, 2);
        }

        return;
    }

    // === DOOR (context-sensitive) ===
    if (tileType === T.DOOR) {
        // Check if this door leads to a cave or temple
        const trans = TRANSITIONS[state.location] || [];
        const doorTrans = trans.find(t => t.col === col && t.row === row);
        const leadsTo = doorTrans ? doorTrans.target : '';
        const inCave = state.location === 'cave' || leadsTo === 'cave';
        const inTemple = state.location.startsWith('temple_') || leadsTo.startsWith('temple_');

        if (inCave) {
            // Cave entrance - grey rocks with dark opening
            // Background (grass if in town, cave floor if in cave)
            if (state.location !== 'cave') {
                ctx.fillStyle = '#3a8044'; ctx.fillRect(x, y, S, S);
            } else {
                ctx.fillStyle = '#3a3858'; ctx.fillRect(x, y, S, S);
            }
            // Grey rock face
            ctx.fillStyle = '#686868';
            ctx.fillRect(x+2, y, S-4, S);
            ctx.fillStyle = '#787878';
            ctx.fillRect(x+4, y+2, S-8, S-4);
            // Rock shading
            ctx.fillStyle = '#585858';
            ctx.fillRect(x+2, y, S-4, 4);
            ctx.fillRect(x+2, y, 6, S);
            ctx.fillRect(x+S-8, y, 6, S);
            // Rock texture
            ctx.fillStyle = '#606060';
            ctx.fillRect(x+6, y+8, 8, 5);
            ctx.fillRect(x+S-14, y+12, 7, 4);
            ctx.fillStyle = '#707070';
            ctx.fillRect(x+10, y+S-12, 6, 4);
            // Dark cave opening (black)
            ctx.fillStyle = '#060608';
            ctx.fillRect(x+10, y+8, S-20, S-8);
            ctx.fillStyle = '#020204';
            ctx.fillRect(x+14, y+12, S-28, S-16);
            // Arch top
            ctx.fillStyle = '#585858';
            ctx.fillRect(x+8, y+4, S-16, 6);
            ctx.fillStyle = '#686868';
            ctx.fillRect(x+12, y+2, S-24, 4);
            // Glow from inside
            ctx.fillStyle = 'rgba(80,60,120,0.12)';
            ctx.fillRect(x+10, y+14, S-20, S-20);
        } else if (inTemple) {
            // Temple door - ornate stone
            ctx.fillStyle = '#4a3f6b'; ctx.fillRect(x, y, S, S);
            ctx.fillStyle = '#5a5080';
            ctx.fillRect(x+6, y+2, S-12, S-2);
            ctx.fillStyle = '#3a304a';
            ctx.fillRect(x+10, y+6, S-20, S-8);
            ctx.fillStyle = '#c4a040';
            ctx.fillRect(x+6, y, S-12, 3);
            ctx.fillRect(x+6, y+S-3, S-12, 3);
            ctx.fillRect(x+S/2-1, y+S/2-2, 3, 4);
        } else {
            // Area-themed doors
            const loc = state.location;
            const isBeach = loc === 'beach';
            const isMtn = loc === 'mountains' || loc.startsWith('peak_');
            const isArena = loc === 'zordarena';
            const isForest = loc === 'forest';

            // Background matches area
            if (isBeach) ctx.fillStyle = '#e0c888';
            else if (isMtn) ctx.fillStyle = '#7a7a6a';
            else if (isArena) ctx.fillStyle = '#3a2040';
            else ctx.fillStyle = '#3a8044';
            ctx.fillRect(x, y, S, S);

            // Door frame color by area
            let frameColor, frameDark, frameLt, handleColor;
            const isIsland = loc === 'island';
            if (isIsland) {
                frameColor = '#6a8040'; frameDark = '#4a6028'; frameLt = '#8aa058'; handleColor = '#f0d040';
            } else if (isBeach) {
                frameColor = '#2a6a90'; frameDark = '#1a4a6a'; frameLt = '#4a90b8'; handleColor = '#f0d040';
            } else if (isMtn) {
                frameColor = '#5a5a50'; frameDark = '#3a3a34'; frameLt = '#7a7a70'; handleColor = '#c0b080';
            } else if (isArena) {
                frameColor = '#6a5090'; frameDark = '#4a3070'; frameLt = '#8a70b0'; handleColor = '#f5c842';
            } else if (isForest) {
                frameColor = '#3a5a28'; frameDark = '#2a4018'; frameLt = '#5a7a40'; handleColor = '#c0a040';
            } else {
                frameColor = '#8a6a30'; frameDark = '#6a4a18'; frameLt = '#7a5a28'; handleColor = '#f0c040';
            }

            // Door frame
            ctx.fillStyle = frameColor;
            ctx.fillRect(x+6, y+2, S-12, S-2);
            // Door
            ctx.fillStyle = frameDark;
            ctx.fillRect(x+10, y+6, S-20, S-8);
            ctx.fillStyle = frameLt;
            ctx.fillRect(x+12, y+8, S-24, S-12);
            // Planks
            ctx.fillStyle = frameDark;
            ctx.fillRect(x+S/2-1, y+6, 2, S-8);
            // Handle
            ctx.fillStyle = handleColor;
            ctx.fillRect(x+S-18, y+S/2-1, 3, 3);
            // Arch
            ctx.fillStyle = frameLt;
            ctx.fillRect(x+8, y, S-16, 5);
        }
        return;
    }

    // === FLOWER ===
    if (tileType === T.FLOWER) {
        const flBg = state.location === 'cave' ? ((col+row)%2===0?'#3d3d5c':'#383856') : state.location === 'beach' || state.location === 'island' ? ((col+row)%2===0?'#e0c888':'#d8c080') : (state.location === 'mountains' || state.location.startsWith('peak_')) ? ((col+row)%2===0?'#7a7868':'#746e60') : ((col+row)%2===0?'#3a8044':'#378040');
        ctx.fillStyle = flBg; ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#2a6830'; ctx.fillRect(x+S/2-1, y+S/2, 2, S/2-2);
        ctx.fillStyle = '#1e5a24'; ctx.fillRect(x+S/2+4, y+S/2+6, 8, 2); // leaf
        const fc = ['#e84393','#ff6b6b','#ffd93d','#6c5ce7'][(col*3+row*7)%4];
        ctx.fillStyle = fc;
        ctx.fillRect(x+S/2-6, y+S/2-10, 12, 12);
        ctx.fillRect(x+S/2-10, y+S/2-6, 20, 4);
        ctx.fillRect(x+S/2-4, y+S/2-14, 8, 4);
        ctx.fillStyle = '#ffd93d'; ctx.fillRect(x+S/2-3, y+S/2-7, 6, 6);
        return;
    }

    // === FENCE ===
    if (tileType === T.FENCE) {
        ctx.fillStyle = state.location === 'cave' ? '#3d3d5c' : state.location === 'beach' || state.location === 'island' ? '#e0c888' : (state.location === 'mountains' || state.location.startsWith('peak_')) ? '#7a7868' : '#3a8044'; ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#5a3c1e';
        ctx.fillRect(x, y+14, S, 8); ctx.fillRect(x, y+32, S, 6);
        ctx.fillRect(x+6, y+6, 6, 36); ctx.fillRect(x+S-12, y+6, 6, 36);
        ctx.fillStyle = '#6a4c2e';
        ctx.fillRect(x+7, y+6, 3, 36); ctx.fillRect(x+S-11, y+6, 3, 36);
        // Post tops
        ctx.fillStyle = '#7a5c3e'; ctx.fillRect(x+5, y+4, 8, 4); ctx.fillRect(x+S-13, y+4, 8, 4);
        return;
    }

    // === SIGN ===
    if (tileType === T.SIGN) {
        const sgBg = state.location === 'cave' ? ((col+row)%2===0?'#3d3d5c':'#383856') : state.location === 'beach' || state.location === 'island' ? ((col+row)%2===0?'#e0c888':'#d8c080') : (state.location === 'mountains' || state.location.startsWith('peak_')) ? ((col+row)%2===0?'#7a7868':'#746e60') : ((col+row)%2===0?'#3a8044':'#378040');
        ctx.fillStyle = sgBg; ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#5a3c1e'; ctx.fillRect(x+S/2-2, y+S/2, 4, S/2);
        ctx.fillStyle = '#c4a060'; ctx.fillRect(x+6, y+8, S-12, 18);
        ctx.fillStyle = '#a08040'; ctx.fillRect(x+8, y+10, S-16, 14);
        ctx.fillStyle = '#8a6a30'; ctx.fillRect(x+10, y+14, S-22, 2); ctx.fillRect(x+10, y+20, S-22, 2);
        return;
    }

    // === CRYSTAL ===
    if (tileType === T.CRYSTAL) {
        ctx.fillStyle = '#3a3858'; ctx.fillRect(x, y, S, S);
        // Crystal shape
        ctx.fillStyle = '#6a40a0'; ctx.fillRect(x+14, y+8, 20, 30);
        ctx.fillStyle = '#8060c0'; ctx.fillRect(x+16, y+6, 16, 26);
        ctx.fillStyle = '#a080e0'; ctx.fillRect(x+18, y+10, 10, 16);
        ctx.fillStyle = '#c0a0f0'; ctx.fillRect(x+20, y+12, 6, 10);
        // Sparkle
        if (Math.sin(state.animFrame*0.08+col+row)>0.4) { ctx.fillStyle='#fff'; ctx.fillRect(x+19, y+11, 3, 3); }
        return;
    }

    // === TEMPLE FLOOR ===
    if (tileType === T.TEMPLE_FL) {
        ctx.fillStyle = (col+row)%2===0?'#4a3f6b':'#443a62';
        ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#3e3560'; ctx.fillRect(x+r(1)*30+4, y+r(2)*30+4, 6, 5);
        ctx.fillStyle = '#524880'; ctx.fillRect(x+r(3)*28+8, y+r(4)*28+8, 4, 4);
        ctx.fillStyle = 'rgba(255,255,255,0.02)';
        if((col+row)%3===0) ctx.fillRect(x+4,y+4,S-8,S-8);
        return;
    }
    if (tileType === T.TEMPLE_W) {
        ctx.fillStyle = '#2a2540'; ctx.fillRect(x, y, S, S);
        const off = (row%2)*(S/2);
        ctx.fillStyle = '#24203a';
        for (let bx=0;bx<S;bx+=S/2) ctx.fillRect(x+((bx+off)%S), y, 2, S);
        ctx.fillRect(x, y+S/2-1, S, 2);
        ctx.fillStyle = '#302a4a'; ctx.fillRect(x+r(1)*26+6, y+r(2)*18+6, 14, 10);
        return;
    }
    if (tileType === T.CARPET) {
        ctx.fillStyle = '#3a2040'; ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#4a2850'; ctx.fillRect(x+3, y+3, S-6, S-6);
        ctx.fillStyle = '#6a5030';
        ctx.fillRect(x+6, y, S-12, 3); ctx.fillRect(x+6, y+S-3, S-12, 3);
        ctx.fillRect(x, y+6, 3, S-12); ctx.fillRect(x+S-3, y+6, 3, S-12);
        // Diamond pattern
        ctx.fillStyle = '#5a3060';
        for (let dy=8;dy<S-8;dy+=12) for(let dx=8;dx<S-8;dx+=12) ctx.fillRect(x+dx,y+dy,4,4);
        return;
    }
    if (tileType === T.PILLAR) {
        ctx.fillStyle = '#4a3f6b'; ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#6a60a0'; ctx.fillRect(x+12, y, 24, S);
        ctx.fillStyle = '#7a70b0'; ctx.fillRect(x+16, y, 16, S);
        ctx.fillStyle = '#8a80c0'; ctx.fillRect(x+20, y+2, 8, S-4);
        // Capital and base
        ctx.fillStyle = '#5a5090'; ctx.fillRect(x+8, y, 32, 8); ctx.fillRect(x+8, y+S-8, 32, 8);
        ctx.fillStyle = '#6a60a0'; ctx.fillRect(x+10, y+1, 28, 4); ctx.fillRect(x+10, y+S-5, 28, 4);
        return;
    }
    if (tileType === T.LAVA) {
        ctx.fillStyle = '#881800'; ctx.fillRect(x, y, S, S);
        const w = Math.sin((state.animFrame*0.04)+col*2+row)*4;
        ctx.fillStyle = '#bb3300'; ctx.fillRect(x+2, y+10+w, S-4, 14);
        ctx.fillStyle = '#dd5500'; ctx.fillRect(x+6, y+14+w, S-12, 8);
        ctx.fillStyle = '#ff8800'; ctx.fillRect(x+10, y+18+w, S-20, 4);
        ctx.fillStyle = '#ffcc44'; ctx.fillRect(x+16, y+20+w, 12, 2);
        // Bubbles
        if (Math.sin(state.animFrame*0.1+col*3+row*7)>0.7) {
            ctx.fillStyle='#ffaa00'; ctx.beginPath();
            ctx.arc(x+r(1)*30+8, y+12+w, 3, 0, Math.PI*2); ctx.fill();
        }
        return;
    }
    if (tileType === T.ICE) {
        ctx.fillStyle = '#88c0e0'; ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#98d0f0'; ctx.fillRect(x+4, y+4, S-8, S-8);
        ctx.fillStyle = '#b0e0f8'; ctx.fillRect(x+r(1)*24+6, y+r(2)*24+6, 10, 6);
        // Frost lines
        ctx.fillStyle = '#c8e8ff';
        ctx.fillRect(x+8, y+r(3)*30+6, 16, 1);
        ctx.fillRect(x+r(4)*20+10, y+8, 1, 14);
        if (Math.sin(state.animFrame*0.05+col+row)>0.5) { ctx.fillStyle='#fff'; ctx.fillRect(x+12, y+12, 3, 3); }
        return;
    }
    if (tileType === T.VOID) {
        ctx.fillStyle = '#04040c'; ctx.fillRect(x, y, S, S);
        const vp = Math.sin(state.animFrame*0.03+col*3+row*5)*0.15+0.1;
        ctx.fillStyle = `rgba(50,0,100,${vp})`; ctx.fillRect(x+6, y+6, S-12, S-12);
        // Particles
        ctx.fillStyle = `rgba(120,60,200,${vp*0.8})`;
        ctx.fillRect(x+Math.sin(state.animFrame*0.07+col)*12+S/2, y+Math.cos(state.animFrame*0.09+row)*10+S/2, 2, 2);
        return;
    }
    if (tileType === T.PORTAL) {
        ctx.fillStyle = '#2d1a4a'; ctx.fillRect(x, y, S, S);
        const p = Math.sin(state.animFrame*0.06+col)*0.2+0.5;
        for (let ring = 3; ring > 0; ring--) {
            ctx.fillStyle = `rgba(${120+ring*30}, ${60+ring*20}, ${180+ring*20}, ${p*0.4})`;
            ctx.beginPath(); ctx.arc(x+S/2, y+S/2, ring*6, 0, Math.PI*2); ctx.fill();
        }
        ctx.fillStyle = '#fff'; ctx.fillRect(x+S/2-1, y+S/2-1, 3, 3);
        return;
    }
    if (tileType === T.STAIRS_UP || tileType === T.STAIRS_DN) {
        ctx.fillStyle = '#4a3f6b'; ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#c4a060';
        for (let s=0; s<5; s++) {
            const sy3 = tileType===T.STAIRS_UP ? y+s*9 : y+S-10-s*9;
            ctx.fillRect(x+4+s*3, sy3, S-8-s*6, 8);
            ctx.fillStyle = '#a88848'; ctx.fillRect(x+4+s*3, sy3+6, S-8-s*6, 2);
            ctx.fillStyle = '#c4a060';
        }
        return;
    }
    if (tileType === T.BOOKSHELF) {
        ctx.fillStyle = '#3a2510'; ctx.fillRect(x, y, S, S);
        ctx.fillStyle = '#4a3520'; ctx.fillRect(x+2, y+2, S-4, S-4);
        const bc = ['#b03030','#3050a0','#30a050','#a0a030','#7040a0','#a06020'];
        for (let by=4; by<S-4; by+=8) for (let bx=4; bx<S-6; bx+=7) {
            ctx.fillStyle = bc[(bx+by*3+col)%bc.length];
            ctx.fillRect(x+bx, y+by, 6, 7);
            ctx.fillStyle = 'rgba(0,0,0,0.15)'; ctx.fillRect(x+bx, y+by+5, 6, 2);
        }
        return;
    }
    if (tileType === T.STATUE) {
        ctx.fillStyle = '#4a3f6b'; ctx.fillRect(x, y, S, S);
        // Base
        ctx.fillStyle = '#606060'; ctx.fillRect(x+10, y+S-12, 28, 12);
        // Body
        ctx.fillStyle = '#787878'; ctx.fillRect(x+16, y+14, 16, 24);
        // Head
        ctx.fillStyle = '#888'; ctx.fillRect(x+18, y+6, 12, 12);
        ctx.fillStyle = '#999'; ctx.fillRect(x+20, y+8, 8, 8);
        // Arms
        ctx.fillStyle = '#707070'; ctx.fillRect(x+10, y+18, 8, 4); ctx.fillRect(x+30, y+18, 8, 4);
        return;
    }

    // === MTN_GROUND ===
    if (tileType === T.MTN_GROUND) {
        ctx.fillStyle = (col + row) % 2 === 0 ? '#7a7868' : '#746e60';
        ctx.fillRect(x, y, S, S);
        // Rocky texture
        for (let dy = 0; dy < S; dy += 6) for (let dx = 0; dx < S; dx += 7) {
            if ((dx + dy + col * 5) % 12 === 0) { ctx.fillStyle = '#686858'; ctx.fillRect(x+dx, y+dy, 5, 4); }
            if ((dx + dy + row * 3) % 14 === 0) { ctx.fillStyle = '#8a8878'; ctx.fillRect(x+dx, y+dy, 3, 3); }
        }
        ctx.fillStyle = '#605e50'; ctx.fillRect(x+r(1)*30+4, y+r(2)*30+4, 6, 4);
        // Gravel
        if (r(5) > 0.5) {
            ctx.fillStyle = '#5a5848'; ctx.fillRect(x+r(6)*36+4, y+r(7)*36+4, 3, 3);
        }
        return;
    }

    // === MTN_WALL ===
    if (tileType === T.MTN_WALL) {
        ctx.fillStyle = '#4a4a42'; ctx.fillRect(x, y, S, S);
        // Layered rock face
        for (let dy = 0; dy < S; dy += 8) {
            const off = (row % 2) * 12;
            for (let dx = 0; dx < S; dx += 16) {
                ctx.fillStyle = '#3e3e38';
                ctx.fillRect(x + (dx + off) % S, y + dy, 14, 7);
                ctx.fillStyle = '#545448';
                ctx.fillRect(x + (dx + off) % S + 1, y + dy + 1, 12, 5);
            }
        }
        // Cracks
        ctx.fillStyle = '#2e2e28'; ctx.fillRect(x+r(1)*28+6, y+r(2)*28+6, 1, 12);
        ctx.fillRect(x+r(3)*20+10, y+r(4)*20+10, 8, 1);
        return;
    }

    // === SNOW ===
    if (tileType === T.SNOW) {
        ctx.fillStyle = (col + row) % 2 === 0 ? '#e4eaf0' : '#dce2e8';
        ctx.fillRect(x, y, S, S);
        // Snow sparkle texture
        for (let dy = 0; dy < S; dy += 6) for (let dx = 0; dx < S; dx += 6) {
            if ((dx + dy + col * 7) % 14 === 0) { ctx.fillStyle = '#f0f4f8'; ctx.fillRect(x+dx, y+dy, 4, 3); }
        }
        // Sparkle
        if (Math.sin(state.animFrame * 0.08 + col * 2 + row * 3) > 0.7) {
            ctx.fillStyle = '#fff'; ctx.fillRect(x + r(1) * 30 + 8, y + r(2) * 30 + 8, 2, 2);
        }
        // Subtle shadow
        ctx.fillStyle = '#c8d0d8'; ctx.fillRect(x+r(3)*28+8, y+r(4)*28+8, 8, 4);
        return;
    }

    // === PINE ===
    if (tileType === T.PINE) {
        // Mountain ground base
        ctx.fillStyle = '#7a7868'; ctx.fillRect(x, y, S, S);
        // Trunk
        ctx.fillStyle = '#4a3018'; ctx.fillRect(x + S/2 - 3, y + S * 0.6, 6, S * 0.4);
        ctx.fillStyle = '#5a4028'; ctx.fillRect(x + S/2 - 2, y + S * 0.62, 4, S * 0.38);
        // Triangular foliage layers
        ctx.fillStyle = '#1a4a20';
        ctx.fillRect(x + 4, y + S * 0.45, S - 8, 8);
        ctx.fillRect(x + 8, y + S * 0.3, S - 16, 8);
        ctx.fillRect(x + 12, y + S * 0.18, S - 24, 6);
        ctx.fillStyle = '#245828';
        ctx.fillRect(x + 6, y + S * 0.48, S - 12, 5);
        ctx.fillRect(x + 10, y + S * 0.33, S - 20, 5);
        ctx.fillRect(x + 14, y + S * 0.2, S - 28, 4);
        // Snow on top
        ctx.fillStyle = '#dce4ec';
        ctx.fillRect(x + 14, y + S * 0.16, S - 28, 3);
        ctx.fillRect(x + 10, y + S * 0.3, 4, 2);
        return;
    }

    // === SAND ===
    if (tileType === T.SAND) {
        ctx.fillStyle = (col + row) % 2 === 0 ? '#e0c888' : '#d8c080';
        ctx.fillRect(x, y, S, S);
        // Sandy texture
        for (let dy = 0; dy < S; dy += 5) for (let dx = 0; dx < S; dx += 6) {
            if ((dx + dy + col * 3) % 10 === 0) { ctx.fillStyle = '#d0b870'; ctx.fillRect(x+dx, y+dy, 4, 3); }
            if ((dx + dy + row * 7) % 14 === 0) { ctx.fillStyle = '#e8d898'; ctx.fillRect(x+dx, y+dy, 3, 2); }
        }
        // Occasional dark grain
        ctx.fillStyle = '#c8a860'; ctx.fillRect(x+r(1)*30+4, y+r(2)*30+4, 5, 3);
        return;
    }

    // === SEASHELL ===
    if (tileType === T.SEASHELL) {
        // Sand base
        ctx.fillStyle = (col + row) % 2 === 0 ? '#e0c888' : '#d8c080';
        ctx.fillRect(x, y, S, S);
        for (let dy = 0; dy < S; dy += 5) for (let dx = 0; dx < S; dx += 6) {
            if ((dx + dy + col * 3) % 10 === 0) { ctx.fillStyle = '#d0b870'; ctx.fillRect(x+dx, y+dy, 4, 3); }
        }
        // Shell
        ctx.fillStyle = '#f0c8a0';
        ctx.beginPath(); ctx.arc(x + S/2, y + S/2 + 4, 8, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#e8b888';
        ctx.beginPath(); ctx.arc(x + S/2, y + S/2 + 4, 5, 0, Math.PI * 2); ctx.fill();
        ctx.fillStyle = '#f8d8c0';
        ctx.fillRect(x + S/2 - 1, y + S/2 + 2, 3, 3);
        return;
    }

    // === PALM ===
    if (tileType === T.PALM) {
        // Sand base
        ctx.fillStyle = '#e0c888'; ctx.fillRect(x, y, S, S);
        // Trunk
        ctx.fillStyle = '#6a4a28'; ctx.fillRect(x + S/2 - 3, y + 16, 6, S - 16);
        ctx.fillStyle = '#7a5a38'; ctx.fillRect(x + S/2 - 2, y + 18, 4, S - 18);
        // Trunk rings
        ctx.fillStyle = '#5a3a18';
        for (let ty = 20; ty < S - 4; ty += 6) ctx.fillRect(x + S/2 - 3, y + ty, 6, 2);
        // Fronds (leaf clusters)
        ctx.fillStyle = '#2a7030';
        ctx.fillRect(x + 2, y + 6, 18, 8);
        ctx.fillRect(x + S/2 + 2, y + 4, 18, 8);
        ctx.fillRect(x + 6, y + 2, 12, 6);
        ctx.fillStyle = '#3a8040';
        ctx.fillRect(x + 4, y + 8, 14, 5);
        ctx.fillRect(x + S/2, y + 6, 14, 5);
        // Coconuts
        ctx.fillStyle = '#5a3818'; ctx.fillRect(x + S/2 - 1, y + 13, 4, 4);
        ctx.fillStyle = '#6a4828'; ctx.fillRect(x + S/2 + 3, y + 14, 3, 3);
        return;
    }

    // === DOCK ===
    if (tileType === T.DOCK) {
        // Water underneath
        ctx.fillStyle = '#165880'; ctx.fillRect(x, y, S, S);
        for (let dy = 0; dy < S; dy += 5) {
            const w = Math.sin((state.animFrame*0.04) + col*0.7 + dy*0.15) * 5;
            ctx.fillStyle = '#1e6a98'; ctx.fillRect(x, y+dy+w, S, 3);
        }
        // Planks
        ctx.fillStyle = '#8b6e4e'; ctx.fillRect(x + 4, y, S - 8, S);
        ctx.fillStyle = '#7a5e3e';
        for (let dy = 0; dy < S; dy += 8) ctx.fillRect(x + 4, y + dy, S - 8, 2);
        // Side rails
        ctx.fillStyle = '#6a4e2e'; ctx.fillRect(x + 3, y, 2, S); ctx.fillRect(x + S - 5, y, 2, S);
        return;
    }

    // DEFAULT
    ctx.fillStyle = TILE_COLORS[tileType] || '#333';
    ctx.fillRect(x, y, S, S);
}

function drawPlayer() {
    const cx = state.playerCol * TILE + TILE / 2;
    const cy = state.playerRow * TILE + TILE / 2 + 4;
    // Shadow
    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath();
    ctx.ellipse(cx, cy + 22, 12, 4, 0, 0, Math.PI * 2);
    ctx.fill();
    const isMoving = keys['arrowup'] || keys['arrowdown'] || keys['arrowleft'] || keys['arrowright'] || keys['w'] || keys['a'] || keys['s'] || keys['d'];
    drawCharSprite(ctx, cx, cy, state.character, state.walkFrame, 1.5, isMoving);
}

function drawNPCs() {
    const npcs = MAP_NPCS[state.location];
    if (!npcs) return;

    // NPC robe colors
    const npcColors = ['#4060a0', '#a04060', '#40a060', '#a08040', '#8040a0'];
    const npcHair = ['#aaaaaa', '#4a2a1a', '#1a1a3a', '#6a4a2a', '#2a1a2a'];

    npcs.forEach(npcPlacement => {
        const npc = NPCS[npcPlacement.npcIndex];
        const cx = npcPlacement.col * TILE + TILE / 2;
        const cy = npcPlacement.row * TILE + TILE / 2 + 2;
        const ni = npcPlacement.npcIndex;

        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(cx, cy + 16, 8, 3, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw NPC as pixel character
        const fakeChar = {
            color: npcColors[ni % npcColors.length],
            hair: npcHair[ni % npcHair.length]
        };
        // Use frame 0 for standing still (no leg animation)
        drawCharSprite(ctx, cx, cy, fakeChar, 0, 1.5);

        // Idle animations (subtle, per NPC)
        const P = 1.5; // sprite scale
        const af = state.animFrame;

        if (ni === 0) {
            // Elder Tautology: slowly looks left and right (eyes shift)
            const lookDir = Math.sin(af * 0.008) * 2;
            ctx.fillStyle = '#222';
            ctx.fillRect(cx - 3 * P + lookDir, cy - 6 * P, 2 * P, 2 * P);
            ctx.fillRect(cx + 2 * P + lookDir, cy - 6 * P, 2 * P, 2 * P);
        } else if (ni === 1) {
            // Merchant Mira: taps foot every ~10 seconds
            const cycle = af % 600; // 10 sec
            if (cycle > 540 && cycle < 570) {
                const tap = Math.sin((cycle - 540) * 0.3) * 2;
                ctx.fillStyle = '#3d2b1a';
                ctx.fillRect(cx + 1 * P, cy + 15 * P + tap, 4 * P, 2 * P);
            }
        } else if (ni === 2) {
            // Scout Axiom: scratches head every ~12 seconds
            const cycle = af % 720;
            if (cycle > 640 && cycle < 700) {
                const scratch = Math.sin((cycle - 640) * 0.4) * 2;
                ctx.fillStyle = fakeChar.color; // sleeve color
                ctx.fillRect(cx + 4 * P, cy - 10 * P + scratch, 3 * P, 3 * P);
                // Hand
                ctx.fillStyle = '#ffd5a3';
                ctx.fillRect(cx + 5 * P, cy - 11 * P + scratch, 2 * P, 2 * P);
            }
        } else if (ni === 3) {
            // Al-Muṣawwir: shifts weight side to side
            const lean = Math.sin(af * 0.005) * 1;
            ctx.save();
            ctx.translate(cx + lean, cy);
            ctx.translate(-cx, -cy);
            // Just a subtle body lean - redraw torso overlay
            ctx.fillStyle = fakeChar.color;
            ctx.globalAlpha = 0.3;
            ctx.fillRect(cx - 6 * P + lean * 2, cy + 1 * P, 12 * P, 2 * P);
            ctx.globalAlpha = 1;
            ctx.restore();
        } else if (ni === 4) {
            // ZordTamer Kira: looks around nervously (head bobs + blinks)
            const lookCycle = af % 480;
            // Head bob
            const bob = lookCycle > 400 && lookCycle < 440 ? Math.sin((lookCycle - 400) * 0.2) * 1.5 : 0;
            // Blink every ~8 seconds
            const blinkCycle = af % 480;
            if (blinkCycle > 460 && blinkCycle < 468) {
                // Closed eyes (skin color over eyes)
                ctx.fillStyle = '#ffd5a3';
                ctx.fillRect(cx - 3 * P, cy - 6 * P + bob, 3 * P, 2 * P);
                ctx.fillRect(cx + 1 * P, cy - 6 * P + bob, 3 * P, 2 * P);
            }
            // Occasionally glance to the side
            if (lookCycle > 200 && lookCycle < 280) {
                const glance = 2;
                ctx.fillStyle = '#222';
                ctx.fillRect(cx - 3 * P + glance, cy - 6 * P, 1 * P, 2 * P);
                ctx.fillRect(cx + 2 * P + glance, cy - 6 * P, 1 * P, 2 * P);
            }
        }

        // Name tag
        ctx.font = '7px "Press Start 2P", monospace';
        const measured = ctx.measureText(npc.name);
        const nameWidth = measured.width + 12;
        const nx = cx - nameWidth / 2;
        const ny = npcPlacement.row * TILE - 12;
        ctx.fillStyle = 'rgba(0,0,0,0.9)';
        ctx.fillRect(nx, ny, nameWidth, 14);
        ctx.strokeStyle = 'rgba(245, 200, 66, 0.5)';
        ctx.lineWidth = 1;
        ctx.strokeRect(nx, ny, nameWidth, 14);
        ctx.fillStyle = '#f5c842';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(npc.name, cx, ny + 7);
    });
}

// Pre-render battle sprites to small offscreen canvases for overworld use
const _overworldSpriteCache = {};
function buildOverworldSprites() {
    // Collect all unique enemy indices used in zones
    const indices = new Set();
    for (const loc of Object.keys(ENEMY_ZONES)) {
        ENEMY_ZONES[loc].forEach(z => indices.add(z.enemyIndex));
    }
    indices.forEach(idx => {
        const enemy = ENEMIES[idx];
        if (!enemy) return;
        const srcSize = 100; // render area for battle sprite
        const oc = document.createElement('canvas');
        oc.width = srcSize; oc.height = srcSize;
        const c = oc.getContext('2d');
        // Draw battle sprite centered, frame=0 (no animation)
        drawBattleEnemy(c, srcSize / 2, srcSize / 2 - 5, enemy, 0);
        _overworldSpriteCache[idx] = oc;
    });
}

function drawEnemies() {
    const zones = ENEMY_ZONES[state.location];
    const positions = enemyPos[state.location];
    if (!zones || !positions) return;

    // Lazy init: build sprites on first call
    if (Object.keys(_overworldSpriteCache).length === 0) buildOverworldSprites();

    zones.forEach((z, i) => {
        const key = `${state.location}_${i}`;
        if (state.defeatedZones.has(key)) return;

        const ep = positions[i];
        const bob = Math.sin(state.animFrame * 0.06 + i * 2) * 2;

        // Danger glow
        const pulse = Math.sin(state.animFrame * 0.08 + i) * 0.12 + 0.15;
        ctx.fillStyle = `rgba(233, 69, 96, ${pulse})`;
        ctx.beginPath();
        ctx.ellipse(ep.x, ep.y + bob, 18, 18, 0, 0, Math.PI * 2);
        ctx.fill();

        // Shadow
        ctx.fillStyle = 'rgba(0,0,0,0.3)';
        ctx.beginPath();
        ctx.ellipse(ep.x, ep.y + 18, 12, 4, 0, 0, Math.PI * 2);
        ctx.fill();

        // Draw cached sprite (100x100 source → 36x36 on screen)
        const sprite = _overworldSpriteCache[z.enemyIndex];
        if (sprite) {
            ctx.drawImage(sprite, 0, 0, 100, 100, ep.x - 18, ep.y - 18 + bob, 36, 36);
        }
    });
}

function render() {
    const map = MAPS[state.location];
    if (!map) return;

    ctx.clearRect(0, 0, CANVAS_W, CANVAS_H);

    // --- Draw HUD bar at top ---
    drawCanvasHUD();

    // --- Offset everything below HUD ---
    ctx.save();
    ctx.translate(0, HUD_H);

    // Draw tiles
    for (let r = 0; r < ROWS; r++) {
        for (let c = 0; c < COLS; c++) {
            drawTile(c, r, map[r][c]);
        }
    }

    // Draw gems
    drawGems();

    // Draw enemies
    drawEnemies();

    // Draw NPCs
    drawNPCs();

    // Draw player
    drawPlayer();

    // Draw interaction prompt on canvas
    drawInteractPrompt();

    ctx.restore();
}

function drawCanvasHUD() {
    // Background bar
    ctx.fillStyle = '#08081a';
    ctx.fillRect(0, 0, CANVAS_W, HUD_H);
    ctx.fillStyle = '#2a2a5a';
    ctx.fillRect(0, HUD_H - 1, CANVAS_W, 1);

    ctx.font = '10px "Press Start 2P", monospace';
    ctx.textBaseline = 'middle';
    const y = HUD_H / 2;

    // Name + Level
    ctx.fillStyle = '#f5c842';
    ctx.textAlign = 'left';
    ctx.fillText(state.name, 8, y);
    const nameW = ctx.measureText(state.name).width;
    ctx.fillStyle = '#4ecca3';
    ctx.font = '7px "Press Start 2P", monospace';
    ctx.fillText(`Lv.${state.playerLevel}`, 12 + nameW, y);
    ctx.font = '10px "Press Start 2P", monospace';

    // HP bar
    const hpBarX = 120, hpBarW = 80;
    ctx.fillStyle = '#1a1a2e';
    ctx.fillRect(hpBarX, y - 5, hpBarW, 10);
    const hpPct = state.hp / state.maxHp;
    ctx.fillStyle = hpPct > 0.3 ? '#4ecca3' : '#e94560';
    ctx.fillRect(hpBarX, y - 5, hpBarW * hpPct, 10);
    ctx.strokeStyle = '#3a3a5a';
    ctx.lineWidth = 1;
    ctx.strokeRect(hpBarX, y - 5, hpBarW, 10);
    ctx.fillStyle = '#ccc';
    ctx.font = '7px "Press Start 2P", monospace';
    ctx.fillText(`${state.hp}/${state.maxHp}`, hpBarX + hpBarW + 4, y);

    // Location (center)
    ctx.textAlign = 'center';
    ctx.fillStyle = '#8888aa';
    ctx.font = '8px "Press Start 2P", monospace';
    ctx.fillText(getLocationName(state.location), CANVAS_W / 2, y);

    // Rubies (right)
    ctx.textAlign = 'right';
    ctx.fillStyle = '#e94560';
    ctx.font = '9px "Press Start 2P", monospace';
    ctx.fillText(`${state.rubies} Rubies`, CANVAS_W - 8, y);
}

function drawInteractPrompt() {
    const promptEl = document.getElementById('interact-prompt');
    if (promptEl.style.display === 'none') return;
    let text = document.getElementById('interact-text').textContent;
    if (!text) return;
    // The on-screen buttons replace the keys
    if (document.body.classList.contains('touch-on')) text = text.replace(/^\s*\[[^\]]*\]\s*/, '');

    ctx.font = '8px "Press Start 2P", monospace';
    const tw = ctx.measureText(text).width + 16;
    const px = (COLS * TILE) / 2 - tw / 2;
    const py = ROWS * TILE - 40;

    ctx.fillStyle = 'rgba(0,0,0,0.85)';
    ctx.fillRect(px, py, tw, 20);
    ctx.strokeStyle = '#f5c842';
    ctx.lineWidth = 1;
    ctx.strokeRect(px, py, tw, 20);
    ctx.fillStyle = '#f5c842';
    ctx.textAlign = 'center';
    ctx.textBaseline = 'middle';
    ctx.fillText(text, (COLS * TILE) / 2, py + 10);
}

// ============================================================
// TURN-BASED ZORD BATTLE
// ============================================================
let zordBattle = null;

function startZordBattle() {
    // Let player pick which bench Zord to deploy
    const benchZords = state.zordBench.map(i => state.zordList[i]).filter(z => z && z.currentHp > 0);
    if (benchZords.length === 0) {
        // No healthy Zords, go back to action battle
        battle.running = true;
        battleLoop();
        return;
    }

    // If only one, deploy automatically. Otherwise show picker.
    if (benchZords.length === 1) {
        deployZord(state.zordBench.find(i => state.zordList[i].currentHp > 0));
    } else {
        showZordPicker();
    }
}

function showZordPicker() {
    showScreen('zordbattle');
    const container = document.getElementById('zb-actions');
    container.innerHTML = '';

    const currentFainted = zordBattle && zordBattle.playerZord && zordBattle.playerZord.currentHp <= 0;
    const isArena = zordBattle && zordBattle.isArena;

    document.getElementById('zb-log').innerHTML = `<div class="zb-log-line">${currentFainted ? t('yourZordFainted') : t('chooseZord')}</div>`;
    const pCanvas = document.getElementById('zb-player-sprite');
    if (pCanvas) { const pc = pCanvas.getContext('2d'); pc.clearRect(0, 0, pCanvas.width, pCanvas.height); }
    if (!isArena && !(zordBattle && currentFainted) && state.currentEnemy) document.getElementById('zb-enemy-name-tag').textContent = state.currentEnemy.name;
    document.getElementById('zb-player-name-tag').textContent = '???';
    document.getElementById('zb-player-level-tag').textContent = '';
    document.getElementById('zb-player-hp-bar').style.width = '0%';
    document.getElementById('zb-player-hp-text').textContent = '';

    const aliveOnBench = state.zordBench.filter(idx => {
        const z = state.zordList[idx];
        return z && z.currentHp > 0;
    });

    aliveOnBench.forEach(idx => {
        const z = state.zordList[idx];
        const el = ELEMENTS[z.element];
        const btn = document.createElement('button');
        btn.className = 'btn btn-choice';
        btn.innerHTML = `${zordSpriteHTML(z.species||z.nickname, z.element, 24)} ${escapeHtml(z.nickname)} Lv.${z.level} <span style="color:${el.color}">${el.icon}${el.name}</span> HP:${z.currentHp}/${z.maxHp}`;
        btn.addEventListener('click', () => {
            if (isArena) {
                startArenaZordBattle(idx);
            } else {
                deployZord(idx);
            }
        });
        container.appendChild(btn);
    });

    // Only show cancel if the current Zord is still alive (voluntary switch) and not arena
    if (!currentFainted && !isArena && battle) {
        const backBtn = document.createElement('button');
        backBtn.className = 'btn btn-secondary';
        backBtn.textContent = t('fightYourself');
        backBtn.addEventListener('click', () => {
            showScreen('battle');
            battle.running = true;
            battleLoop();
        });
        container.appendChild(backBtn);
    }
}

function deployZord(zordIdx) {
    showScreen('zordbattle');
    const playerZord = state.zordList[zordIdx];
    const enemy = state.currentEnemy;
    const enemyEl = ELEMENTS[enemy.element];

    // Create enemy Zord-like stats
    const enemyZord = {
        nickname: enemy.name,
        sprite: enemy.sprite,
        maxHp: battle ? battle.enemyHp : enemy.hp,  // use remaining HP from action battle
        currentHp: battle ? battle.enemyHp : enemy.hp,
        attack: enemy.attack,
        element: enemy.element,
        power: { ...enemy.power },
        level: Math.max(1, Math.floor(enemy.hp / 20))
    };

    zordBattle = {
        playerZord: playerZord,
        playerZordIdx: zordIdx,
        enemyZord: enemyZord,
        turn: 'player',
        log: [`${playerZord.nickname} was deployed against ${enemy.name}!`],
        over: false,
        _frame: 0
    };
    // Start sprite animation loop
    startZordBattleAnimation();

    renderZordBattle();
}

function getHpClass(pct) {
    if (pct < 20) return 'low';
    if (pct < 50) return 'medium';
    return '';
}

let _zbAnimId = null;
function startZordBattleAnimation() {
    if (_zbAnimId) cancelAnimationFrame(_zbAnimId);
    function zbAnim() {
        if (!zordBattle || state.screen !== 'zordbattle') { _zbAnimId = null; return; }
        zordBattle._frame = (zordBattle._frame || 0) + 1;
        // Redraw sprites only (not full UI)
        const ez = zordBattle.enemyZord;
        const pz = zordBattle.playerZord;
        const eCanvas = document.getElementById('zb-enemy-sprite');
        const pCanvas = document.getElementById('zb-player-sprite');
        if (eCanvas && ez) {
            const eCtx = eCanvas.getContext('2d');
            eCtx.clearRect(0, 0, eCanvas.width, eCanvas.height);
            eCtx.save();
            // Flip enemy to face left (toward center)
            eCtx.translate(eCanvas.width, 0); eCtx.scale(-2, 2);
            drawBattleEnemy(eCtx, 60, 65, { name: ez.species || ez.nickname, element: ez.element }, zordBattle._frame);
            eCtx.restore();
        }
        if (pCanvas && pz) {
            const pCtx = pCanvas.getContext('2d');
            pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
            pCtx.save();
            // Player faces right (toward center) — no flip needed, default faces right
            pCtx.scale(2, 2);
            drawBattleEnemy(pCtx, 70, 75, { name: pz.species || pz.nickname, element: pz.element }, zordBattle._frame);
            pCtx.restore();
        }
        _zbAnimId = requestAnimationFrame(zbAnim);
    }
    _zbAnimId = requestAnimationFrame(zbAnim);
}

function getZordBattleBackground(loc) {
    const bgs = {
        cave:       'linear-gradient(180deg, #2a2a3e 0%, #1a1a2e 40%, #3d3d5c 60%, #2a2840 60%, #1e1e30 100%)',
        town:       'linear-gradient(180deg, #88b8e0 0%, #a0c8e0 30%, #6aaa70 55%, #c4a663 60%, #b09858 100%)',
        forest:     'linear-gradient(180deg, #4a7848 0%, #3a6838 35%, #2d5a27 55%, #5a7040 60%, #4a6030 100%)',
        beach:      'linear-gradient(180deg, #4aa0d0 0%, #60b8e0 30%, #e0c888 55%, #e8d5a3 60%, #d4c090 100%)',
        mountains:  'linear-gradient(180deg, #708898 0%, #8898a8 30%, #6a6a5a 55%, #7a7a6a 60%, #5a5a50 100%)',
        zordarena:  'linear-gradient(180deg, #3a2040 0%, #4a2850 30%, #5a3060 55%, #4a2850 60%, #3a2040 100%)',
        island:     'linear-gradient(180deg, #40a0d0 0%, #60c0e0 30%, #3a8044 50%, #e0c888 60%, #d0b878 100%)'
    };
    // Peak floors
    if (loc && loc.startsWith('peak_')) return 'linear-gradient(180deg, #90a0b0 0%, #a0b0c0 30%, #6a6a5a 55%, #808878 60%, #5a5a50 100%)';
    // Temple floors
    if (loc && loc.startsWith('temple_')) return 'linear-gradient(180deg, #1a0a2e 0%, #2d1a4a 30%, #4a3f6b 55%, #3a3050 60%, #2a2040 100%)';
    return bgs[loc] || bgs.town;
}

function renderZordBattle() {
    const zb = zordBattle;
    const pz = zb.playerZord;
    const ez = zb.enemyZord;
    const pEl = ELEMENTS[pz.element];
    const eEl = ELEMENTS[ez.element];

    // Set area-based background
    document.querySelector('.zb-scene').style.background = getZordBattleBackground(state.location);

    // Enemy info (top-left box)
    document.getElementById('zb-enemy-name-tag').textContent = ez.nickname;
    document.getElementById('zb-enemy-level-tag').textContent = `:L${ez.level}`;
    const eHpPct = Math.max(0, (ez.currentHp / ez.maxHp) * 100);
    const eBar = document.getElementById('zb-enemy-hp-bar');
    eBar.style.width = eHpPct + '%';
    eBar.className = 'zb-hp-fill ' + getHpClass(eHpPct);
    document.getElementById('zb-enemy-hp-text').textContent = `${ez.currentHp} / ${ez.maxHp}`;

    // Enemy sprite (top-right) — flipped to face left toward center
    const eCanvas = document.getElementById('zb-enemy-sprite');
    const eCtx = eCanvas.getContext('2d');
    eCtx.clearRect(0, 0, eCanvas.width, eCanvas.height);
    eCtx.save(); eCtx.translate(eCanvas.width, 0); eCtx.scale(-2, 2);
    drawBattleEnemy(eCtx, 60, 65, { name: ez.species || ez.nickname, element: ez.element }, zb._frame || 0);
    eCtx.restore();

    // Player info (bottom-right box)
    document.getElementById('zb-player-name-tag').textContent = escapeHtml(pz.nickname);
    document.getElementById('zb-player-level-tag').textContent = `:L${pz.level}`;
    const pHpPct = Math.max(0, (pz.currentHp / pz.maxHp) * 100);
    const pBar = document.getElementById('zb-player-hp-bar');
    pBar.style.width = pHpPct + '%';
    pBar.className = 'zb-hp-fill ' + getHpClass(pHpPct);
    document.getElementById('zb-player-hp-text').textContent = `${pz.currentHp} / ${pz.maxHp}`;

    // Player sprite (bottom-left) — draw pixel art on canvas (animation loop handles ongoing frames)
    const pCanvas = document.getElementById('zb-player-sprite');
    const pCtx = pCanvas.getContext('2d');
    pCtx.clearRect(0, 0, pCanvas.width, pCanvas.height);
    pCtx.save(); pCtx.scale(2, 2);
    drawBattleEnemy(pCtx, 70, 75, { name: pz.species || pz.nickname, element: pz.element }, zb._frame || 0);
    pCtx.restore();

    // Log
    const logEl = document.getElementById('zb-log');
    logEl.innerHTML = zb.log.slice(-4).map(line => `<div class="zb-log-line">${line}</div>`).join('');
    logEl.scrollTop = logEl.scrollHeight;

    // Actions
    const actionsEl = document.getElementById('zb-actions');
    actionsEl.innerHTML = '';

    if (zb.over) return;
    if (zb.turn !== 'player') return;

    // FIGHT
    const atkBtn = document.createElement('button');
    atkBtn.className = 'btn btn-primary';
    atkBtn.innerHTML = `&#9654;${t('fight')}`;
    atkBtn.addEventListener('click', () => {
        // Show attack sub-menu
        actionsEl.innerHTML = '';
        const basicBtn = document.createElement('button');
        basicBtn.className = 'btn btn-choice';
        basicBtn.textContent = `${t('attack')} (${pz.attack} dmg)`;
        basicBtn.addEventListener('click', () => zordDoTurn('attack'));
        actionsEl.appendChild(basicBtn);

        const pwrBtn2 = document.createElement('button');
        pwrBtn2.className = 'btn btn-choice';
        pwrBtn2.innerHTML = `${pEl.icon} ${escapeHtml(pz.power.name)} (${pz.power.damage})`;
        pwrBtn2.addEventListener('click', () => zordDoTurn('power'));
        actionsEl.appendChild(pwrBtn2);

        const backBtn2 = document.createElement('button');
        backBtn2.className = 'btn btn-choice';
        backBtn2.textContent = t('back');
        backBtn2.addEventListener('click', () => renderZordBattle());
        actionsEl.appendChild(backBtn2);
    });
    actionsEl.appendChild(atkBtn);

    // ZORD (switch)
    const otherBench = state.zordBench.filter(i => i !== zb.playerZordIdx && state.zordList[i].currentHp > 0);
    const switchBtn = document.createElement('button');
    switchBtn.className = 'btn btn-secondary';
    switchBtn.textContent = t('zord');
    switchBtn.disabled = otherBench.length === 0;
    switchBtn.style.opacity = otherBench.length > 0 ? '1' : '0.4';
    switchBtn.addEventListener('click', () => {
        if (otherBench.length > 0) showZordPicker();
    });
    actionsEl.appendChild(switchBtn);

    // ITEM (placeholder / potion)
    const itemBtn = document.createElement('button');
    itemBtn.className = 'btn btn-secondary';
    itemBtn.textContent = t('item');
    itemBtn.addEventListener('click', () => {
        actionsEl.innerHTML = '';
        const potions = state.inventory.potion || 0;
        if (potions > 0 && pz.currentHp < pz.maxHp) {
            const potBtn = document.createElement('button');
            potBtn.className = 'btn btn-choice';
            potBtn.textContent = `Potion x${potions} (Heal 30 HP)`;
            potBtn.addEventListener('click', () => {
                state.inventory.potion--;
                const healed = Math.min(30, pz.maxHp - pz.currentHp);
                pz.currentHp += healed;
                zb.log.push(`Used Potion! ${escapeHtml(pz.nickname)} healed ${healed} HP!`);
                playSound('gem');
                // Enemy turn after using item
                zb.turn = 'enemy';
                renderZordBattle();
                setTimeout(() => zordDoEnemyTurn(), 800);
            });
            actionsEl.appendChild(potBtn);
        } else {
            const emptyBtn = document.createElement('button');
            emptyBtn.className = 'btn btn-choice';
            emptyBtn.textContent = potions > 0 ? 'HP is full' : 'No items';
            emptyBtn.disabled = true;
            emptyBtn.style.opacity = '0.4';
            actionsEl.appendChild(emptyBtn);
        }
        const backBtn3 = document.createElement('button');
        backBtn3.className = 'btn btn-choice';
        backBtn3.textContent = t('back');
        backBtn3.addEventListener('click', () => renderZordBattle());
        actionsEl.appendChild(backBtn3);
    });
    actionsEl.appendChild(itemBtn);

    // RUN
    const runBtn = document.createElement('button');
    runBtn.className = 'btn btn-secondary';
    runBtn.textContent = t('run');
    runBtn.addEventListener('click', () => {
        if (zb.isArena) {
            zb.log.push('Can\'t run from an Arena battle!');
            renderZordBattle();
        } else if (battle) {
            battle.enemyHp = zb.enemyZord.currentHp;
            showScreen('battle');
            battle.running = true;
            battleLoop();
            zordBattle = null;
        } else {
            zordBattle = null;
            showScreen('game');
            updateHUD();
        }
    });
    actionsEl.appendChild(runBtn);
}

function zordDoTurn(action) {
    const zb = zordBattle;
    const pz = zb.playerZord;
    const ez = zb.enemyZord;
    const pEl = ELEMENTS[pz.element];
    const eEl = ELEMENTS[ez.element];

    // --- PLAYER TURN ---
    let playerDmg = 0;
    if (action === 'attack') {
        playerDmg = Math.max(1, pz.attack + Math.floor(Math.random() * 3) - 1);
        zb.log.push(`${escapeHtml(pz.nickname)} attacks for ${playerDmg} damage!`);
    } else if (action === 'power') {
        const mult = getElementMultiplier(pz.power.element, ez.element);
        playerDmg = Math.max(1, Math.floor(pz.power.damage * mult + Math.random() * 3));
        let effText = '';
        if (mult > 1) effText = ' Super effective!';
        else if (mult < 1) effText = ' Not very effective...';
        zb.log.push(`${escapeHtml(pz.nickname)} uses ${pz.power.name}! ${playerDmg} damage!${effText}`);
        if (mult > 1) playSound('hit');
    }

    ez.currentHp = Math.max(0, ez.currentHp - playerDmg);
    playSound('hit');

    if (ez.currentHp <= 0) {
        zb.log.push(`${ez.nickname} was defeated!`);
        zb.over = true;
        zordBattleEnd(true);
        return;
    }

    // --- ENEMY TURN ---
    zb.turn = 'enemy';
    renderZordBattle();
    setTimeout(() => zordDoEnemyTurn(), 800);
}

function zordDoEnemyTurn() {
    const zb = zordBattle;
    if (!zb) return;
    const pz = zb.playerZord;
    const ez = zb.enemyZord;

    let enemyDmg = 0;
    if (Math.random() < 0.5) {
        enemyDmg = Math.max(1, ez.attack + Math.floor(Math.random() * 3) - 1);
        zb.log.push(`${ez.nickname} attacks for ${enemyDmg} damage!`);
    } else {
        const mult = getElementMultiplier(ez.power.element, pz.element);
        enemyDmg = Math.max(1, Math.floor(ez.power.damage * mult + Math.random() * 3));
        let effText = '';
        if (mult > 1) effText = ' Super effective!';
        else if (mult < 1) effText = ' Not very effective...';
        zb.log.push(`${ez.nickname} uses ${ez.power.name}! ${enemyDmg} damage!${effText}`);
    }

    pz.currentHp = Math.max(0, pz.currentHp - enemyDmg);
    playSound('hurt');

    if (pz.currentHp <= 0) {
        zb.log.push(`${escapeHtml(pz.nickname)} fainted!`);
        console.log('[ZORD] Fainted! Bench:', state.zordBench, 'Alive:', state.zordBench.filter(i => state.zordList[i] && state.zordList[i].currentHp > 0));
        const alive = state.zordBench.filter(i => {
            const z = state.zordList[i];
            return z && z.currentHp > 0 && i !== zb.playerZordIdx;
        });
        if (alive.length > 0) {
            zb.log.push('Choose another Zord!');
            zb.turn = 'switching'; // prevent normal menu from showing
            renderZordBattle();
            setTimeout(() => showZordPicker(), 500);
        } else {
            zb.log.push('All your Zords fainted!');
            zb.over = true;
            zordBattleEnd(false);
        }
        return;
    }

    zb.turn = 'player';
    renderZordBattle();
}

function zordBattleEnd(victory) {
    // Arena battles use separate handler
    if (zordBattle && zordBattle.isArena) {
        arenaZordBattleEnd(victory);
        return;
    }
    const zb = zordBattle;
    renderZordBattle();

    const actionsEl = document.getElementById('zb-actions');
    actionsEl.innerHTML = '';

    if (victory) {
        const enemy = state.currentEnemy;
        const rubiesEarned = enemy.rubies + (state.quizCorrect || 0) * 2;
        state.rubies += rubiesEarned;
        if (!state.defeatedEnemies.includes(enemy.name)) state.defeatedEnemies.push(enemy.name);
        markZoneDefeated(state._pendingZoneKey);
        state._pendingZoneKey = null;

        // Grant XP to bench Zords
        const xpGain = 5 + Math.floor(enemy.hp / 10);
        grantBenchXp(xpGain);

        zb.log.push(`Victory! +${rubiesEarned} rubies! Bench Zords gained ${xpGain} XP!`);
        renderZordBattle();

        playSound('victory');
        const btn = document.createElement('button');
        btn.className = 'btn btn-primary';
        btn.textContent = t('continue');
        btn.addEventListener('click', () => {
            zordBattle = null;
            if (battle) { battle.running = false; battle = null; }
            state.hp = Math.max(state.hp, 1);
            updateHUD();
            showScreen('game');
        });
        actionsEl.appendChild(btn);
    } else {
        state._pendingZoneKey = null;
        zb.log.push('Your Zords were defeated...');
        renderZordBattle();

        playSound('defeat');
        // Go back to action battle
        const btn = document.createElement('button');
        btn.className = 'btn btn-secondary';
        btn.textContent = t('fightYourself');
        btn.addEventListener('click', () => {
            if (battle) {
                battle.enemyHp = zb.enemyZord.currentHp;
                showScreen('battle');
                battle.running = true;
                battleLoop();
            }
            zordBattle = null;
        });
        actionsEl.appendChild(btn);

        const runBtn = document.createElement('button');
        runBtn.className = 'btn btn-secondary';
        runBtn.textContent = t('runAway');
        runBtn.addEventListener('click', () => {
            zordBattle = null;
            if (battle) { battle.running = false; battle = null; }
            state.hp = Math.max(state.hp, 1);
            updateHUD();
            showScreen('game');
        });
        actionsEl.appendChild(runBtn);
    }
}

// Grant bench XP after regular (non-Zord) battle victories too
const _origEndBattle = endBattle;
endBattle = function(victory) {
    if (victory && state.zordBench.length > 0) {
        const enemy = state.currentEnemy;
        const xpGain = 3 + Math.floor(enemy.hp / 15);
        grantBenchXp(xpGain);
    }
    _origEndBattle(victory);
};

// ============================================================
// FISHING MINIGAME
// ============================================================
const FW = 500, FH = 350;
let fishCanvas, fishCtx;
let fishing = null;

function startFishing() {
    showScreen('fishing');
    fishCanvas = document.getElementById('fishing-canvas');
    fishCtx = fishCanvas.getContext('2d');
    scaleCanvasToFit(fishCanvas, FW, FH);
    // Clear all keys to prevent auto-cast from the interact key
    Object.keys(keys).forEach(k => keys[k] = false);

    fishing = {
        running: true,
        phase: 'aiming',   // aiming -> casting -> waiting -> hooked -> caught / missed
        frame: 0,
        // Ripple (target) - SLOWER movement
        rippleX: 100 + Math.random() * (FW - 200),
        rippleY: 60 + Math.random() * (FH - 180),
        rippleVx: (Math.random() < 0.5 ? 1 : -1) * (0.2 + Math.random() * 0.3),
        rippleVy: (Math.random() < 0.5 ? 1 : -1) * (0.15 + Math.random() * 0.2),
        rippleVisible: true,
        rippleTimer: 0,
        // Aim cursor (player controls with arrows/WASD)
        aimX: FW / 2,
        aimY: FH / 2 - 40,
        // Cast line
        castX: FW / 2, castY: FH - 40,
        // Bobber
        bobberX: 0, bobberY: 0,
        bobberLanded: false,
        // Hook
        hookTimer: 0,
        reelProgress: 0,
        // Result
        caughtFish: null
    };

    document.getElementById('fishing-status').textContent = t('aimCast');
    document.getElementById('fishing-result').style.display = 'none';
    document.getElementById('fishing-fish-count').textContent = `Fish: ${Object.values(state.fish).reduce((a, b) => a + b, 0)}`;
    fishingLoop();
}

function fishingLoop() {
    if (!fishing || !fishing.running) return;
    fishing.frame++;
    fishingUpdate();
    fishingRender();
    requestAnimationFrame(fishingLoop);
}

function fishingUpdate() {
    const f = fishing;

    // Move ripple (SLOW)
    f.rippleX += f.rippleVx;
    f.rippleY += f.rippleVy;
    if (f.rippleX < 50 || f.rippleX > FW - 50) f.rippleVx *= -1;
    if (f.rippleY < 50 || f.rippleY > FH - 100) f.rippleVy *= -1;

    // Ripple always visible (just pulses)
    f.rippleVisible = true;

    // --- AIMING PHASE: move cursor with arrows/WASD ---
    if (f.phase === 'aiming') {
        const aimSpeed = 3;
        if (keys['arrowup'] || keys['w']) f.aimY = Math.max(30, f.aimY - aimSpeed);
        if (keys['arrowdown'] || keys['s']) f.aimY = Math.min(FH - 80, f.aimY + aimSpeed);
        if (keys['arrowleft'] || keys['a']) f.aimX = Math.max(30, f.aimX - aimSpeed);
        if (keys['arrowright'] || keys['d']) f.aimX = Math.min(FW - 30, f.aimX + aimSpeed);
    }

    // --- CASTING: bobber flies to aim position ---
    if (f.phase === 'casting') {
        f.castTimer = (f.castTimer || 0) + 1;
        const dx = f.aimX - f.bobberX;
        const dy = f.aimY - f.bobberY;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < 10 || f.castTimer > 60) { // land if close OR timeout after 1 sec
            f.bobberLanded = true;
            f.bobberX = f.aimX;
            f.bobberY = f.aimY;
            f.phase = 'waiting';
            f.hookTimer = 0;
            // Check distance to ripple
            const rippleDist = Math.sqrt((f.bobberX - f.rippleX) ** 2 + (f.bobberY - f.rippleY) ** 2);
            if (rippleDist < 50) {
                f.hookTimer = 20 + Math.floor(Math.random() * 20);
                f.castAccuracy = 'perfect';
                f.reelPerTap = 32; // 25% of normal taps needed
            } else if (rippleDist < 100) {
                f.hookTimer = 50 + Math.floor(Math.random() * 40);
                f.castAccuracy = 'good';
                f.reelPerTap = 16; // 50% of normal taps
            } else {
                f.hookTimer = 150;
                f.castAccuracy = 'far';
                f.reelPerTap = 8; // normal
            }
            playSound('step');
            const castMsg = f.castAccuracy === 'perfect' ? 'Perfect cast! ' : f.castAccuracy === 'good' ? 'Good cast! ' : '';
            document.getElementById('fishing-status').textContent = castMsg + 'Waiting for a bite...';
        } else {
            f.bobberX += (dx / dist) * 10;
            f.bobberY += (dy / dist) * 10;
        }
    }

    // --- WAITING: countdown to bite ---
    if (f.phase === 'waiting') {
        f.hookTimer--;
        if (f.hookTimer <= 0) {
            const rippleDist = Math.sqrt((f.bobberX - f.rippleX) ** 2 + (f.bobberY - f.rippleY) ** 2);
            if (rippleDist < 100) {
                f.phase = 'hooked';
                f.reelProgress = f.castAccuracy === 'perfect' ? 50 : f.castAccuracy === 'good' ? 30 : 20;
                f.frame = 0; // reset frame for timeout
                const reelMsg = f.castAccuracy === 'perfect' ? 'FISH ON! Perfect cast - easy reel!' : f.castAccuracy === 'good' ? 'FISH ON! Good cast - reel in!' : 'FISH ON! Mash Space to reel in!';
                document.getElementById('fishing-status').textContent = reelMsg;
                playSound('hit');
            } else {
                f.phase = 'missed';
                document.getElementById('fishing-status').textContent = t('noBite');
            }
        } else if (f.hookTimer < 25) {
            document.getElementById('fishing-status').textContent = t('nibbling');
        }
    }

    // --- HOOKED: mash space to reel in (EASIER now) ---
    if (f.phase === 'hooked') {
        f.reelProgress -= 0.15; // much slower decay
        if (f.reelProgress < 0) f.reelProgress = 0;
        if (f.reelProgress >= 100) {
            // 50/50 chance the fish escapes at the last moment
            if (Math.random() < 0.5) {
                f.phase = 'caught';
                f.caughtFish = pickFish();
                if (!state.fish[f.caughtFish.id]) state.fish[f.caughtFish.id] = 0;
                state.fish[f.caughtFish.id]++;
                trackFishCaught();
                playSound('victory');
                showFishingResult(true, f.caughtFish);
            } else {
                f.phase = 'missed';
                document.getElementById('fishing-status').textContent = t('fishBrokeFree');
                playSound('hurt');
            }
        }
        // Longer timeout - 6 seconds
        if (f.frame > 360 && f.phase === 'hooked') {
            f.phase = 'missed';
            document.getElementById('fishing-status').textContent = t('fishGotAway');
            playSound('hurt');
        }
    }
}

function pickFish() {
    // Determine water type based on location
    const waterType = state.location === 'beach' ? 'ocean' : (state.location === 'mountains' || state.location.startsWith('peak_')) ? 'mountain' : 'pond';
    const localFish = FISH_TYPES.filter(ft => ft.water === waterType);

    // Experience: more fish caught = better odds for rare fish, less junk
    const exp = stats.fishCaught || 0;
    const expBonus = Math.min(exp * 0.01, 0.5); // caps at +0.5 shift after 50 catches

    // Build adjusted rarities: junk decreases, rare increases with experience
    const adjusted = localFish.map((ft, i) => {
        let r = ft.rarity;
        if (ft.sellPrice <= 2) r = Math.max(0.02, r - expBonus * 0.4); // junk gets rarer
        else if (i >= localFish.length - 2) r = r + expBonus * 0.15;   // rare gets more common
        else if (i >= localFish.length - 3) r = r + expBonus * 0.08;   // medium-rare boost
        return { ...ft, adjRarity: r };
    });

    // Normalize
    const total = adjusted.reduce((s, f) => s + f.adjRarity, 0);
    const roll = Math.random() * total;
    let cumulative = 0;
    for (const ft of adjusted) {
        cumulative += ft.adjRarity;
        if (roll <= cumulative) return ft;
    }
    return localFish[Math.floor(localFish.length / 2)]; // default to middle fish
}

function showFishingResult(caught, fish) {
    const resultEl = document.getElementById('fishing-result');
    const textEl = document.getElementById('fishing-result-text');
    const actionsEl = document.getElementById('fishing-result-actions');
    resultEl.style.display = 'flex';

    const isJunk = fish.hp < 0;
    textEl.innerHTML = `You caught a ${fish.icon} <span style="color:${isJunk ? 'var(--accent)' : 'var(--gold)'}">${fish.name}</span>!<br><span style="font-size:9px;color:var(--text-dim)">${fish.desc || ''}</span>`;
    actionsEl.innerHTML = '';

    const keepBtn = document.createElement('button');
    keepBtn.className = 'btn btn-primary';
    keepBtn.textContent = t('keepFishing');
    keepBtn.addEventListener('click', () => {
        resultEl.style.display = 'none';
        resetFishingCast();
    });
    actionsEl.appendChild(keepBtn);

    const eatBtn = document.createElement('button');
    eatBtn.className = 'btn btn-secondary';
    eatBtn.textContent = fish.hp < 0 ? `Eat (${fish.hp} HP!)` : `Eat (+${fish.hp} HP)`;
    if (fish.hp < 0) eatBtn.style.color = '#e94560';
    eatBtn.addEventListener('click', () => {
        state.fish[fish.id]--;
        if (fish.hp < 0) {
            state.hp = Math.max(1, state.hp + fish.hp);
            playSound('hurt');
        } else {
            state.hp = Math.min(state.maxHp, state.hp + fish.hp);
        }
        updateHUD();
        resultEl.style.display = 'none';
        resetFishingCast();
    });
    actionsEl.appendChild(eatBtn);

    if (fish.sellPrice > 0) {
    const sellBtn = document.createElement('button');
    sellBtn.className = 'btn btn-secondary';
    sellBtn.textContent = `Sell (${fish.sellPrice} rubies)`;
    sellBtn.addEventListener('click', () => {
        state.fish[fish.id]--;
        state.rubies += fish.sellPrice;
        updateHUD();
        resultEl.style.display = 'none';
        resetFishingCast();
    });
    actionsEl.appendChild(sellBtn);
    }

    const leaveBtn = document.createElement('button');
    leaveBtn.className = 'btn btn-secondary';
    leaveBtn.textContent = t('leave');
    leaveBtn.addEventListener('click', () => {
        fishing.running = false;
        fishing = null;
        showScreen('game');
        updateHUD();
    });
    actionsEl.appendChild(leaveBtn);
}

function resetFishingCast() {
    fishing.phase = 'aiming';
    fishing.bobberLanded = false;
    fishing.frame = 30; // skip cooldown since we're already in fishing
    fishing.castTimer = 0;
    fishing.aimX = FW / 2;
    fishing.aimY = FH / 2 - 40;
    fishing.rippleX = 100 + Math.random() * (FW - 200);
    fishing.rippleY = 60 + Math.random() * (FH - 180);
    fishing.rippleVx = (Math.random() < 0.5 ? 1 : -1) * (0.2 + Math.random() * 0.3);
    fishing.rippleVy = (Math.random() < 0.5 ? 1 : -1) * (0.15 + Math.random() * 0.2);
    document.getElementById('fishing-status').textContent = t('aimCast');
    document.getElementById('fishing-fish-count').textContent = `Fish: ${Object.values(state.fish).reduce((a, b) => a + b, 0)}`;
}

// Fishing key input
document.addEventListener('keydown', (e) => {
    if (state.screen !== 'fishing' || !fishing) return;
    // Ignore inputs for first 30 frames (prevents auto-cast from interact key)
    if (fishing.frame < 30) return;

    if (e.key === 'Escape') {
        fishing.running = false;
        fishing = null;
        showScreen('game');
        updateHUD();
        e.preventDefault();
        return;
    }

    if (e.key === ' ') {
        e.preventDefault();
        if (fishing.phase === 'aiming') {
            // Cast toward aim cursor!
            fishing.phase = 'casting';
            fishing.castTimer = 0;
            fishing.bobberX = fishing.castX;
            fishing.bobberY = fishing.castY;
            document.getElementById('fishing-status').textContent = t('casting');
            playSound('swing');
        } else if (fishing.phase === 'casting') {
            // Cancel cast, reel back
            resetFishingCast();
        } else if (fishing.phase === 'waiting') {
            // Reel in and recast
            resetFishingCast();
            document.getElementById('fishing-status').textContent = t('reeledIn');
        } else if (fishing.phase === 'hooked') {
            fishing.reelProgress += (fishing.reelPerTap || 8);
            playSound('step');
        } else if (fishing.phase === 'missed') {
            resetFishingCast();
        } else if (fishing.phase === 'caught') {
            // Do nothing, result screen handles it
        }
    }
});

function fishingRender() {
    const f = fishing;
    const c = fishCtx;
    const pw = FW / 2; // player X position
    const isOcean = state.location === 'beach';
    const isMtn = (state.location === 'mountains' || state.location.startsWith('peak_'));

    // === WATER ===
    if (isOcean) {
        // Ocean: sky at top, then deep ocean water
        for (let y = 0; y < 40; y++) {
            const t = y / 40;
            c.fillStyle = `rgb(${Math.floor(100 + t * 50)},${Math.floor(170 + t * 40)},${Math.floor(220 + t * 15)})`;
            c.fillRect(0, y, FW, 1);
        }
        // Horizon line
        c.fillStyle = 'rgba(255,255,255,0.15)'; c.fillRect(0, 38, FW, 3);
        // Ocean water
        for (let y = 40; y < FH - 50; y++) {
            const t = (y - 40) / (FH - 90);
            c.fillStyle = `rgb(${Math.floor(10 + t * 20)},${Math.floor(60 + t * 40)},${Math.floor(120 + t * 30)})`;
            c.fillRect(0, y, FW, 1);
        }
    } else if (isMtn) {
        // Mountain lake: darker, colder tones
        for (let y = 0; y < FH - 50; y++) {
            const t = y / (FH - 50);
            c.fillStyle = `rgb(${Math.floor(12 + t * 14)},${Math.floor(40 + t * 30)},${Math.floor(70 + t * 35)})`;
            c.fillRect(0, y, FW, 1);
        }
    } else {
        // Pond (default)
        for (let y = 0; y < FH - 50; y++) {
            const t = y / (FH - 50);
            c.fillStyle = `rgb(${Math.floor(14 + t * 16)},${Math.floor(50 + t * 30)},${Math.floor(90 + t * 30)})`;
            c.fillRect(0, y, FW, 1);
        }
    }

    // Wave texture
    for (let wy = isOcean ? 42 : 8; wy < FH - 55; wy += isOcean ? 8 : 12) {
        const wave = Math.sin(f.frame * 0.03 + wy * 0.08);
        const waveAmp = isOcean ? 8 : 5;
        c.strokeStyle = isOcean ? `rgba(60,140,200,${0.15 + wave * 0.05})` :
                        isMtn ? `rgba(60,130,180,${0.1 + wave * 0.03})` :
                        `rgba(80,160,210,${0.12 + wave * 0.04})`;
        c.lineWidth = 2;
        c.beginPath();
        for (let x = 0; x < FW; x += 4) {
            c.lineTo(x, wy + Math.sin(x * 0.015 + f.frame * 0.04 + wy * 0.1) * waveAmp);
        }
        c.stroke();
    }

    // Ocean-specific: white foam crests
    if (isOcean) {
        for (let i = 0; i < 6; i++) {
            const fy2 = 50 + i * 30 + Math.sin(f.frame * 0.015 + i * 2) * 4;
            const fx2 = (f.frame * 0.2 + i * 90) % (FW + 60) - 30;
            c.fillStyle = `rgba(200,230,255,${0.12 + Math.sin(f.frame * 0.04 + i) * 0.04})`;
            c.fillRect(fx2, fy2, 35, 2);
        }
    }

    // Deeper water patches
    c.fillStyle = 'rgba(10,30,60,0.15)';
    c.fillRect(60, isOcean ? 70 : 40, 80, 50);
    c.fillRect(300, isOcean ? 100 : 80, 100, 40);
    c.fillRect(150, 120, 70, 60);

    // Lily pads (pond only)
    if (!isOcean && !isMtn) {
        const lilies = [[80, 60], [340, 50], [420, 100], [100, 180], [380, 170]];
        lilies.forEach(([lx, ly]) => {
            const bob = Math.sin(f.frame * 0.02 + lx) * 2;
            c.fillStyle = '#2a7030';
            c.beginPath();
            c.ellipse(lx, ly + bob, 14, 8, 0, 0, Math.PI * 2);
            c.fill();
            c.fillStyle = '#349038';
            c.beginPath();
            c.ellipse(lx - 2, ly - 1 + bob, 10, 5, 0, 0, Math.PI * 2);
            c.fill();
            if (lx > 200) {
                c.fillStyle = '#e880a0';
                c.fillRect(lx - 2, ly - 5 + bob, 4, 4);
                c.fillStyle = '#ffd040';
                c.fillRect(lx - 1, ly - 4 + bob, 2, 2);
            }
        });
    }

    // Fish shadows (swimming under water)
    const fishCount = isOcean ? 5 : 3;
    for (let i = 0; i < fishCount; i++) {
        const fx = (f.frame * (isOcean ? 0.5 : 0.3) + i * (isOcean ? 110 : 180)) % (FW + 40) - 20;
        const fy = (isOcean ? 70 : 60) + i * (isOcean ? 40 : 60) + Math.sin(f.frame * 0.02 + i * 3) * 15;
        const fSize = isOcean ? 14 + (i % 3) * 3 : 12;
        c.fillStyle = 'rgba(10,30,60,0.2)';
        c.beginPath();
        c.ellipse(fx, fy, fSize, fSize * 0.4, 0, 0, Math.PI * 2);
        c.fill();
        c.beginPath();
        c.moveTo(fx - fSize, fy);
        c.lineTo(fx - fSize - 6, fy - 4);
        c.lineTo(fx - fSize - 6, fy + 4);
        c.closePath();
        c.fill();
    }

    // === RIPPLE TARGET ===
    if (f.rippleVisible && f.phase !== 'caught') {
        const rSize = 14 + Math.sin(f.frame * 0.12) * 4;
        for (let i = 0; i < 4; i++) {
            const sx = f.rippleX + Math.sin(f.frame * 0.08 + i * 1.5) * rSize;
            const sy = f.rippleY + Math.cos(f.frame * 0.1 + i * 1.5) * rSize * 0.4;
            c.fillStyle = 'rgba(200,230,255,0.3)';
            c.fillRect(sx - 1, sy - 1, 3, 2);
        }
        c.strokeStyle = 'rgba(200,230,255,0.5)';
        c.lineWidth = 2;
        c.beginPath();
        c.ellipse(f.rippleX, f.rippleY, rSize, rSize * 0.35, 0, 0, Math.PI * 2);
        c.stroke();
        c.strokeStyle = 'rgba(200,230,255,0.25)';
        c.beginPath();
        c.ellipse(f.rippleX, f.rippleY, rSize * 1.8, rSize * 0.65, 0, 0, Math.PI * 2);
        c.stroke();
    }

    // === SHORE ===
    if (isOcean) {
        // Sandy beach shore
        for (let y = FH - 50; y < FH; y++) {
            const t = (y - (FH - 50)) / 50;
            c.fillStyle = `rgb(${Math.floor(210 + t * 20)},${Math.floor(190 + t * 10)},${Math.floor(140 + t * 10)})`;
            c.fillRect(0, y, FW, 1);
        }
        // Foam at water edge
        for (let x = 0; x < FW; x += 5) {
            const fw = Math.sin(x * 0.15 + f.frame * 0.04) * 3;
            c.fillStyle = 'rgba(220,240,255,0.6)';
            c.fillRect(x, FH - 52 + fw, 4, 3);
        }
        // Shells on sand
        c.fillStyle = '#f0c8a0';
        for (let i = 0; i < 5; i++) {
            c.fillRect(60 + i * 100 + (i * 23) % 40, FH - 20 + (i * 7) % 10, 4, 3);
        }
    } else if (isMtn) {
        // Rocky mountain shore
        for (let y = FH - 50; y < FH; y++) {
            const t = (y - (FH - 50)) / 50;
            c.fillStyle = `rgb(${Math.floor(90 + t * 20)},${Math.floor(85 + t * 15)},${Math.floor(70 + t * 12)})`;
            c.fillRect(0, y, FW, 1);
        }
        // Rocky edge
        c.fillStyle = '#6a6858';
        for (let x = 0; x < FW; x += 8) {
            const rh = 2 + Math.sin(x * 0.3) * 2;
            c.fillRect(x, FH - 52 - rh, 6, rh + 2);
        }
        // Boulders
        c.fillStyle = '#5a5848';
        for (let i = 0; i < 4; i++) {
            c.fillRect(30 + i * 130, FH - 25 + (i * 5) % 8, 10, 7);
        }
    } else {
        // Pond shore (default)
        for (let y = FH - 50; y < FH; y++) {
            const t = (y - (FH - 50)) / 50;
            c.fillStyle = `rgb(${Math.floor(160 + t * 30)},${Math.floor(130 + t * 20)},${Math.floor(70 + t * 15)})`;
            c.fillRect(0, y, FW, 1);
        }
        c.fillStyle = '#6a9a60';
        for (let x = 0; x < FW; x += 6) {
            const gh = 3 + Math.sin(x * 0.2) * 2;
            c.fillRect(x, FH - 52 - gh, 4, gh + 2);
        }
        c.fillStyle = '#8a7a58';
        for (let i = 0; i < 8; i++) {
            c.fillRect(40 + i * 60 + (i * 17) % 30, FH - 20 + (i * 7) % 10, 5, 4);
        }
        // Reeds on sides
        for (let i = 0; i < 4; i++) {
            const rx = 20 + i * 15;
            const sway = Math.sin(f.frame * 0.02 + i) * 2;
            c.fillStyle = '#3a6a28';
            c.fillRect(rx + sway, FH - 75, 2, 30);
            c.fillRect(rx + 3 + sway, FH - 80, 2, 35);
        }
        for (let i = 0; i < 4; i++) {
            const rx = FW - 40 + i * 12;
            const sway = Math.sin(f.frame * 0.02 + i + 2) * 2;
            c.fillStyle = '#3a6a28';
            c.fillRect(rx + sway, FH - 70, 2, 25);
            c.fillRect(rx + 3 + sway, FH - 78, 2, 33);
        }
    }

    // === PLAYER (detailed sprite) ===
    drawCharSprite(c, pw, FH - 36, state.character, f.frame, 1.2);

    // === FISHING ROD & LINE ===
    const rodTipX = pw + 16, rodTipY = FH - 65;
    if (f.bobberLanded || f.phase === 'casting') {
        // Rod
        c.strokeStyle = '#5a3010';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(pw + 6, FH - 40);
        c.lineTo(rodTipX, rodTipY);
        c.stroke();
        c.strokeStyle = '#7a4a20';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(pw + 7, FH - 40);
        c.lineTo(rodTipX, rodTipY);
        c.stroke();
        // Line
        c.strokeStyle = 'rgba(220,220,220,0.6)';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(rodTipX, rodTipY);
        c.quadraticCurveTo((rodTipX + f.bobberX) / 2, Math.min(rodTipY, f.bobberY) - 15, f.bobberX, f.bobberY);
        c.stroke();
    } else {
        // Held rod (angled up)
        c.strokeStyle = '#5a3010';
        c.lineWidth = 3;
        c.beginPath();
        c.moveTo(pw + 6, FH - 40);
        c.lineTo(pw + 22, FH - 70);
        c.stroke();
    }

    // === BOBBER ===
    if (f.bobberLanded || f.phase === 'casting') {
        const bobY = f.bobberY + (f.bobberLanded ? Math.sin(f.frame * 0.08) * 3 : 0);
        // Water disturbance around bobber
        if (f.bobberLanded) {
            c.strokeStyle = 'rgba(200,230,255,0.2)';
            c.lineWidth = 1;
            c.beginPath();
            c.ellipse(f.bobberX, bobY + 2, 8, 3, 0, 0, Math.PI * 2);
            c.stroke();
        }
        // Bobber body
        c.fillStyle = '#e03030';
        c.fillRect(f.bobberX - 3, bobY - 6, 6, 8);
        c.fillStyle = '#fff';
        c.fillRect(f.bobberX - 3, bobY - 8, 6, 4);
        // Stick
        c.fillStyle = '#333';
        c.fillRect(f.bobberX - 1, bobY + 2, 2, 5);
    }

    // === AIM CURSOR ===
    if (f.phase === 'aiming') {
        const pulse = Math.sin(f.frame * 0.1) * 2;
        // Target circle
        c.strokeStyle = 'rgba(255, 240, 100, 0.9)';
        c.lineWidth = 2;
        c.beginPath();
        c.arc(f.aimX, f.aimY, 14 + pulse, 0, Math.PI * 2);
        c.stroke();
        // Crosshair
        c.beginPath();
        c.moveTo(f.aimX - 20, f.aimY); c.lineTo(f.aimX - 8, f.aimY);
        c.moveTo(f.aimX + 8, f.aimY); c.lineTo(f.aimX + 20, f.aimY);
        c.moveTo(f.aimX, f.aimY - 20); c.lineTo(f.aimX, f.aimY - 8);
        c.moveTo(f.aimX, f.aimY + 8); c.lineTo(f.aimX, f.aimY + 20);
        c.stroke();
        // Center dot
        c.fillStyle = '#ff4';
        c.fillRect(f.aimX - 1, f.aimY - 1, 3, 3);
        // Trajectory line
        c.setLineDash([3, 3]);
        c.strokeStyle = 'rgba(255,255,200,0.3)';
        c.lineWidth = 1;
        c.beginPath();
        c.moveTo(pw + 18, FH - 65);
        c.lineTo(f.aimX, f.aimY);
        c.stroke();
        c.setLineDash([]);
    }

    // === REEL PROGRESS BAR ===
    if (f.phase === 'hooked') {
        // Bar background
        c.fillStyle = 'rgba(0,0,0,0.75)';
        c.fillRect(FW / 2 - 90, 12, 180, 24);
        c.strokeStyle = '#888';
        c.lineWidth = 1;
        c.strokeRect(FW / 2 - 90, 12, 180, 24);
        // Fill
        const barW = f.reelProgress * 1.76;
        c.fillStyle = barW > 120 ? '#4ecca3' : barW > 60 ? '#f5c842' : '#e94560';
        c.fillRect(FW / 2 - 88, 14, barW, 20);
        // Text
        c.fillStyle = '#fff';
        c.font = '8px "Press Start 2P", monospace';
        c.textAlign = 'center';
        c.textBaseline = 'middle';
        c.fillText('REEL IT IN!', FW / 2, 8);
        // Exclamation at bobber
        c.fillStyle = '#f5c842';
        c.font = '16px "Press Start 2P", monospace';
        c.fillText('!', f.bobberX, f.bobberY - 18 + Math.sin(f.frame * 0.3) * 4);
        // Splashing
        for (let i = 0; i < 5; i++) {
            c.fillStyle = 'rgba(200,230,255,0.4)';
            const sx = f.bobberX + Math.sin(f.frame * 0.15 + i * 1.3) * 16;
            const sy = f.bobberY + Math.cos(f.frame * 0.12 + i * 1.7) * 8;
            c.fillRect(sx - 1, sy - 1, 3, 2);
        }
    }

    // === NIBBLE ===
    if (f.phase === 'waiting' && f.hookTimer < 25 && f.hookTimer > 0) {
        // Bobber twitching
        c.fillStyle = 'rgba(255,255,255,0.5)';
        c.fillRect(f.bobberX - 2, f.bobberY - 14 + Math.sin(f.frame * 0.5) * 2, 4, 3);
        c.fillRect(f.bobberX + 2, f.bobberY - 12, 3, 2);
    }

    // === DISTANCE INDICATOR (when aiming) ===
    if (f.phase === 'aiming') {
        const dist = Math.sqrt((f.aimX - f.rippleX) ** 2 + (f.aimY - f.rippleY) ** 2);
        const accuracy = dist < 30 ? 'PERFECT' : dist < 60 ? 'GOOD' : dist < 100 ? 'OK' : 'FAR';
        const accColor = dist < 30 ? '#4ecca3' : dist < 60 ? '#f5c842' : dist < 100 ? '#e0a030' : '#e94560';
        c.fillStyle = accColor;
        c.font = '7px "Press Start 2P", monospace';
        c.textAlign = 'center';
        c.fillText(accuracy, f.aimX, f.aimY + 24);
    }
}

// ============================================================
// BACKGROUND MUSIC (Web Audio API procedural melodies)
// ============================================================
let currentMusic = null;
let musicGain = null;

let musicId = 0; // unique ID to detect if music was replaced

function startMusic(theme) {
    stopMusic();
    if (audioCtx.state === 'suspended') audioCtx.resume();

    musicGain = audioCtx.createGain();
    musicGain.gain.setValueAtTime(0.07, audioCtx.currentTime);
    musicGain.connect(audioCtx.destination);

    const notes = {
        title:  [261, 330, 392, 523, 392, 330, 261, 196, 261, 330, 392, 523, 659, 523, 392, 330],
        cave:   [196, 220, 196, 165, 196, 220, 247, 220, 196, 165, 147, 165, 196, 220, 196, 165],
        town:   [330, 392, 440, 392, 330, 294, 330, 392, 440, 523, 494, 440, 392, 330, 294, 330],
        forest: [220, 262, 330, 294, 262, 220, 196, 220, 262, 294, 330, 294, 262, 220, 196, 175],
        battle: [330, 415, 330, 415, 494, 415, 330, 262, 330, 415, 330, 494, 523, 494, 415, 330],
        fishing:[392, 440, 494, 523, 494, 440, 392, 330, 349, 392, 440, 494, 440, 392, 349, 330],
        temple: [196, 247, 294, 196, 175, 220, 262, 175, 196, 247, 294, 330, 294, 247, 196, 175],
        beach:  [392, 494, 523, 587, 523, 494, 392, 440, 494, 523, 587, 659, 587, 523, 494, 440],
        mountains: [196, 220, 262, 294, 262, 220, 196, 175, 165, 196, 220, 262, 294, 262, 220, 196],
        peak_boss: [175, 220, 262, 330, 294, 262, 220, 175, 165, 220, 262, 330, 349, 330, 262, 175],
        temple_boss: [165, 196, 247, 330, 294, 247, 196, 165, 147, 196, 247, 294, 330, 294, 247, 165]
    };

    const melody = notes[theme] || notes.town;
    const tempo = theme === 'battle' ? 0.2 : theme === 'title' ? 0.4 : 0.35;
    const myId = ++musicId; // capture this music session's ID

    function playNote(index) {
        // Stop if this music session was replaced
        if (myId !== musicId || !musicGain) return;

        try {
            const osc = audioCtx.createOscillator();
            const noteGain = audioCtx.createGain();
            osc.connect(noteGain);
            noteGain.connect(musicGain);

            osc.type = theme === 'cave' ? 'triangle' : theme === 'battle' ? 'sawtooth' : 'sine';
            osc.frequency.setValueAtTime(melody[index % melody.length], audioCtx.currentTime);
            noteGain.gain.setValueAtTime(0.3, audioCtx.currentTime);
            noteGain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + tempo * 0.9);

            osc.start();
            osc.stop(audioCtx.currentTime + tempo * 0.9);
        } catch (e) {}

        currentMusic = setTimeout(() => playNote(index + 1), tempo * 1000);
    }

    playNote(0);
}

function stopMusic() {
    if (currentMusic) {
        clearTimeout(currentMusic);
        currentMusic = null;
    }
    if (musicGain) {
        musicGain.disconnect();
        musicGain = null;
    }
}

// ============================================================
// GAME LOOP
// ============================================================
function gameLoop() {
    const now = performance.now();
    state.animFrame++;

    if (state.screen === 'game') {
        if (houseInterior) {
            // House interior mode
            if (!state.paused) handleHouseInput();
            drawHouseInterior();
        } else {
            handleMovement(now);
            updateEnemyRespawns();
            updateEnemyMovement();
            render();
        }
    }

    requestAnimationFrame(gameLoop);
}

// Start title music as soon as audio context is unlocked
let audioUnlocked = false;
function unlockAudio() {
    if (audioUnlocked) return;
    audioUnlocked = true;

    const doStart = () => {
        const theme = (state.screen === 'title' || state.screen === 'character') ? 'title' :
                      state.screen === 'battle' ? 'battle' :
                      state.screen === 'fishing' ? 'fishing' :
                      state.screen === 'game' ? (state.location.startsWith('temple_') ?
                          (state.location === 'temple_7' ? 'temple_boss' : 'temple') :
                          state.location.startsWith('peak_') ?
                          (state.location === 'peak_5' ? 'peak_boss' : 'mountains') :
                          state.location) : 'title';
        startMusic(theme);
    };

    if (audioCtx.state === 'suspended') {
        audioCtx.resume().then(doStart);
    } else {
        doStart();
    }
}

// Poll for audio context state - start music the instant it's unlocked
// This catches the case where the forceUnlockAudio handler resumes it
(function pollAudioReady() {
    if (audioCtx.state === 'running' && !audioUnlocked) {
        unlockAudio();
    } else {
        setTimeout(pollAudioReady, 100);
    }
})();

// Also trigger on any interaction as backup
['click', 'keydown', 'touchstart', 'pointerdown'].forEach(evt => {
    document.addEventListener(evt, unlockAudio, { once: false });
});

// Hook music into screen changes
const _origShowScreen = showScreen;
showScreen = function(screenId) {
    _origShowScreen(screenId);
    if (screenId === 'game') {
        const musicTheme = state.location.startsWith('temple_')
            ? (state.location === 'temple_7' ? 'temple_boss' : 'temple')
            : state.location.startsWith('peak_')
            ? (state.location === 'peak_5' ? 'peak_boss' : 'mountains')
            : state.location;
        startMusic(musicTheme);
    } else if (screenId === 'battle') {
        startMusic('battle');
    } else if (screenId === 'fishing') {
        startMusic('fishing');
    } else if (screenId === 'title' || screenId === 'character') {
        startMusic('title');
    } else {
        // Store, build, quiz - keep current music
    }
};

// Also change music on area transitions
const _origDoTransition = doTransition;
doTransition = function(t) {
    _origDoTransition(t);
    if (state.screen === 'game') {
        const musicTheme = state.location.startsWith('temple_')
            ? (state.location === 'temple_7' ? 'temple_boss' : 'temple')
            : state.location.startsWith('peak_')
            ? (state.location === 'peak_5' ? 'peak_boss' : 'mountains')
            : state.location;
        startMusic(musicTheme);
    }
};

// ============================================================
// TOUCH CONTROLS (iPad/Mobile)
// ============================================================
(function initTouchControls() {
    // Detect touch device
    const isTouch = ('ontouchstart' in window) || navigator.maxTouchPoints > 0;
    const touchEl = document.getElementById('touch-controls');
    const toggleEl = document.getElementById('touch-toggle');
    if (!touchEl) return;

    window._touchHidden = true;

    if (window.Capacitor && window.Capacitor.isNativePlatform && window.Capacitor.isNativePlatform()) document.body.classList.add('native');

    if (isTouch) {
        document.body.classList.add('touch');
        touchEl.style.display = 'block'; // Auto-show on touch devices
        const helpTouch = document.getElementById('help-touch');
        if (helpTouch) helpTouch.style.display = 'block';
        if (toggleEl) {
            toggleEl.style.display = 'block';
            toggleEl.textContent = 'CTRL'; // controls start visible
        }
        window._touchHidden = false;
        // Prevent default touch behaviors (scrolling, zooming)
        document.body.style.overflow = 'hidden';
        document.body.style.touchAction = 'none';
        document.body.style.position = 'fixed';
        document.body.style.width = '100%';
        document.body.style.height = '100%';
    }

    // Map touch events to key state
    function pressKey(key) {
        keys[key] = true;
        // Also fire a keydown for one-shot handlers (interact, inventory, etc.)
        document.dispatchEvent(new KeyboardEvent('keydown', { key: key === ' ' ? ' ' : key, bubbles: true }));
    }

    function releaseKey(key) {
        keys[key] = false;
    }

    // D-pad buttons - hold for continuous movement
    document.querySelectorAll('.dpad-btn').forEach(btn => {
        const key = btn.dataset.key;

        btn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            btn.classList.add('pressed');
            pressKey(key);
            // Also unlock audio on first touch
            if (!audioUnlocked) unlockAudio();
        }, { passive: false });

        btn.addEventListener('touchend', (e) => {
            e.preventDefault();
            btn.classList.remove('pressed');
            releaseKey(key);
        }, { passive: false });

        btn.addEventListener('touchcancel', (e) => {
            btn.classList.remove('pressed');
            releaseKey(key);
        });
    });

    // Action buttons - single press
    document.querySelectorAll('.action-btn').forEach(btn => {
        const key = btn.dataset.key;

        btn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            btn.classList.add('pressed');
            pressKey(key);
            if (!audioUnlocked) unlockAudio();
        }, { passive: false });

        btn.addEventListener('touchend', (e) => {
            e.preventDefault();
            btn.classList.remove('pressed');
            releaseKey(key);
        }, { passive: false });

        btn.addEventListener('touchcancel', (e) => {
            btn.classList.remove('pressed');
            releaseKey(key);
        });
    });

    // Make the title screen "PUSH START" tappable
    const startBtn = document.getElementById('btn-new-game');
    if (startBtn) {
        startBtn.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (!audioUnlocked) unlockAudio();
            startBtn.click();
        }, { passive: false });
    }

    // Make character select canvas tappable (already has onclick, just need touch)
    const charCanvas = document.getElementById('charselect-canvas');
    if (charCanvas) {
        charCanvas.addEventListener('touchstart', (e) => {
            e.preventDefault();
            if (!audioUnlocked) unlockAudio();
            const touch = e.touches[0];
            // Simulate click at touch position
            charCanvas.dispatchEvent(new MouseEvent('click', {
                clientX: touch.clientX,
                clientY: touch.clientY,
                bubbles: true
            }));
        }, { passive: false });
    }

    // Update button labels based on screen context
    function updateTouchLabels() {
        const aBtn = document.querySelector('.action-a');
        const bBtn = document.querySelector('.action-b');
        if (!aBtn || !bBtn) return;

        if (state.screen === 'battle') {
            aBtn.textContent = 'ATK';
            bBtn.dataset.key = 'p';
            bBtn.textContent = 'POT';
        } else if (state.screen === 'fishing') {
            aBtn.textContent = 'CAST';
            bBtn.dataset.key = 'escape';
            bBtn.textContent = 'ESC';
        } else if (state.screen === 'game') {
            aBtn.textContent = 'ACTION';
            bBtn.dataset.key = 'e';
            bBtn.textContent = 'TALK';
        } else {
            aBtn.textContent = 'A';
            bBtn.dataset.key = 'e';
            bBtn.textContent = 'B';
        }
    }

    // Toggle button
    if (toggleEl) {
        toggleEl.addEventListener('touchstart', (e) => {
            e.preventDefault();
            e.stopPropagation();
            window._touchHidden = !window._touchHidden;
            toggleEl.textContent = window._touchHidden ? 'SHOW' : 'CTRL';
        }, { passive: false });
    }

    // Virtual keyboard toggle
    const kbToggle = document.getElementById('keyboard-toggle');
    const kbInput = document.getElementById('virtual-kb-input');
    let kbVisible = false;

    if (kbToggle && kbInput) {
        kbToggle.addEventListener('touchstart', (e) => {
            e.preventDefault();
            e.stopPropagation();
            kbVisible = !kbVisible;
            if (kbVisible) {
                kbInput.style.bottom = '0px';
                kbInput.focus();
                kbToggle.textContent = 'KB X';
            } else {
                kbInput.blur();
                kbInput.style.bottom = '-100px';
                kbToggle.textContent = 'KB';
            }
        }, { passive: false });

        // Forward keyboard input from virtual KB to game
        kbInput.addEventListener('keydown', (e) => {
            keys[e.key.toLowerCase()] = true;
            document.dispatchEvent(new KeyboardEvent('keydown', { key: e.key, bubbles: true }));
        });
        kbInput.addEventListener('keyup', (e) => {
            keys[e.key.toLowerCase()] = false;
        });
        // Prevent the input from accumulating text
        kbInput.addEventListener('input', () => { kbInput.value = ''; });
    }

    // Poll for screen changes
    let lastScreen = '';
    setInterval(() => {
        if (state.screen !== lastScreen) {
            lastScreen = state.screen;
            updateTouchLabels();
        }
        // Show/hide controls
        // Other screens are menus you tap; the controls would cover their buttons
        const onGameScreen = ['game', 'battle', 'fishing'].includes(state.screen);
        // Same for a window opened over the map (inventory, Zords, map, help)
        const windowOpen = [...document.querySelectorAll('.inventory-overlay')].some(el => getComputedStyle(el).display !== 'none');
        const showControls = onGameScreen && !window._touchHidden && !windowOpen;
        touchEl.style.display = showControls ? 'block' : 'none';
        document.body.classList.toggle('touch-on', showControls);
        if (toggleEl) toggleEl.style.display = (onGameScreen && isTouch) ? 'block' : 'none';
    }, 200);
})();

// ============================================================
// GAMEPAD SUPPORT (Bluetooth controllers on iPad/desktop)
// ============================================================
(function initGamepad() {
    let gamepadConnected = false;
    const prevButtons = {};

    window.addEventListener('gamepadconnected', (e) => {
        gamepadConnected = true;
        // Hide touch controls when controller is connected
        const touchEl = document.getElementById('touch-controls');
        if (touchEl) touchEl.style.display = 'none';
    });

    window.addEventListener('gamepaddisconnected', () => {
        gamepadConnected = false;
    });

    // Standard gamepad mapping:
    // Buttons: 0=A(south), 1=B(east), 2=X(west), 3=Y(north)
    //          4=LB, 5=RB, 6=LT, 7=RT
    //          8=Select, 9=Start, 12=DUp, 13=DDown, 14=DLeft, 15=DRight
    // Axes: 0=LeftStickX, 1=LeftStickY

    const buttonMap = {
        0: ' ',         // A = Space (attack/interact/confirm)
        1: 'e',         // B = E (interact/back)
        2: 'c',         // X = C (throw cage)
        3: 'p',         // Y = P (potion)
        4: 'z',         // LB = Z (zordlist)
        5: 'i',         // RB = I (inventory)
        8: 'm',         // Select = M (map)
        9: 'enter',     // Start = Enter
        12: 'arrowup',
        13: 'arrowdown',
        14: 'arrowleft',
        15: 'arrowright'
    };

    function pollGamepad() {
        if (!gamepadConnected) {
            requestAnimationFrame(pollGamepad);
            return;
        }

        const gamepads = navigator.getGamepads();
        const gp = gamepads[0] || gamepads[1] || gamepads[2] || gamepads[3];
        if (!gp) {
            requestAnimationFrame(pollGamepad);
            return;
        }

        // Unlock audio on any button press
        if (!audioUnlocked) {
            for (let i = 0; i < gp.buttons.length; i++) {
                if (gp.buttons[i].pressed) { unlockAudio(); break; }
            }
        }

        // D-pad and face buttons
        for (const [btnIdx, key] of Object.entries(buttonMap)) {
            const idx = parseInt(btnIdx);
            if (idx >= gp.buttons.length) continue;
            const pressed = gp.buttons[idx].pressed;
            const wasPressed = prevButtons[idx] || false;

            if (pressed && !wasPressed) {
                // Button just pressed
                keys[key] = true;
                document.dispatchEvent(new KeyboardEvent('keydown', {
                    key: key === 'enter' ? 'Enter' : key === ' ' ? ' ' : key,
                    bubbles: true
                }));
            } else if (!pressed && wasPressed) {
                // Button released
                keys[key] = false;
            } else if (pressed) {
                // Held (for continuous movement)
                keys[key] = true;
            }

            prevButtons[idx] = pressed;
        }

        // Left stick for movement (with deadzone)
        const deadzone = 0.3;
        const lx = gp.axes[0] || 0;
        const ly = gp.axes[1] || 0;

        keys['arrowleft'] = lx < -deadzone || keys['arrowleft'];
        keys['arrowright'] = lx > deadzone || keys['arrowright'];
        keys['arrowup'] = ly < -deadzone || keys['arrowup'];
        keys['arrowdown'] = ly > deadzone || keys['arrowdown'];

        // Clear stick keys when centered (only if not held by d-pad)
        if (Math.abs(lx) < deadzone) {
            if (!gp.buttons[14]?.pressed) keys['arrowleft'] = false;
            if (!gp.buttons[15]?.pressed) keys['arrowright'] = false;
        }
        if (Math.abs(ly) < deadzone) {
            if (!gp.buttons[12]?.pressed) keys['arrowup'] = false;
            if (!gp.buttons[13]?.pressed) keys['arrowdown'] = false;
        }

        requestAnimationFrame(pollGamepad);
    }

    pollGamepad();
})();
