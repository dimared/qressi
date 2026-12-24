# QRessi privacy

QRessi does not require an account or operate its own server. QR code creation, image recognition and history storage take place on your device.

## Local data

History is saved in Android Preferences or your browser's localStorage. The app does not encrypt it. QR codes and JSON backups may contain Wi-Fi passwords, contact details, coordinates and any text you enter. Files are exported or shared when you choose to do so. Other apps process shared files according to their own policies.

Camera access is used for scanning after you grant permission. Location is requested when you choose to fill in your coordinates. The clipboard is read when you select Paste. On Android, the installed app list and launcher icons are read locally to create Google Play links. QRessi does not send this information to its own server.

Opening a website, map or Google Play link passes the selected address to the corresponding app. Scanning alone does not open a link automatically. The web app's hosting provider processes ordinary HTTP requests according to its own policies. These requests do not contain your QRessi history.

Your interface language choice is stored on your device.

## Android app updates

QRessi checks the public dimared/qressi GitHub repository for updates at most once per day when you open the app. You can also check manually in About. GitHub receives an ordinary network request, including your IP address. This request does not contain history, QR content, images or your installed app list.

An APK is downloaded from GitHub Releases after you select Update. Android requests permission to install apps and asks you to confirm installation. Before installation, QRessi checks the file size, the available checksum and the app signature.

## Google ML Kit on Android

The scanner uses Google ML Kit and Google Play services. Google's documentation states that input images and recognition results are processed on-device and are not sent to Google's servers. The SDK may contact Google for updates and send technical information, including device and app versions, installation identifiers, invocation parameters, input/output sizes, performance and errors.

Details:

- https://developers.google.com/ml-kit/android-data-disclosure
- https://policies.google.com/privacy

## Deletion

Delete individual history entries or clear app/site data using your device settings. Android backup is disabled for this app. Exported files and copies in other apps must be removed separately. Before publishing to an app store, the developer must complete its privacy disclosures for the SDK versions in use.
