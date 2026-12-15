const fontSettingsKey = 'fontSettings';
const defaultFontSettings = { size: 16, weight: 500, lineHeight: 1.45 };

function normalizeFontSettings(settings = {}) {
    const { size, weight, lineHeight } = settings ?? {};
    return {
        size: Number.isInteger(size) && size >= 8 && size <= 48
            ? size : defaultFontSettings.size,
        weight: Number.isInteger(weight) && weight >= 100 && weight <= 900 && weight % 100 === 0
            ? weight : defaultFontSettings.weight,
        lineHeight: Number.isFinite(lineHeight) && lineHeight >= 1 && lineHeight <= 3
            ? lineHeight : defaultFontSettings.lineHeight,
    };
}
