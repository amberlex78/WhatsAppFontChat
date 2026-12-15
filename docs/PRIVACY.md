# Privacy

WhatsApp Web Message Font Size runs on `https://web.whatsapp.com/*`. Its stylesheet targets message text and media captions. The content script sets CSS variables on the page without reading message text, contacts, or attachments.

The extension uses the `storage` permission to save font size, weight, and line height in `chrome.storage.local`. Each Chrome profile has its own settings.

The extension makes no network requests and includes no analytics. You can replace your saved preferences in the popup or remove the extension to clear its local storage.
