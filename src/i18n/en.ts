// English is the source language: its keys are the translation keys, and
// every other language must define all of them.
export const en = {
  appTitle: "Long-form calculator",
  operand1: "Operand 1",
  operand2: "Operand 2",
  nextStep: "Next step",
  showResult: "Show result",
  showSolution: "Show solution",
  clearSolution: "Clear solution",
  steps: "Steps:",
};

export type TranslationKey = keyof typeof en;
export type Translations = Record<TranslationKey, string>;
