# Long Form Calculator

A calculator that solves arithmetic the way it's done on paper: in columns, one step at a time. Type an expression, and the app writes out the column addition, subtraction, multiplication or long division, so you can follow each step or jump straight to the result.

Built with [Expo](https://expo.dev) and React Native. It runs on Android, iOS and the web.

## Screenshots

<p align="center">
  <img src="docs/screenshots/redmi-note-9-pro-1.jpg" alt="Keypad with the expression 85647/958" width="250">
  &nbsp;
  <img src="docs/screenshots/redmi-note-9-pro-2.jpg" alt="Long division 85647 / 958 = 89 R 385, solved step by step" width="250">
  &nbsp;
  <img src="docs/screenshots/redmi-note-9-pro-3.jpg" alt="Column multiplication 958 * 235, step 18 of 25" width="250">
</p>

## Features

- **Four operations:** addition, subtraction, multiplication and long division (with remainder).
- **Step by step:** go through the solution one step at a time with **Next step**, or jump to the end with **Show result**. A counter shows the current step and the total.
- **Exact results:** each number can have up to 7 digits, so every result stays exact.
- **Phones and tablets:** on a narrow screen the solution replaces the keypad. On a wide screen in landscape, the keypad and the solution are side by side.
- **Five languages:** English, German, French, Russian and Ukrainian. The app follows the device language.

## Getting started

You need [Node.js](https://nodejs.org) and npm.

```bash
npm install
npm start          # start the Expo dev server
```

Then open the app in an Android emulator, an iOS simulator, a development build or a web browser from the menu in the terminal.

Other commands:

```bash
npm run android    # build and run on Android
npm run ios        # build and run on iOS
npm run web        # run in the browser
npm test           # unit tests (Jest)
npx expo lint      # lint
npx tsc --noEmit   # typecheck
```

### Web build

```bash
npm run build:web
```

The build goes to `dist/`. It is set up to be served from the `/long-form-calc` sub-path (`experiments.baseUrl` in `app.json`).

### Android build

```bash
npm run build:android
```

It regenerates `android/` and builds a release APK into `android/app/build/outputs/apk/release/`. Gradle needs a JDK: set `JAVA_HOME` first if it isn't set (for example to Android Studio's bundled JBR).

## Project structure

```
src/
  app/          screens (Expo Router): the single calculator screen and the root layout
  components/   UI: display, keypad, solution controls, solution drawer
  models/       calculation logic, one class per operation (no UI)
  i18n/         translations
  constants/    theme: sizes and colors
__tests__/      unit tests for src/models
docs/           screenshots
```

## Tech stack

Expo SDK 58 · React Native 0.88 · React 19 · TypeScript · Expo Router · React Compiler · Jest
