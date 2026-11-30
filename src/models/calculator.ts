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

const OPERATORS = Object.keys(CALC_METHODS) as Operator[];

function isOperator(text: string): text is Operator {
  return Object.hasOwn(CALC_METHODS, text);
}

export class Calculator {
  private calcMethod: CalcMethod = new CalcMethodEmpty([]);
  private operand1: string = "";
  private operand2: string = "";
  private operator: string = "";

  public init(operand1: string, operand2: string, operator: string) {
    this.operand1 = operand1;
    this.operand2 = operand2;
    this.operator = operator;
    this.calcMethod = this.getCalcMethod();
  }

  public getLines(): string[] {
    return this.calcMethod.getLines();
  }

  public resetStep(): void {
    this.calcMethod.resetStep();
  }

  public nextStep(): void {
    this.calcMethod.nextStep();
  }

  public lastStep(): void {
    this.calcMethod.lastStep();
  }

  public isLastStep(): boolean {
    return this.calcMethod.isLastStep();
  }

  public getProgressCurrentStep(): number {
    return this.calcMethod.getProgressCurrentStep();
  }

  public getProgressLastStep(): number {
    return this.calcMethod.getProgressLastStep();
  }

  public getOperatorsList(): Operator[] {
    return OPERATORS;
  }

  private getCalcMethod(): CalcMethod {
    const operands = [this.operand1, this.operand2];
    const MethodClass: CalcMethodClass = isOperator(this.operator)
      ? CALC_METHODS[this.operator]
      : CalcMethodEmpty;
    return new MethodClass(operands);
  }

}
