# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project state

Expo SDK 58 app (React Native 0.88, React 19.3, TypeScript strict): a calculator that shows long-form (column) arithmetic step by step.

- `src/app/`: a root `Stack` layout and a single `index.tsx` screen.
  - `_layout.tsx` loads the app's only font, `RobotoMono_400Regular` (`@expo-google-fonts/roboto-mono`), used by `DisplayBoard`, `ProgressBar` and `Drawer`. Load fonts there, not in components.
  - `index.tsx` holds the typed `expression` in state and keeps the current `CalcMethod` in `calcMethodRef` (a `useRef`, not a module-level variable). It copies the method's lines and progress into state with `show()` after every action. The method changes itself on `nextStep()`/`lastStep()`, which React can't see, so don't read it during render. "Show solution" (`showSolution`) calls `reinitCalculation`, which creates a new method at step 1. "Clear solution" (`clearSolution`) resets it to an empty one.
<<<<<<< HEAD
  - The screen is adaptive: it is wide (`isWide`) in landscape and at least `WIDE_SCREEN_MIN_WIDTH` (600 dp, not pixels) wide. `DisplayBoard` and `ControlsSolution` are always shown, at the top (left column when wide). `showDrawerAndControls` decides the rest: when wide, the keypad (`ControlsCalc`) is in the left column and `Drawer` on the right, both always shown. When narrow, `Drawer` replaces the keypad while there is a solution, and the keypad comes back on "Clear solution". When `isWide` changes (rotation, or web hydration), `index.tsx` calls `showDrawerAndControls` again during render (the `prevIsWide` state), not in an effect. While the keypad is shown, its column fills the rest of the screen and the keypad stretches to the bottom. `ProgressBar` sits under `Drawer`, in the same column, while there is a solution, so in the wide layout it doesn't cut the keypad column short. The spacing around `Drawer` and `ProgressBar` depends on the layout, so it lives in `index.tsx`, not in those components. `app.json` has `"orientation": "default"` so native apps can rotate, and `"userInterfaceStyle": "light"` because the app has only a light design (white background, hardcoded colors): with `"automatic"`, a phone in dark mode drew white status bar text and navigation bar buttons on the white app. Changing either needs a new native build.
=======
  - The screen is adaptive: it is wide (`isWide`) in landscape and at least `WIDE_SCREEN_MIN_WIDTH` (600 dp, not pixels) wide. `DisplayBoard` and `ControlsSolution` are always shown, at the top (left column when wide). `showDrawerAndControls` decides the rest: when wide, the keypad (`ControlsCalc`) is in the left column and `Drawer` on the right, both always shown. When narrow, `Drawer` replaces the keypad while there is a solution, and the keypad comes back on "Clear solution". When `isWide` changes (rotation, or web hydration), `index.tsx` calls `showDrawerAndControls` again during render (the `prevIsWide` state), not in an effect. While the keypad is shown, its column fills the rest of the screen and the keypad stretches to the bottom. `ProgressBar` sits under `Drawer`, in the same column, while there is a solution, so in the wide layout it doesn't cut the keypad column short. The spacing around `Drawer` and `ProgressBar` depends on the layout, so it lives in `index.tsx`, not in those components. `app.json` has `"orientation": "default"` so native apps can rotate, and `"userInterfaceStyle": "light"` because the app has only a light design (white background, hardcoded colors): with `"automatic"`, a phone in dark mode drew white status bar text and navigation bar buttons on the white app. Changing either needs a new native build. That setting doesn't choose the color of the status bar text, which is transparent (edge-to-edge), so `_layout.tsx` also renders `<StatusBar style="dark" />` (`expo-status-bar`). The same goes for the Android navigation bar buttons (back, home, recents): `_layout.tsx` renders `<NavigationBar style="dark" />` (`expo-navigation-bar`), and the `expo-navigation-bar` plugin in `app.json` sets `"style": "dark"` from launch and `"enforceContrast": false`, which turns off the translucent bar behind the buttons. In both, `"dark"` means dark buttons. The `NavigationBarStyle` doc comment in the package says the opposite, but the native code treats `"dark"` as dark content on a light background.
>>>>>>> dea084a (Fixed the bug on phones with dark theme.)
- `src/components/`: UI.
  - `DisplayBoard`: shows the typed `expression` in a bordered box, right-aligned.
  - `ControlsSolution`: one row with "Next step", "Show result" (both inactive at the last step) and "Clear solution" (inactive without a solution). Its buttons are `TWO_LINE_ELEMENT_HEIGHT` tall and pass `numberOfLines={2}` to `AppButton`, so a title that doesn't fit on one line wraps to two.
  - `ControlsCalc`: the app's own keypad (there is no system keyboard and no `TextInput`): "AC", backspace, "Show solution", the digits and the operator keys, taken from `operatorsList` (`OPERATORS`) in order. It fills the space its parent gives it, its rows share it equally, and no row is shorter than `ELEMENT_HEIGHT`. Typing goes through `getExpandedExpression`, and "Show solution" splits the expression with `splitExpression` (both in `src/models/expression.ts`).
  - `AppButton`: the app's button, built on `Pressable` (the core `Button` can't be sized or styled). `isActive={false}` makes it gray and disables it. `isSelected` gives it a thick black border (currently unused). `numberOfLines` (default 1) is how many lines the title may wrap to before it is shrunk to fit. The button must be tall enough for them (`TWO_LINE_ELEMENT_HEIGHT` for 2). `AppButtonEmpty` is a blank keypad cell. Shared look and layout values (`ELEMENT_HEIGHT`, `TWO_LINE_ELEMENT_HEIGHT`, `BUTTON_GAP`, `BUTTON_COLOR`, `BUTTON_RADIUS`) live in `src/constants/theme.ts`, so change the look there, not in components.
  - `Drawer`: shows the lines of the current step in a bordered box that scrolls both ways. Lines never wrap. Tapping it shows the next step.
  - `ProgressBar`: the "step current / last" box.
- `src/i18n/`: UI translations (English, German, French, Russian, Ukrainian). `en.ts` defines the keys (`TranslationKey`). Every other language file must define all of them (`satisfies Translations`). `useTranslation()` returns `t(key)` in the first device language the app supports, falling back to English, and always English before hydration (the web export is prerendered in English). To add a language, add a file there, add it to `LANGUAGES` in `index.ts` and to `supportedLocales` of the `expo-localization` plugin in `app.json`. Never hardcode UI text in components. Model lines are not translated.
- `src/hooks/`: `useIsHydrated` is `false` during static rendering and web hydration, `true` after (and always on native).
- `src/models/`: the calculation logic, kept free of UI.
  - `expression.ts`: the expression typed on the keypad, `operand operator operand` (e.g. `12+34`), each operand at most 7 digits so products stay exact. `getExpandedExpression(expression, key)` appends a digit or operator only if the result is still a valid (partial) expression: a second operator replaces the first, and a leading `0` is replaced by the next digit. `splitExpression` returns `[operand1, operator, operand2]`, or `["", "", ""]` if the expression is incomplete.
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
