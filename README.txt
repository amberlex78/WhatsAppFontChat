WhatsApp Web Message Font Size

Install in Chrome / Google Chrome:
1. Extract this folder somewhere permanent (do not delete it after installation).
2. Open chrome://extensions in the Chrome profile used by WhatsApp Web.
3. Enable Developer mode.
4. Click Load unpacked and select this folder (the folder containing manifest.json).
5. Reload the WhatsApp Web tab/app window.

To change the size, edit content.js:
  const FONT_SIZE = '18px';
  const LINE_HEIGHT = '1.45';

After editing content.js:
1. Open chrome://extensions.
2. Click the extension's Reload button.
3. Reload WhatsApp Web.

The extension runs only on https://web.whatsapp.com/ and does not require
additional Chrome permissions. It uses DOM selectors from the DevTools snippet
that was confirmed to work in the current WhatsApp Web session. WhatsApp can
change its markup in future updates; if that happens, the selectors may need
updating.
