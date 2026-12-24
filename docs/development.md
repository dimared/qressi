# QRessi development

QRessi uses React, TypeScript and Gravity UI. Capacitor connects the web interface to Android features including the camera, gallery and clipboard.

## Local setup

Use Node.js 24 (the project minimum is 22.12) and pnpm 11.25.0. Run `pnpm install --frozen-lockfile` and `pnpm dev` from the repository root. To preview a production build, run `pnpm build` followed by `pnpm preview`.

## Tests

- `pnpm test` runs the unit suite and browser tests in headless Google Chrome. Install Chrome first. Playwright uses the stable Chrome channel.
- `pnpm coverage` runs the same tests and reports line, branch and function coverage for TypeScript modules loaded in Node.js. The browser and Java code are outside this percentage.
- For Android version checks, run `pnpm android:sync` and then `./gradlew :app:testDebugUnitTest` from `android/`.
- Pull requests run web and Android checks without publishing Pages or uploading an APK. Open the web workflow summary for coverage.

The browser suite exports dense UTF-8 QR codes in three styles and checks the four-module border and decoded data. It also scans the README image and taps the result with navigation intercepted locally.

## Android

Install JDK 21, Android SDK Platform 36 and Build Tools 36.0.0. Set `ANDROID_HOME` to the SDK directory. The minimum Android version is 7.0 (API 24). The project includes the Gradle wrapper.

1. Run `pnpm android:sync` after changing the web app.
2. Open `android/` in Android Studio and let Gradle sync. Keep `android/local.properties` local.
3. Start an emulator or connect a device with USB debugging enabled. Select the `app` configuration and click Run.

Alternatively, run `pnpm android:apk` to build `android/app/build/outputs/apk/debug/app-debug.apk`. The app ID is `app.qressi.mobile`. The Android workflow keeps debug builds for seven days on pushes to master and manual runs.

Android generates a debug key locally. Keep production signing keys, passwords and certificates outside the repository. Configure release signing in Android Studio. An update must use the same signing identity as the installed APK.

### Release updates

Publish the signed asset as `QRessi.apk` under a stable tag such as `v1.0.2`. The Android app checks GitHub Releases at most once per day automatically. Users can also check manually in **О приложении**. Android asks for confirmation before installing the update.

## GitHub Pages

In **Settings → Pages → Build and deployment**, select **GitHub Actions**. The [web workflow](../.github/workflows/pages.yml) publishes to [GitHub Pages](https://dimared.github.io/qressi/) after checks pass on pushes to main or master and manual runs. No personal token is needed.

Run `pnpm build:pages` to build locally. The default base path is `/qressi/`. Set `PAGES_BASE` for a different path. Keep generated `dist/` and `dist-native/` out of Git.

## Project layout

- `src/` contains the UI, QR generation, local history and browser scanner.
- `android/` contains the Gradle project, activities and native plugins.
- `public/` contains icons, the license and the privacy policy. The generated icons are checked in. The original dog photo is not included.

Android uses separate WebViews for the camera and editor to avoid color field rendering issues on some emulators. Both screens retain their state when switching. Avoid enabling software rendering globally on the camera WebView.
