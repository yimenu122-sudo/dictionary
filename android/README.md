Android native configuration templates and notes

If you plan to build a standalone Android app (EAS or bare), replace the placeholders below and either let Expo generate native projects or use these templates as a starting point.

Steps:
1. Set `android.package` in `app.json` (done).
2. Use `eas build -p android` or `expo prebuild` to generate `android/` native folder.
3. If you maintain `android/` manually, update `AndroidManifest.xml`, `gradle.properties`, and resource files.

Template: android/AndroidManifest.template.xml
- replace `PACKAGE_NAME` with your app id `com.example.geezamharic`

Permissions: include `INTERNET` for networked features.

Adaptive icon:
- `assets/adaptive-icon.png` used as foreground image
- background color set in `app.json` as `#ffffff`