WhatsApp Web Message Font Size

Install in Chrome / Google Chrome:
1. Extract this folder somewhere permanent (do not delete it after installation).
2. Open chrome://extensions in the Chrome profile used by WhatsApp Web.
3. Enable Developer mode.
4. Click Load unpacked and select this folder (the folder containing manifest.json).
5. Reload the WhatsApp Web tab/app window.

To change the size, edit the font-size and line-height values in content.css.
Then reload the extension in chrome://extensions and reload WhatsApp Web.

The extension runs only on https://web.whatsapp.com/ and styles message text
and media captions using DOM selectors. If WhatsApp changes its markup, the
selectors in content.css may need updating.

To check the stylesheet locally, open tests/message-font.html in Chrome.
The page reports whether message text, dynamically added messages, and
surrounding chat controls receive the expected styles.
