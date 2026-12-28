// WEBSITE ONLY. The App Store build leaves this file out (see "build" in package.json):
// the app's privacy policy says it sends no data. Don't add it to the app.
// Cloud backup to Cloudflare Worker
const CLOUD_SAVE_URL = 'https://zordpath-saves.duncanwinter.workers.dev';

function getMachineId() {
    let id = localStorage.getItem('zordpath_machine_id');
    if (!id) {
        id = 'machine_' + Date.now() + '_' + Math.random().toString(36).slice(2, 10);
        localStorage.setItem('zordpath_machine_id', id);
    }
    return id;
}

function cloudBackup(slotIdx) {
    try {
        const raw = localStorage.getItem(SAVE_PREFIX + slotIdx);
        if (!raw) return;
        const saveData = JSON.parse(raw);
        const characterId = 'player' + (slotIdx + 1); // two players can pick the same hero
        fetch(CLOUD_SAVE_URL + '/save', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ machineId: getMachineId(), characterId, saveData })
        }).catch(() => {}); // Silent fail — cloud backup is best-effort
    } catch (e) {}
}
