(() => {
    function applyFontSettings(settings) {
        const { size, weight, lineHeight } = normalizeFontSettings(settings);
        const style = document.documentElement.style;
        style.setProperty('--wa-message-font-size', size + 'px');
        style.setProperty('--wa-message-font-weight', weight);
        style.setProperty('--wa-message-line-height', lineHeight);
    }

    let receivedUpdate = false;
    chrome.storage.onChanged.addListener((changes, area) => {
        if (area !== 'local' || !changes[fontSettingsKey]) return;
        receivedUpdate = true;
        applyFontSettings(changes[fontSettingsKey].newValue);
    });

    chrome.storage.local.get(fontSettingsKey).then((stored) => {
        if (!receivedUpdate) applyFontSettings(stored[fontSettingsKey]);
    }).catch((error) => {
        console.warn('Could not load WhatsApp message font settings.', error);
    });
})();
