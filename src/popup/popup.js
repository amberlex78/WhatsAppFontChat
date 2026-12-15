document.documentElement.lang = chrome.i18n.getUILanguage().split('-')[0] === 'uk' ? 'uk' : 'en';

for (const element of document.querySelectorAll('[data-message]')) {
    element.textContent = chrome.i18n.getMessage(element.dataset.message);
}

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
        statusMessage.textContent = chrome.i18n.getMessage('load_error');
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
        statusMessage.textContent = chrome.i18n.getMessage('saved');
    } catch {
        statusMessage.textContent = chrome.i18n.getMessage('save_error');
    } finally {
        fields.disabled = false;
    }
});

loadSettings();
