# <img src="icons/icon-32.png" width="32" height="32" alt=""> WhatsApp Web Message Font Size

**English** · [Українська](README.uk.md)

**Version v1.0.0** · `Manifest V3`

A small Chrome extension for adjusting message text in WhatsApp Web without zooming the whole page. I built it for myself because I wanted larger text in chats and couldn't find a setting for it in the web app.

![The extension popup with controls for font size, font weight, and line height](docs/popup.png)

## Install in Chrome

1. On GitHub, choose **Code → Download ZIP** and extract the archive.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open [WhatsApp Web](https://web.whatsapp.com/) or refresh it if it's already open.

## Adjust the text

Open the **Aa** icon from Chrome's **Extensions** menu. Choose your settings and click **Save settings**. Open WhatsApp Web tabs update immediately, and your choices are saved in your Chrome profile.

| Setting | Options | Default |
| --- | --- | --- |
| Font size | 12, 14, 16, or 18 px | 16 px |
| Font weight | Thin (100) to Black (900), in steps of 100 | Medium (500) |
| Line height | 1.2, 1.35, 1.45, 1.6, or 1.8 | 1.45 |

The settings apply to chat messages and supported media captions.

## Privacy and maintenance

The extension runs only on `web.whatsapp.com` and stores your preferences locally in Chrome. It sends no data.

If a WhatsApp Web update changes the message markup, the selectors in [content.css](content.css) may need updating. To check them against local examples, open [tests/message-font.html](tests/message-font.html) in Chrome. The page displays **PASS** when the checks succeed.

This is an unofficial, personal project.
