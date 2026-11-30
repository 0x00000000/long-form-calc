import { CalcMethod } from "./calcMethod";
import { CalcMethodEmpty } from "./calcMethodEmpty";
import { CalcMethodAddition } from "./calcMethodAddition";
import { CalcMethodSubtraction } from "./calcMethodSubtraction";
import { CalcMethodMultiplication } from "./calcMethodMultiplication";
import { CalcMethodDivision } from "./calcMethodDivision";

type CalcMethodClass = new (operands: string[]) => CalcMethod;

// Each operator and the class that calculates it. The order is the order of
// the buttons.
const CALC_METHODS = {
  "+": CalcMethodAddition,
  "-": CalcMethodSubtraction,
  "*": CalcMethodMultiplication,
  "/": CalcMethodDivision,
} satisfies Record<string, CalcMethodClass>;

export type Operator = keyof typeof CALC_METHODS;

// The operators in button order.
export const OPERATORS = Object.keys(CALC_METHODS) as Operator[];

function isOperator(text: string): text is Operator {
  return Object.hasOwn(CALC_METHODS, text);
}

// The calculation for `operator`, at its first step. Unknown operators get
// CalcMethodEmpty, which has no steps.
export function createCalcMethod(operator: string, operands: string[]): CalcMethod {
  const MethodClass: CalcMethodClass = isOperator(operator)
    ? CALC_METHODS[operator]
    : CalcMethodEmpty;
  return new MethodClass(operands);
}
