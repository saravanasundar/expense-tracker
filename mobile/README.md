# Mobile App Guide

This is the `mobile/` Expo React Native app for **expense-tracker**. It includes native Android code and an Expo Router app.

## ✅ Purpose of this guide

Use this document to:

- fix the Windows Android build path-length issue
- install and run the app in an Android emulator
- perform the initial React Native / Expo project setup
- export production assets if needed

> This file is intended as a single reference so you don't need to search again.

## 1. Requirements

Make sure you have the following installed before starting:

- Node.js `18.x` or `20.x`
- npm `10.x` or higher
- Android Studio with:
  - Android SDK
  - Android SDK Platform 33+ or matching `compileSdkVersion`
  - Android SDK Build Tools
  - Android Virtual Device (AVD) and emulator images
- Java JDK 17 or 21
- Git

## 2. Initial setup (first time)

Run these commands from the project root or inside `mobile/`:

```bash
cd "c:\Users\Saravana\expense-tracker\mobile"
npm install
```

If you switch branches or dependencies change, run again.

## 3. Fix Windows long path build failures

If Android build fails with long file names like `Filename longer than 260 characters` while building CMake or native modules, follow these steps.

### Option A: Move the project to a shorter path

The most reliable fix on Windows is to place the project in a shorter folder path.

1. Close Metro and any Android build tools.
2. Move the project to a short path such as:

```powershell
C:\expensetracker\mobile
```

3. Open terminal there and run:

```powershell
cd C:\expensetracker\mobile
npm install
npm run android
```

### Option B: Create a short junction link to the project

If moving is not convenient, create a Windows junction for the `mobile` folder.

```powershell
mklink /J C:\expensetracker "c:\Users\Saravana\expense-tracker\mobile"
cd C:\expensetracker
npm install
npm run android
```

### Option C: Enable long path support in Windows

If you want to keep the project location, enable long paths on Windows:

1. Open `gpedit.msc`.
2. Go to `Local Computer Policy > Computer Configuration > Administrative Templates > System > Filesystem`.
3. Enable `Enable Win32 long paths`.
4. Reboot.

If `gpedit.msc` is unavailable, enable it via registry:

```powershell
New-ItemProperty -Path HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem -Name LongPathsEnabled -PropertyType DWord -Value 1 -Force
```

Then reboot.

> Note: Many native build tools still may not handle long paths, so Option A or B is usually the fastest fix.

### Option D: Clean caches after changing path

After moving or creating a junction, run:

```bash
npm run android -- --clear
cd android
gradlew.bat clean
```

### if npm run android or npx expo run:android failed

```bash
cd android
./gradlew clean

cd ../
rmf node_modules
npm install

./gradlew assembleDebug
```

## 4. Running the app on an Android emulator

### Start the Android emulator

1. Open Android Studio.
2. Open `AVD Manager`.
3. Create or choose a device.
4. Start the emulator.

### Run the app from the `mobile/` folder

```bash
cd "c:\Users\Saravana\expense-tracker\mobile"
npm run android
```

This command uses Expo and the native Android project.

### Alternative: Start Metro first

If you want to start Metro and then launch the emulator:

```bash
cd "c:\Users\Saravana\expense-tracker\mobile"
npm start
```

Then press `a` in the Expo terminal to open the Android emulator.

## 5. Normal development workflow

Use the following commands inside `mobile/`:

- `npm install` — install dependencies
- `npm start` — start Metro / Expo dev server
- `npm run android` — build and run on Android emulator or connected device
- `npm run ios` — build and run on iOS simulator (macOS only)
- `npm run web` — run the web version
- `npm run lint` — run ESLint

## 6. Exporting the app bundle / static assets

If you want to export bundles and assets for offline hosting or review, use Expo export.

```bash
cd "c:\Users\Saravana\expense-tracker\mobile"
npx expo export --output-dir export
```

This generates an `export/` folder with the production JS bundle and assets.

### Note

- `expo export` is not required for normal development.
- It is useful when you need a standalone static bundle or want to inspect what gets packaged.

## 7. Additional troubleshooting

### Android package configuration

If you encounter `BuildConfig` resolution errors during Android builds, ensure the Kotlin source files match the app package:

- **App package**: `com.work.saravanasundaram.expense.tracker` (defined in `app.json` and `android/app/build.gradle`)
- **Source location**: `android/app/src/main/java/com/work/saravanasundaram/expense/tracker/`
- **Files**: `MainActivity.kt` and `MainApplication.kt` must have `package com.work.saravanasundaram.expense.tracker`

The package must match exactly for `BuildConfig` fields like `DEBUG`, `IS_NEW_ARCHITECTURE_ENABLED`, etc. to be accessible.

### Metro configuration issues

If you encounter Metro bundler errors like "Serializer did not return expected format" or "require.context is not enabled", update the Metro configuration:

1. Ensure `metro.config.js` uses the correct Expo Metro config:

```javascript
const { getDefaultConfig } = require("@expo/metro-config");

const config = getDefaultConfig(__dirname);

config.transformer = {
  ...config.transformer,
  unstable_allowRequireContext: true,
};

module.exports = config;
```

2. Clear Metro cache and restart:

```bash
npx expo start --clear
```

This ensures proper serialization for Expo projects and enables required functionality for expo-router.

### If you hit native build errors again

1. Delete native build caches:

```bash
cd android
./gradlew.bat clean
cd ..
rm -rf .cxx build .gradle node_modules/.cache
```

2. Reinstall packages:

```bash
npm install
npm run android
```

### If the emulator does not start

- Confirm Android Studio and SDK are installed.
- Confirm `ANDROID_HOME` / `ANDROID_SDK_ROOT` are set.
- Start the emulator in AVD Manager first.
- Use `adb devices` to verify the emulator is running.

## 8. Where to edit app code

Edit the app inside the `app/` folder.

- `app/index.tsx` — app entry point
- `app/add-expense.tsx` — create expense screen
- `app/expenses.tsx` — expense list screen

## 9. Notes for this repository

- This project is an Expo app with native Android support.
- Most changes should be done inside `mobile/app`.
- Use the `mobile/package.json` scripts for local development.

---

If this file becomes outdated, update it with the exact commands and paths you used next time.
