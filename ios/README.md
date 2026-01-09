iOS native configuration templates and notes

If you build a standalone iOS app, set `ios.bundleIdentifier` in `app.json` (done). Use `eas build -p ios` or `expo prebuild` to generate the native `ios/` project.

Template: ios/Info.plist.template
- update `CFBundleIdentifier` and display name
- configure required permissions and icons via Xcode if using the bare workflow

App Icons & Launch Images:
- Replace `assets/icon.png` for app icon source when prebuilding
- Splash screen controlled by `splash.image` in `app.json` (Expo managed)

Note: building for iOS requires Apple Developer account and provisioning profiles.