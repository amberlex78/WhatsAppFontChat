# <img src="icons/icon-32.png" width="32" height="32" alt=""> WhatsApp Web Message Font Size

🇬🇧 **English** · 🇺🇦 [Українська](README.uk.md)

[Version v1.0.0](docs/CHANGELOG.md)

[![CI](https://github.com/amberlex78/WhatsAppFontChat/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/amberlex78/WhatsAppFontChat/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache_2.0-blue)](LICENSE)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-555)

Adjust **font size**, **font weight**, and **line height** for messages and media captions in WhatsApp Web without zooming the whole page.

![The extension popup with controls for font size, font weight, and line height](docs/popup.png)

## Why I built this extension

I just wanted the text in my chats to be a little bigger. WhatsApp Web has been around for years, so I figured there had to be a setting for that. I looked for it, couldn't find it, and built this Chrome extension for myself.

## What you can adjust

| Setting | Options | Default |
| --- | --- | --- |
| Font size | 12, 14, 16, or 18 px | 16 px |
| Font weight | Thin (100) to Black (900), in steps of 100 | Medium (500) |
| Line height | 1.2, 1.35, 1.45, 1.6, or 1.8 | 1.45 |

## Install in Chrome

1. On GitHub, choose **Code → Download ZIP** and extract the archive.
2. Open `chrome://extensions` and turn on **Developer mode**.
3. Click **Load unpacked** and select the folder containing `manifest.json`.
4. Open [WhatsApp Web](https://web.whatsapp.com/) or refresh it if it's already open.

## Adjust the text

Click the **Aa** icon from Chrome's **Extensions** menu. Choose your settings and click **Save settings**. Open WhatsApp Web tabs update immediately, and your choices are saved in your Chrome profile.

The popup follows the Chrome interface language. It uses Ukrainian when Chrome is set to Ukrainian and English for all other languages.

## Privacy

The extension runs only on `web.whatsapp.com`. It saves three preferences in your Chrome profile and never reads your messages. [Privacy details](docs/PRIVACY.md)

## Development

Load the repository folder directly in Chrome. To check the stylesheet against sample messages, open [tests/message-font.html](tests/message-font.html) in Chrome. The page displays **PASS** when all checks succeed.

[Contributing](.github/CONTRIBUTING.md) · [Changelog](docs/CHANGELOG.md) · [Security](.github/SECURITY.md)

## License

[Apache License 2.0](LICENSE)

This is an unofficial personal project.
