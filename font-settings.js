const fontSettingsKey = 'fontSettings';
const fontSizePresets = [12, 14, 16, 18];
const lineHeightPresets = [1.2, 1.35, 1.45, 1.6, 1.8];
const defaultFontSettings = { size: 16, weight: 500, lineHeight: 1.45 };

function nearestPreset(value, presets, fallback) {
    if (!Number.isFinite(value)) return fallback;

    return presets.reduce((nearest, preset) =>
        Math.abs(value - preset) < Math.abs(value - nearest) ? preset : nearest,
    fallback);
}

function normalizeFontSettings(settings = {}) {
    const { size, weight, lineHeight } = settings ?? {};
    return {
        size: nearestPreset(size, fontSizePresets, defaultFontSettings.size),
        weight: Number.isInteger(weight) && weight >= 100 && weight <= 900 && weight % 100 === 0
            ? weight : defaultFontSettings.weight,
        lineHeight: nearestPreset(lineHeight, lineHeightPresets, defaultFontSettings.lineHeight),
    };
}
