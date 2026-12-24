<p align="center"><img src="public/icon-192.png" width="88" height="88" alt=""></p>
<h1 align="center">QRessi</h1>
<p align="center">Создавайте, оформляйте и сканируйте QR-коды на Android и в браузере.<br>Онлайн и офлайн. Без рекламы.</p>

<div align="center">

[![Android](https://img.shields.io/github/actions/workflow/status/dimared/qressi/android.yml?branch=master&style=flat&label=android&labelColor=30343b)](https://github.com/dimared/qressi/actions/workflows/android.yml)
[![Web](https://img.shields.io/github/actions/workflow/status/dimared/qressi/pages.yml?branch=master&style=flat&label=web&labelColor=30343b)](https://github.com/dimared/qressi/actions/workflows/pages.yml)
[![Release](https://img.shields.io/github/v/release/dimared/qressi?style=flat&labelColor=30343b&color=b85b21)](https://github.com/dimared/qressi/releases/latest)
[![License](https://img.shields.io/badge/license-MIT-476787?style=flat&labelColor=30343b)](LICENSE)

[English](README.md) · Русский

<a href="https://dimared.github.io/qressi/"><img src="docs/assets/try-ru.svg" width="296" alt="Попробовать в браузере"></a>

**[Скачать для Android (.apk)](https://github.com/dimared/qressi/releases/latest/download/QRessi.apk)**

</div>

<p align="center">
  <img src="docs/assets/create.png" width="31%" alt="Создание QR-кода со ссылкой">
  <img src="docs/assets/style.png" width="31%" alt="Выбор цвета и логотипа">
  <img src="docs/assets/history.png" width="31%" alt="История кодов">
</p>

## Возможности

- **Создание QR-кодов** для ссылок, текста, Wi-Fi, контактов, почты, телефонов, координат и приложений Google Play.
- **Оформление.** Выберите форму элементов, градиент или прозрачный фон. Добавьте логотип или подпись в центре.
- **Экспорт в PNG и SVG** с проверкой читаемости перед сохранением.
- **Сканирование** с камеры или из изображения. Чтобы открыть сайт, нажмите на распознанную ссылку.
- **История** с поиском, избранным и резервными копиями в JSON.

## Веб-версия и Android

**В браузере.** [Откройте QRessi](https://dimared.github.io/qressi/) и перетащите картинку с QR-кодом на страницу. При первом запуске дождитесь полной загрузки приложения. После этого его можно открыть в том же браузере без интернета.

Интерфейс доступен на русском и английском. При первом запуске QRessi определяет язык устройства или браузера. Выбрать другой язык или вернуть автоматическое определение можно в правом верхнем углу. Выбор сохраняется.

**На Android 7.0 и новее.** [Скачайте APK](https://github.com/dimared/qressi/releases/latest/download/QRessi.apk) и откройте файл для установки. На Android можно также сканировать штрихкоды, сохранять PNG в галерею и делиться ими прямо из приложения.

<details>
<summary>Какие коды распознаёт сканер на Android</summary>

QR Code, Aztec, Data Matrix, PDF417, Codabar, Code 39/93/128, EAN-8/13, ITF и UPC-A/E. Создавать можно только QR-коды.

</details>

### Открыть QRessi на телефоне

Наведите камеру на код, чтобы открыть веб-версию. Этот код мы сделали в QRessi.

<p align="center"><a href="https://dimared.github.io/qressi/"><img src="docs/assets/qressi.png" width="205" alt="QRessi · https://dimared.github.io/qressi/"></a></p>

## Конфиденциальность

QRessi обрабатывает изображения на устройстве. История и резервные копии JSON хранятся без шифрования и могут содержать пароли Wi-Fi и контакты. Если очистить данные сайта, история QRessi в браузере удалится. На Android сканер использует Google ML Kit, который может передавать технические метрики. [Политика конфиденциальности](public/PRIVACY.md)

## Разработка

Для запуска нужны Node.js 24 и pnpm 11.25.0.

```sh
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

Команда `pnpm test` запускает тесты, а `pnpm coverage` показывает покрытие модулей в Node.js. Для браузерных тестов нужен Google Chrome. Подробнее о [сборке Android, тестах и публикации на GitHub Pages](docs/development.md).

Название вдохновлено эрдельтерьером Рэсси из «Приключений Электроника». ИИ помог написать код и создать иконку. Проект не связан с правообладателями фильма.
