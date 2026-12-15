# Contributing

For a display issue, include your Chrome version, extension version, selected settings, and the type of message affected. Use fictional chat content in examples. For vulnerabilities, follow the [security policy](SECURITY.md).

## Check a change

1. Load the folder containing `manifest.json` through **Load unpacked** in `chrome://extensions` with **Developer mode** enabled.
2. Open [tests/message-font.html](../tests/message-font.html) locally in Chrome. Look for **PASS**. The examples cover new messages, captions, bold text, and nearby interface elements.
3. After editing the extension, reload it in Chrome and refresh WhatsApp Web. Save a different preset, check an open chat, and reopen the popup to confirm the selection persists.

If WhatsApp changes its markup, update the selectors in [content.css](../src/content/content.css) and add a minimal example to the local check. Keep both README files in sync when changing user-facing options.
