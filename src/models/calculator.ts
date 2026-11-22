import CalcMethodAdding from "./calcMethodAdding";
import CalcMethodBase from "./calcMethodBase";

class Calculator {
  private calcMethod: CalcMethodBase | null = null;
  private operand1: string;
  private operand2: string;
  private operator: string;

  constructor(operand1: string, operand2: string, operator: string) {
    this.operand1 = operand1;
    this.operand2 = operand2;
    this.operator = operator;
    this.calcMethod = new CalcMethodAdding([this.operand1, this.operand2]);
  }

  public getLines(): string[] {
    return this.calcMethod?.getLines() || [];
  }
}

export default Calculator;
