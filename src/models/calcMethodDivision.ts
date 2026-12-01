import { CalcMethodBase } from "./calcMethodBase";

export class CalcMethodDivision extends CalcMethodBase {
  private signOffset: number = 1;

  constructor(operands: string[]) {
    super(operands);
    this.initSteps();
  }

  protected initSteps(): void {
    this.resetLinesForStep();

    if (this.getOperandsCount() !== 2)
      return;

    this.addStepZero();

    if (this.getOperand(1) === 0) {
      this.addLastStepDividedByZero();
    } else if (this.getOperand(1) > this.getOperand(0)) {
      this.addLastStepDivisorTooBig();
    } else {
      this.addStepsWithDivision();
    }
  }

  private addStepZero() {
    this.setLinesForStep(0, [this.getStatement()]);
  }

  private addLastStepDividedByZero(): void {
    const currentStep = this.getLastStep();
    const lines: string[] = [this.getStatement() + this.getInfinityString()];
    this.setLinesForStep(currentStep, lines);
  }

  private addLastStepDivisorTooBig(): void {
    const currentStep = this.getLastStep();
    const resultOffset: number = this.getDigitsCount(this.getResult()) - 1;
    const lines: string[] = [this.getTopLine(resultOffset, true)];
    this.setLinesForStep(currentStep, lines);
  }

  private addStepsWithDivision(): void {
    let currentStep: number = this.getLastStep() + 1;
    let currentLine: number = 1;
    let lines: string[] = [];

    let dividend: number = this.getOperand(0);
    let divisor: number = this.getOperand(1);
    const result: number = this.getResult();
    let resultOffset: number = 0;

    let subtrahend: number;
    let difference: number;
    
    let minuend: number = this.getFirstMinuend(dividend, divisor, 0, 0);
    const lineOffset: number = this.getDigitsCount(minuend);

    const maxRepeatsCount: number = 20;
    let repeatsCount: number = 0;
    do {
      this.setLinesResult(lines, resultOffset, false);
      this.setLinesForStep(currentStep++, lines);

      subtrahend = this.getLeftDigit(result, resultOffset) * divisor;
      this.setLinesSubstragend(lines, currentLine, resultOffset, lineOffset, subtrahend);
      this.setLinesForStep(currentStep++, lines);
      currentLine++;

      difference = minuend - subtrahend;
      this.setLinesDifference(lines, currentLine, resultOffset, lineOffset, difference);
      this.setLinesForStep(currentStep++, lines);


      minuend = this.getNextMinuend(dividend, divisor, difference, resultOffset + lineOffset);
      resultOffset++;

      if (resultOffset < this.getDigitsCount(result)) {
        this.setLinesMinuend(lines, currentLine, resultOffset, lineOffset, minuend);
        this.setLinesForStep(currentStep++, lines);
        currentLine++;
      } else {
        if (this.getRemainder() !== 0) {
          this.setLinesResult(lines, resultOffset, true);
          this.setLinesForStep(currentStep++, lines);
        }
      }

    } while (resultOffset < this.getDigitsCount(result) && ++repeatsCount < maxRepeatsCount);
  }

  private setLinesResult(
    lines: string[], resultOffset: number, showRemainder: boolean): void {
      lines[0] = this.getTopLine(resultOffset, showRemainder);
  }

  private setLinesSubstragend(
    lines: string[], currentLine: number, resultOffset: number, lineOffset: number, subtrahend: number): void {
    let line: string = this.getPrefixSubtraction() + subtrahend.toString();
    line = this.getWithLeftSpaces(
      line,
      resultOffset + lineOffset - this.getDigitsCount(subtrahend)
    );
    lines[currentLine] = line;
  }

  private setLinesDifference(
    lines: string[], currentLine: number, resultOffset: number, lineOffset: number, difference: number
  ) {
    const line: string = this.getWithLeftSpaces(
      difference.toString(),
      resultOffset + lineOffset - this.getDigitsCount(difference) + this.signOffset
    );
    lines[currentLine] = line;
  }

  private setLinesMinuend(
    lines: string[], currentLine: number, resultOffset: number, lineOffset: number, minuend: number
  ) {
    const line: string = this.getWithLeftSpaces(
      minuend.toString(),
      resultOffset + lineOffset - this.getDigitsCount(minuend) + this.signOffset
    );
    lines[currentLine] = line;
  }

  private getFirstMinuend(
    dividend: number,
    divisor: number,
    prevMinuend: number,
    dividendOffset: number
  ): number {
    if (divisor > dividend)
      return dividend;

    let minuend: number = this.getNextMinuend(dividend, divisor, prevMinuend, dividendOffset);
    while (minuend < divisor) {
      dividendOffset++;
      minuend = this.getNextMinuend(dividend, divisor, minuend, dividendOffset);
    }

    return minuend;
  }

  private getNextMinuend(
    dividend: number,
    divisor: number,
    prevMinuend: number,
    dividendOffset: number
  ): number {
    if (divisor > dividend)
      return dividend;

    if (dividendOffset >= this.getDigitsCount(dividend))
      return prevMinuend;

    let digit: number = this.getLeftDigit(dividend, dividendOffset);
    return prevMinuend * 10 + digit;
  }

  private getStatement(): string {
    const line: string = this.getWithLeftSpaces(
      this.getOperand(0) + this.getDivisionOperator()
      + this.getOperand(1) + this.getEqualityOperator(),
      this.signOffset
    );
    return line;
  }

  private getTopLine(resultOffset: number = 0, showRemainder: boolean = false): string {
    let line: string = this.getStatement();
    const visibleResultLength: number = resultOffset + 1;
    if (visibleResultLength) {
      line += this.getLeftDigitsString(this.getResult(), visibleResultLength).toString();
    }
    if (showRemainder) {
      const remainder: number = this.getRemainder();
      if (remainder !== 0) {
        line += this.getRemainderString() + remainder.toString();
      }
    }
    return line;
  }

  private getEqualityOperator(): string {
    return " = ";
  }

  private getDivisionOperator(): string {
    return " / ";
  }

  private getPrefixSubtraction(): string {
    return "-";
  }

  private getInfinityString(): string {
    return "Infinity";
  }

  private getRemainderString(): string {
    return " R ";
  }

  private getResult(): number {
    return Math.floor(this.getOperand(0) / this.getOperand(1));
  }

  private getRemainder(): number {
    return this.getOperand(0) % this.getOperand(1);
  }
}