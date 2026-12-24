<p align="center"><img src="public/icon-192.png" width="88" height="88" alt=""></p>
<h1 align="center">QRessi</h1>
<p align="center">Create, customize and scan QR codes on Android and the web.<br>Online or offline. No ads.</p>

<div align="center">

[![Android](https://img.shields.io/github/actions/workflow/status/dimared/qressi/android.yml?branch=master&style=flat&label=android&labelColor=30343b)](https://github.com/dimared/qressi/actions/workflows/android.yml)
[![Web](https://img.shields.io/github/actions/workflow/status/dimared/qressi/pages.yml?branch=master&style=flat&label=web&labelColor=30343b)](https://github.com/dimared/qressi/actions/workflows/pages.yml)
[![Release](https://img.shields.io/github/v/release/dimared/qressi?style=flat&labelColor=30343b&color=b85b21)](https://github.com/dimared/qressi/releases/latest)
[![License](https://img.shields.io/badge/license-MIT-476787?style=flat&labelColor=30343b)](LICENSE)

English · [Русский](README_ru.md)

<a href="https://dimared.github.io/qressi/"><img src="docs/assets/try.svg" width="296" alt="Try it online"></a>

**[Download for Android (.apk)](https://github.com/dimared/qressi/releases/latest/download/QRessi.apk)**

</div>

<p align="center">
  <img src="docs/assets/create-en.jpg" width="31%" alt="Create a link QR code">
  <img src="docs/assets/style-en.jpg" width="31%" alt="Customize colors and add a logo">
  <img src="docs/assets/history-en.jpg" width="31%" alt="Browse saved codes">
</p>

## Features

- **Create** QR codes for links, text, Wi-Fi, contacts, email, phone numbers, coordinates and Google Play apps.
- **Customize** shapes, gradients and backgrounds. Add a logo or a short caption in the center.
- **Export** PNG or SVG files. QRessi checks that it can read the code before export.
- **Scan** with your camera or from an image. Tap a scanned URL to open it.
- **History** lets you search, mark favorites and back up your codes as JSON.

## Web and Android

**Web.** [Open QRessi](https://dimared.github.io/qressi/) and drop a QR image anywhere on the page. After the first online visit finishes caching the app, you can reopen it offline in the same browser.

The interface supports English and Russian. QRessi uses your device or browser language on the first launch, with English as the fallback. Use the language selector in the top-right corner to choose a language or follow your device settings. Your choice is saved.

**Android 7.0+.** [Download the APK](https://github.com/dimared/qressi/releases/latest/download/QRessi.apk) and open it to install. You can scan barcodes, save PNGs to the gallery and share them directly from the app.

<details>
<summary>Supported scan formats on Android</summary>

QR Code, Aztec, Data Matrix, PDF417, Codabar, Code 39/93/128, EAN-8/13, ITF and UPC-A/E. The generator creates QR codes only.

</details>

### Open QRessi on your phone

Scan this code to open the web app. We made it with QRessi.

<p align="center"><a href="https://dimared.github.io/qressi/"><img src="docs/assets/qressi.png" width="205" alt="QRessi · https://dimared.github.io/qressi/"></a></p>

## Privacy

QRessi processes images on your device. History and JSON backups are unencrypted and may contain Wi-Fi passwords or contact details. Clearing site data deletes browser history for QRessi. The Android scanner uses Google ML Kit, which may send technical metrics. [Privacy policy](public/PRIVACY.en.md)

## Development

Use Node.js 24 and pnpm 11.25.0.

```sh
npm install --global pnpm@11.25.0
pnpm install --frozen-lockfile
pnpm dev
```

Run `pnpm test` with Google Chrome installed or `pnpm coverage` for unit coverage. See the [development guide](docs/development.md) for Android builds, tests and GitHub Pages.

The name comes from Ressi, the Airedale terrier in *The Adventures of the Elektronik*. AI helped create the code and the dog icon. This project is independent of the film’s rights holders.
