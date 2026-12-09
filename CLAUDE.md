# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

Expo SDK 58 app (React Native 0.88, React 19.3, TypeScript strict): a calculator that shows long-form (column) arithmetic step by step. One screen, `src/app/index.tsx`. UI in `src/components/`, calculation logic in `src/models/` (no UI there).

## Rules and pitfalls

- **Calculation state:** `index.tsx` keeps the current `CalcMethod` in `calcMethodRef`. The method changes itself on `nextStep()`/`lastStep()`, which React can't see, so never read it during render: copy its lines and progress into state with `show()` after every action. Code outside the `CalcMethod*` classes depends on the `CalcMethod` interface, not on a concrete class.
- **Layout:** wide (`isWide`: landscape and at least 600 dp) shows the keypad and `Drawer` side by side. Narrow shows `Drawer` in place of the keypad while there is a solution. When `isWide` changes, `showDrawerAndControls` is called again during render (the `prevIsWide` state), not in an effect. Components that need layout-dependent spacing get `isWide` as a prop; they don't call `useWindowDimensions()` themselves.
- **Look:** shared sizes and colors live in `src/constants/theme.ts`. Change them there, not in components. Load fonts in `src/app/_layout.tsx`, not in components.
- **Operators:** the `CALC_METHODS` map in `src/models/createCalcMethod.ts` is the only place operators are listed. Its key order is the keypad button order. To add an operation, add one entry there.
- **Division:** after the first minuend, `CalcMethodDivision` brings down exactly one digit per round, so a digit smaller than the divisor puts a 0 in the result (`1005 / 5 = 201`, `1234 / 12 = 102 R 10`).
- **Expression:** each operand is at most 7 digits so products stay exact. Typing goes through `getExpandedExpression` (`src/models/expression.ts`).
- **Spaces in lines:** the models pad lines with plain spaces and the tests expect them. `Drawer` turns them into non-breaking spaces when rendering, because web collapses leading spaces. Don't put non-breaking spaces in the models.
- **i18n:** never hardcode UI text in components. Model lines are not translated. To add a language, add a file in `src/i18n/` (`satisfies Translations`), add it to `LANGUAGES` in `src/i18n/index.ts` and to `supportedLocales` of the `expo-localization` plugin in `app.json`.
- **Light theme only:** `app.json` has `"userInterfaceStyle": "light"`, and `_layout.tsx` renders `<StatusBar style="dark" />` and `<NavigationBar style="dark" />`. The `expo-navigation-bar` plugin sets `"style": "dark"` and `"enforceContrast": false`. `"dark"` means dark buttons: the package's `NavigationBarStyle` doc comment says the opposite, but it is wrong. Changing `app.json` needs a new native build.

## Commands

The project uses npm, so use `npx`, not `bunx`.

```bash
npm start                # expo start (dev server)
npm run android          # expo run:android (local native build)
npm run ios              # expo run:ios (local native build)
npm run web              # expo start --web
npm run build:web        # expo export -p web (web build into dist/)
npm run build:android    # clean prebuild + gradlew assembleRelease (needs JAVA_HOME)
npx expo lint            # lint
npx tsc --noEmit         # typecheck
npm test                 # Jest unit tests
npx jest __tests__/models/createCalcMethod-test.ts  # one test file
```

- **Tests:** only `src/models/` is unit-tested. Tests live in `__tests__/`, mirroring `src/`, use the `-test.ts` suffix and import via `@/`.

## Configuration

- **Native folders:** `android/` and `ios/` are generated and gitignored. Configure native behavior in `app.json` and config plugins.
- **Aliases:** `@/*` is `./src/*`, `@/assets/*` is `./assets/*`.
- **React Compiler** is on, so manual `useMemo`/`useCallback`/`memo` is generally unnecessary. **Typed routes** are on.
- **Web:** `web.output` is `"static"`, so routes are prerendered. Don't touch browser-only globals at module scope, and gate anything client-dependent (such as `useWindowDimensions()`) with `useIsHydrated()`, or hydration mismatches. `useTranslation()` returns English before hydration.
- **`baseUrl`** is `"/long-form-calc"`: the web export must be served from that sub-path. It doesn't apply to the dev server or to links outside Expo Router (plain `<a>`, `Linking`, `public/` files). Check the export under that sub-path before deploying.
- **Installed modules:** `@expo/ui`, `expo-glass-effect`, `expo-symbols`, `expo-image`, Reanimated 4 and `react-native-worklets`. Check these before adding UI or animation libraries.
