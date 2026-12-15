# WhatsApp Web Message Font Size

A small Chrome extension that makes WhatsApp Web messages easier to read without zooming the whole page. It sets message text and supported media captions to **16 px** with a **500 font weight** and **1.45 line height**.

I built this because I wanted larger text in my chats. I expected to find a message font size setting in WhatsApp Web, so when I couldn't find one, I made this extension for myself.

## Install in Chrome

1. On this GitHub page, choose **Code → Download ZIP** and extract it to a folder you plan to keep.
2. Open `chrome://extensions` in the Chrome profile you use for WhatsApp Web.
3. Turn on **Developer mode** and click **Load unpacked**.
4. Select the extracted folder that contains `manifest.json`.
5. Refresh [WhatsApp Web](https://web.whatsapp.com/).

## Customize the message text

1. Click the extension in Chrome's toolbar or open it from the **Extensions** menu.
2. Choose a font size (12, 14, 16, or 18 px), font weight, and line height (1.2, 1.35, 1.45, 1.6, or 1.8).
3. Click **Save settings**. Open WhatsApp Web chats update immediately, and the settings are kept in this Chrome profile.

Previously saved custom sizes and line heights use the closest preset.

## How it works

Chrome applies the stylesheet on `web.whatsapp.com`. The extension uses Chrome's local storage permission to save your preferences. It sends no data. If a WhatsApp Web update changes the message markup, the selectors in [content.css](content.css) may need updating.

To run the local check, open [tests/message-font.html](tests/message-font.html) in Chrome. The page checks message text, a photo caption, dynamically added messages, and the surrounding interface. It displays **PASS** when the checks succeed.

This is an unofficial personal project.
