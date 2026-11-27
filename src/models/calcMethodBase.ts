import { CalcMethod } from "./calcMethod";

export abstract class CalcMethodBase implements CalcMethod {
  protected readonly symbolLine = "-";
  protected readonly symbolEmpty = " ";

  protected linesForStep: string[][] = [];

  private operands: number[] = [];
  private currentStep: number = 0;

  constructor(operands: string[]) {
    this.operands = operands.map((line) => Math.abs(parseInt(line)) || 0);
  }

  public getLines(): string[] {
    return this.linesForStep[this.currentStep] || [];
  }

  public resetStep(): void {
    this.currentStep = 0;
  }

  public nextStep(): void {
    if (this.currentStep < this.getLastStep()) {
      this.currentStep++;
    }
  }

  public lastStep(): void {
    this.currentStep = this.getLastStep();
  }

  public isLastStep(): boolean {
    return this.currentStep === this.getLastStep();
  }

  public getProgressCurrentStep(): number {
    return this.currentStep + 1;
  }

  public getProgressLastStep(): number {
    return this.linesForStep.length;
  }

  protected getLastStep(): number {
    return this.linesForStep.length
      ? this.linesForStep.length - 1
      : 0;
  }

  protected getOperand(index: number): number {
    return this.operands[index] || 0;
  }

  protected getOperandsCount(): number {
    return this.operands.length;
  }

  protected resetLinesForStep(): void {
    this.linesForStep = [];
  }

  protected setLinesForStep(step: number, lines: string[]): void {
    this.linesForStep[step] = lines.slice();
  }

  protected getShiftedRightLine(line: string, maxLength: number): string {
    const prefixLength = maxLength > line.length ? maxLength - line.length : 0;
    return this.symbolEmpty.repeat(prefixLength) + line;
  }

  protected getShiftedRightLines(lines: string[]): string[] {
    const maxLength: number = this.getMaxLength(lines);
    return lines.map(
      (line: string) => this.getShiftedRightLine(line, maxLength)
    );    
  }

  protected getMaxLength(lines: string[]): number {
    return lines.reduce(
      (prevVal: number, curVal: string) => curVal.length > prevVal ? curVal.length : prevVal,
      0
    );
  }

  protected getWithLeftSpaces(line: string, count: number): string {
    if (count < 0) {
      // console.log("line:", line, "count:", count);
      return line;
    }
    return this.symbolEmpty.repeat(count) + line;
  }

  protected getSeparateLine(length: number): string {
    if (length < 0) {
      // console.log("length:", length);
      return "";
    }
    return this.symbolLine.repeat(length)
  }

  protected getDigitsCount(num: number): number {
    if (num === 0)
      return 1;

    let count = Math.floor(Math.log10(Math.abs(num))) + 1;

    if (num < 0) {
      count++;
    }
    return count;
  }

  protected getRightDigitsString(num: number, count: number): string {
    return num.toString().slice(-1 * count);
  }

  protected getLeftDigitsString(num: number, count: number): string {
    return num.toString().slice(0, count);
  }

  // The digit at position, counted from the right, f.e. getRightDigit(2345, 1) = 4
  protected getRightDigit(num: number, position: number): number {
    if (position < 0)
      return 0;

    return Math.floor(Math.abs(num) / (10 ** position)) % 10;
  }

  // The digit at `position` with its place value, f.e. getRightDigitWith0(2345, 1) = 40
  protected getRightDigitWith0(num: number, position: number): number {
    return this.getRightDigit(num, position) * (10 ** position);
  }

  // The digit at position, counted from the right, f.e. getRightDigit(2345, 1) = 4
  protected getLeftDigit(num: number, position: number): number {
    const digitsCount: number = this.getDigitsCount(Math.abs(num));
    if (position < 0 || position >= digitsCount)
      return 0;

    return this.getRightDigit(num, digitsCount - 1 - position);
  }

}
