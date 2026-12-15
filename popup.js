const form = document.querySelector('form');
const fields = form.querySelector('fieldset');
const sizeInput = document.querySelector('#font-size');
const weightInput = document.querySelector('#font-weight');
const lineHeightInput = document.querySelector('#line-height');
const statusMessage = document.querySelector('#status');

for (const size of fontSizePresets) {
    sizeInput.add(new Option(size, size));
}
for (const lineHeight of lineHeightPresets) {
    lineHeightInput.add(new Option(lineHeight, lineHeight));
}

async function loadSettings() {
    try {
        const stored = await chrome.storage.local.get(fontSettingsKey);
        const settings = normalizeFontSettings(stored[fontSettingsKey]);
        sizeInput.value = settings.size;
        weightInput.value = settings.weight;
        lineHeightInput.value = settings.lineHeight;
        fields.disabled = false;
    } catch {
        statusMessage.textContent = 'Could not load settings. Reopen the popup to try again.';
    }
}

form.addEventListener('input', () => {
    statusMessage.textContent = '';
});

form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const settings = {
        size: Number(sizeInput.value),
        weight: Number(weightInput.value),
        lineHeight: Number(lineHeightInput.value),
    };

    fields.disabled = true;
    statusMessage.textContent = '';
    try {
        await chrome.storage.local.set({ [fontSettingsKey]: settings });
        statusMessage.textContent = 'Settings saved.';
    } catch {
        statusMessage.textContent = 'Could not save settings. Try again.';
    } finally {
        fields.disabled = false;
    }
});

loadSettings();
