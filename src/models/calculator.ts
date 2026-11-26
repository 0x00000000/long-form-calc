import { CalcMethod } from "./calcMethod";
import { CalcMethodEmpty } from "./calcMethodEmpty";
import { CalcMethodAddition } from "./calcMethodAddition";
import { CalcMethodSubtraction } from "./calcMethodSubtraction";
import { CalcMethodMultiplication } from "./calcMethodMultiplication";
import { CalcMethodDivision } from "./calcMethodDivision";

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

  private getCalcMethod() {
    let calcMethod: CalcMethod;
    switch (this.operator) {
      case "+":
        calcMethod = new CalcMethodAddition([this.operand1, this.operand2]);
        break;
      case "-":
        calcMethod = new CalcMethodSubtraction([this.operand1, this.operand2]);
        break;
      case "*":
        calcMethod = new CalcMethodMultiplication([this.operand1, this.operand2]);
        break;
      case "/":
        calcMethod = new CalcMethodDivision([this.operand1, this.operand2]);
        break;
      default:
        calcMethod = new CalcMethodEmpty([this.operand1, this.operand2]);
        break;
    }
    return calcMethod;
  }

}
