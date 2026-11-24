import { CalcMethodAddition } from "./calcMethodAddition";

export class CalcMethodSubtraction extends CalcMethodAddition {
  constructor(operands: string[]) {
    super(operands);
    this.initSteps();
  }

  protected getResult(): number {
    let result: number = this.getOperand(0);
    for (let i = 1; i < this.getOperandsCount(); i++) {
      result -= this.getOperand(i);
    }

    return result;
  }

  protected getPrefixSymbol(): string {
    return "-";
  }

}
