# <img src="icons/icon-32.png" width="32" height="32" alt=""> WhatsApp Web Message Font Size

🇬🇧 [English](README.md) · 🇺🇦 **Українська**

[Версія v1.0.0](docs/CHANGELOG.md)

[![CI](https://github.com/amberlex78/WhatsAppFontChat/actions/workflows/ci.yml/badge.svg?branch=main)](https://github.com/amberlex78/WhatsAppFontChat/actions/workflows/ci.yml)
[![License](https://img.shields.io/badge/license-Apache_2.0-blue)](LICENSE)
![Manifest V3](https://img.shields.io/badge/Manifest-V3-555)

Змінюй **розмір і насиченість шрифту** та **висоту рядка** в повідомленнях і підписах до медіа у WhatsApp Web без масштабування всієї сторінки.

![Вікно розширення з налаштуваннями розміру й насиченості шрифту та висоти рядка](docs/popup.png)

## Чому я створив це розширення

Я просто хотів трохи збільшити текст у чатах. Думав, що за стільки років у WhatsApp Web уже точно є таке налаштування. Пошукав, не знайшов і зробив власне розширення для Chrome.

## Що можна налаштувати

| Налаштування | Варіанти | За замовчуванням |
| --- | --- | --- |
| Розмір шрифту | 12, 14, 16 або 18 px | 16 px |
| Насиченість шрифту | Від Thin (100) до Black (900) із кроком 100 | Medium (500) |
| Висота рядка | 1.2, 1.35, 1.45, 1.6 або 1.8 | 1.45 |

## Встановлення в Chrome

1. На GitHub вибери **Code → Download ZIP** і розпакуй архів.
2. Відкрий `chrome://extensions` та увімкни режим розробника (**Developer mode**).
3. Натисни **Load unpacked** і вибери папку з файлом `manifest.json`.
4. Відкрий [WhatsApp Web](https://web.whatsapp.com/) або онови вже відкриту вкладку.

## Налаштування тексту

Натисни іконку **Aa** у меню розширень Chrome. Вибери потрібні значення й натисни **Save settings**. Текст у відкритих вкладках WhatsApp Web оновиться одразу, а налаштування збережуться у твоєму профілі Chrome.

Попап використовує українську, якщо інтерфейс Chrome українською. Для решти мов він відкривається англійською.

## Приватність

Розширення працює лише на `web.whatsapp.com`. Воно зберігає три налаштування у профілі Chrome й не читає вміст повідомлень. [Докладніше про приватність](docs/PRIVACY.md)

## Розробка

Розширення можна завантажити в Chrome прямо з папки репозиторію. Щоб перевірити стилі на прикладах повідомлень, відкрий [tests/message-font.html](tests/message-font.html) у Chrome. Якщо всі перевірки пройдуть, сторінка покаже **PASS**.

[Як долучитися](.github/CONTRIBUTING.md) · [Історія змін](docs/CHANGELOG.md) · [Безпека](.github/SECURITY.md)

## Ліцензія

[Apache License 2.0](LICENSE)

Це неофіційний особистий проєкт.
