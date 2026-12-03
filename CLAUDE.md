# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project state

Expo SDK 58 app (React Native 0.88, React 19.3, TypeScript strict): a calculator that shows long-form (column) arithmetic step by step.

- `src/app/`: a root `Stack` layout and a single `index.tsx` screen.
  - `_layout.tsx` loads the app's only font, `RobotoMono_400Regular` (`@expo-google-fonts/roboto-mono`), used by `Controls` and `Drawer`. Load fonts there, not in components.
  - `index.tsx` keeps the current `CalcMethod` in `calcMethodRef` (a `useRef`, not a module-level variable) and copies its lines and progress into state with `show()` after every action. The method changes itself on `nextStep()`/`lastStep()`, which React can't see, so don't read it during render. Changing an operand or the operator calls `reinitCalculation`, which creates a new method at step 1. Operator buttons, "Next step", "Show result" and taps on `Drawer` also call `Keyboard.dismiss()`.
  - The screen is adaptive: in landscape and at least `WIDE_SCREEN_MIN_WIDTH` (600 dp, not pixels) wide, `Controls` is on the left and `Drawer` on the right. Otherwise, and always in portrait, `Drawer` is below `Controls`. The spacing around `Drawer` depends on the layout, so it lives in `index.tsx`, not in `Drawer`. `app.json` has `"orientation": "default"` so native apps can rotate. Changing it needs a new native build.
- `src/components/`: UI.
  - `Controls`: operand inputs (digits only, at most `MAX_OPERAND_LENGTH` = 7, so products stay exact), operator buttons (the current `operator` is marked with `isSelected`), "Next step" / "Show result" and the progress box. Every element is `ELEMENT_HEIGHT` tall.
  - `ControlButton`: the app's button, built on `Pressable` (the core `Button` can't be sized or styled). `isActive={false}` makes it gray and disables it. `isSelected` gives it a thick black border (used for the current operator). Shared look and layout values (`ELEMENT_HEIGHT`, `BUTTON_GAP`, `BUTTON_COLOR`, `BUTTON_RADIUS`) live in `src/constants/theme.ts`, so change the look there, not in components.
  - `Drawer`: shows the lines of the current step in a bordered box that scrolls both ways. Lines never wrap.
- `src/i18n/`: UI translations (English, German, French, Russian, Ukrainian). `en.ts` defines the keys (`TranslationKey`). Every other language file must define all of them (`satisfies Translations`). `useTranslation()` returns `t(key)` in the first device language the app supports, falling back to English, and always English before hydration (the web export is prerendered in English). To add a language, add a file there, add it to `LANGUAGES` in `index.ts` and to `supportedLocales` of the `expo-localization` plugin in `app.json`. Never hardcode UI text in components. Model lines are not translated.
- `src/hooks/`: `useIsHydrated` is `false` during static rendering and web hydration, `true` after (and always on native).
- `src/models/`: the calculation logic, kept free of UI.
  - `CalcMethod` (`calcMethod.ts`) is the interface every calculation method implements: `getLines`, `resetStep`, `nextStep`, `lastStep`, `isLastStep`, `getProgressCurrentStep` (1-based) and `getProgressLastStep` (the step count). Code outside the `CalcMethod*` classes should depend on this interface, not on a concrete class.
  - `createCalcMethod.ts` exports `createCalcMethod(operator, operands): CalcMethod`, which creates the right `CalcMethod*` class, `OPERATORS`, and the `Operator` type (the union of the `CALC_METHODS` keys). The `CALC_METHODS` map there is the only place operators are listed: it maps each one (`+ - * /`) to its class, and its key order is the button order (`OPERATORS`). To add an operation, add one entry there. Unknown operators get `CalcMethodEmpty`.
  - `CalcMethodBase` implements `CalcMethod` and holds the operands, the step navigation and the line and digit helpers. `getRightDigit*` count positions from the right, `getLeftDigit*` from the left.
  - `CalcMethodAddition`, `CalcMethodSubtraction` (which extends addition) and `CalcMethodMultiplication` build the lines shown at each step.
  - `CalcMethodDivision` builds the lines for division. `getFirstMinuend` brings down as many leading digits of the dividend as the first minuend needs to reach the divisor. After that, `getNextMinuend` brings down exactly one digit per round, so a brought-down digit smaller than the divisor puts a 0 in the result (`1005 / 5 = 201`, `1234 / 12 = 102 R 10`).
  - `CalcMethodEmpty` handles unknown operators.
- **Spaces in lines:** the models pad lines with plain spaces (`symbolEmpty = " "`), and the tests expect plain spaces. `Drawer` turns them into non-breaking spaces (` `) when rendering, because web collapses leading spaces in single-line text. Don't put `&nbsp;` or ` ` in the models.

The template's starter code was moved to `example/` by `reset-project`. That folder is gitignored and is reference material only. Don't import from it.

## Commands

The project uses npm (`package-lock.json`, no `bun.lock`), so use `npx`, not `bunx`.

```bash
npm start                # expo start (dev server)
npm run android          # expo run:android (local native build, regenerates android/)
npm run ios              # expo run:ios
npm run web              # expo start --web
npx expo export -p web   # web build into dist/ (gitignored)
npx expo lint            # lint (config in eslint.config.js)
npx tsc --noEmit         # typecheck
npm test                 # run unit tests (Jest)
npx jest __tests__/models/createCalcMethod-test.ts  # run a single test file
```

- **Tests:** Jest with the `jest-expo` preset (config in `package.json`, per https://docs.expo.dev/develop/unit-testing/). Tests live in `__tests__/`, mirroring `src/` (e.g. `__tests__/models/` for `src/models/`), and must use the `-test.ts` suffix. Import code under test via the `@/` alias. Only logic in `src/models/` is unit-tested; UI is not.
- The `reset-project` script in `package.json` points at `./scripts/reset-project.js`, which no longer exists (it is now in `example/scripts/`). Don't run it.

## Configuration notes

- **Native folders:** `android/` exists locally from a previous `expo run:android`, but it is gitignored (`/android`, `/ios`) and generated by CNG. Configure native behavior through `app.json` and config plugins, never by editing these folders.
- **Import aliases:** `tsconfig.json` maps `@/*` to `./src/*` and `@/assets/*` to `./assets/*`.
- **`app.json` experiments:**
  - `typedRoutes`: route types are generated into `.expo/types/router.d.ts`, so `Link`/`router` hrefs are type-checked.
  - `reactCompiler`: the React Compiler is on, so manual `useMemo`/`useCallback`/`memo` is generally unnecessary.
  - `baseUrl`: `"/long-form-calc"`, so the exported asset paths and routes start with `/long-form-calc/` and the web build must be served from that sub-path (e.g. `https://example.com/long-form-calc/`), not from the server root or another folder. Changing the hosting path means changing `baseUrl` and exporting again. It only affects exports, not the dev server. Before deploying, check the export in a browser under that sub-path. Links outside Expo Router (plain `<a>`, `Linking`, files in `public/`) don't get the base URL.
- **Web:** `web.output` is `"static"`: each route is rendered to HTML at export time, so the export is plain files for any static host. Code in route files must not touch browser-only globals at module scope. The first client render must also match the prerendered HTML, or React logs a hydration mismatch. Anything that depends on the client, such as `useWindowDimensions()`, must be gated with `useIsHydrated()` (see `index.tsx`).
- **Installed modules:** `@expo/ui`, `expo-glass-effect`, `expo-symbols`, `expo-image`, Reanimated 4 and `react-native-worklets` are already installed. Check these before adding new UI or animation libraries.
