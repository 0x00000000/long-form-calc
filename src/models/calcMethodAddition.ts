import { CalcMethodBase } from "./calcMethodBase";

export class CalcMethodAddition extends CalcMethodBase {
  constructor(operands: string[]) {
    super(operands);
    this.initSteps();
  }

  protected initSteps(): void {
    this.resetLinesForStep();

    if (this.getOperandsCount() < 2)
      return;


    const resultLineIndex: number = this.getOperandsCount() + 1;

    let lines = this.getFirstStepLines();
    this.setLinesForStep(0, this.getShiftedRightLines(lines));

    const lastStep = this.getDigitsCount(this.getResult());
    for (let step: number = 1; step <= lastStep; step++) {
      lines[resultLineIndex] = this.getResult().toString().slice(-1 * step);
      this.setLinesForStep(step, this.getShiftedRightLines(lines));
    }
  }

  protected getFirstStepLines(): string[] {
    const lines: string[] = [];

    lines[0] = this.getOperand(0).toString();
    for (let i = 1; i < this.getOperandsCount(); i++) {
      lines[i] = this.getPrefixSymbol() + this.getOperand(i).toString();
    }
    
    const maxOperandsLength: number = this.getMaxLength(lines);
    const resultLingth: number = this.getDigitsCount(this.getResult());
    const maxLength: number = Math.max(maxOperandsLength, resultLingth);

    const separateLineIndex: number = this.getOperandsCount();
    const resultLineIndex: number = this.getOperandsCount() + 1;

    lines[separateLineIndex] = this.getSeparateLine(maxLength);
    lines[resultLineIndex] = "";

    return lines;
  }

  protected getResult(): number {
    let result: number = this.getOperand(0);
    for (let i = 1; i < this.getOperandsCount(); i++) {
      result += this.getOperand(i);
    }

    return result;
  }

  protected getPrefixSymbol(): string {
    return "+";
  }
}
