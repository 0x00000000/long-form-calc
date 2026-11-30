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

  private addStepsWithDivision() {
    let currentStep: number = this.getLastStep() + 1;
    let currentLine: number = 1;

    let dividend: number = this.getOperand(0);
    let divisor: number = this.getOperand(1);
    const result: number = this.getResult();
    let lines: string[] = [];
    let line: string;

    let showRemainder: boolean = false;

    let subtrahend: number;
    let difference: number;
    let differenceLeftSpaces: number;
    let resultOffset: number = 0;
    
    let minuend: number = this.getFirstMinuend(dividend, divisor, 0, 0);
    let dividendOffset: number = this.getDigitsCount(minuend);

    const maxRepeatsCount: number = 20;
    let repeatsCount: number = 0;
    do {
      // Show the next number in result
      lines[0] = this.getTopLine(resultOffset, showRemainder);
      this.setLinesForStep(currentStep++, lines);

      // Show substragend
      subtrahend = this.getLeftDigit(result, resultOffset) * divisor;
      line = this.getPrefixSubtraction() + subtrahend.toString();
      line = this.getWithLeftSpaces(
        line,
        dividendOffset - this.getDigitsCount(subtrahend)
      );
      lines[currentLine++] = line;
      this.setLinesForStep(currentStep++, lines);

      // Show difference
      difference = minuend - subtrahend;
      differenceLeftSpaces = dividendOffset - this.getDigitsCount(difference) + this.signOffset;
      line = this.getWithLeftSpaces(
        difference.toString(),
        differenceLeftSpaces
      );
      lines[currentLine] = line;
      this.setLinesForStep(currentStep++, lines);

      if (dividendOffset < this.getDigitsCount(dividend)) {
        // Show the next number near difference
        minuend = this.getNextMinuend(dividend, divisor, difference, dividendOffset);
        if (difference !== 0) {
          dividendOffset += this.getDigitsCount(minuend) - this.getDigitsCount(difference);
        } else {
          dividendOffset += this.getDigitsCount(minuend);
          differenceLeftSpaces++;
        }
        line = this.getWithLeftSpaces(
          minuend.toString(),
          differenceLeftSpaces
        );
        lines[currentLine] = line;
        this.setLinesForStep(currentStep++, lines);
      } else {
        // Inc dividendOffset, this is the last loop
        dividendOffset++;
        if (this.getRemainder() !== 0) { // Show remainder
          showRemainder = true;
          lines[0] = this.getTopLine(resultOffset, showRemainder);
          this.setLinesForStep(currentStep++, lines);
        }
      }

      currentLine++; // Go to the next line
      resultOffset++; // Show the next number from result
    } while (dividendOffset <= this.getDigitsCount(dividend) && ++repeatsCount < maxRepeatsCount);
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