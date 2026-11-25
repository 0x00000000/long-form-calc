import { CalcMethodBase } from "./calcMethodBase";

export class CalcMethodMultiplication extends CalcMethodBase {
  constructor(operands: string[]) {
    super(operands);
    this.initSteps();
  }

  protected initSteps(): void {
    this.resetLinesForStep();

    if (this.getOperandsCount() != 2)
      return;

    const lines = this.getFirstStepLines();
    this.setLinesForStep(0, this.getShiftedRightLines(lines));

    if (this.getOperand(0) === 0 || this.getOperand(1) === 0) {
      const resultLineIndex: number = this.getOperandsCount() + 1;
      lines[resultLineIndex] = this.getResult().toString();
      this.setLinesForStep(1, this.getShiftedRightLines(lines));
    } else {
      this.addStepsWithMultipplication(lines);
      this.addStepsWithAddiction(lines);
    }
  }

  protected getFirstStepLines(): string[] {
    const lines: string[] = [];

    lines[0] = this.getOperand(0).toString();
    lines[1] = this.getPrefixSymbolMultipplication() + this.getOperand(1).toString();
    
    const maxLinesLength: number = this.getMaxLength(lines);
    const resultLingth: number = this.getDigitsCount(this.getResult());
    const maxLength: number = Math.max(maxLinesLength, resultLingth);

    const separateLineIndex: number = this.getOperandsCount();
    const resultLineIndex: number = this.getOperandsCount() + 1;

    // A "+" symbol may appear at the beginning, that's why +1
    lines[separateLineIndex] = this.getSeparateLine(maxLength + 1);
    lines[resultLineIndex] = "";

    return lines;
  }

  protected addStepsWithMultipplication(lines: string[]): void {
    let currentStep: number = 1;
    let currentLine: number = this.getOperandsCount() + 1;
    const factor1: number = this.getOperand(0);
    const factor2: number = this.getOperand(1);
    const factor2Length = this.getDigitsCount(factor2);
    for (let position: number = 0; position < factor2Length; position++) {
      const factor: number = this.getDigitWith0(factor2, position);
      const result: number = factor1 * factor;
      const resultLength: number = this.getDigitsCount(result);
      for (let visibleCount: number = 1; visibleCount <= resultLength; visibleCount++) {
        lines[currentLine] = this.getFirstDigits(result, visibleCount);
        this.setLinesForStep(currentStep++, this.getShiftedRightLines(lines));
      }
      if (position != 0) {
        lines[currentLine] = this.getPrefixSymbolAddition() + result.toString();
        this.setLinesForStep(currentStep++, this.getShiftedRightLines(lines));
      }
      currentLine++;
    }

    const maxLength: number = this.getMaxLength(lines);
    lines[currentLine] = this.getSeparateLine(maxLength);
    this.setLinesForStep(currentStep++, this.getShiftedRightLines(lines));
  }

  protected addStepsWithAddiction(lines: string[]): void {
    let currentStep: number = this.getLastStep() + 1;
    const resultLine: number = lines.length;
    const result: number = this.getResult();
    const resultLength: number = this.getDigitsCount(result);

    for (let visibleCount: number = 1; visibleCount <= resultLength; visibleCount++) {
      lines[resultLine] = this.getFirstDigits(result, visibleCount);
      this.setLinesForStep(currentStep++, this.getShiftedRightLines(lines));
    }
  }

  protected getResult(): number {
    return this.getOperand(0) * this.getOperand(1);
  }

  protected getPrefixSymbolMultipplication(): string {
    return "*";
  }

  protected getPrefixSymbolAddition(): string {
    return "+";
  }
}
