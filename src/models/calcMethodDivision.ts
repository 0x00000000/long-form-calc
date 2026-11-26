import { CalcMethodBase } from "./calcMethodBase";

export class CalcMethodDivision extends CalcMethodBase {
  constructor(operands: string[]) {
    super(operands);
    this.initSteps();
  }

  protected initSteps(): void {
    this.resetLinesForStep();

    if (this.getOperandsCount() !== 2)
      return;

    const lines = this.getFirstStepLines();
    this.setLinesForStep(0, this.getShiftedRightLines(lines));

    if (this.getOperand(1) === 0) {
      this.addLastStepByZero();
    } else if (this.getOperand(0) === 0) {
      this.addLastStepZero();
    } else {
      this.addStepsWithDivision(lines);
    }
  }

  private addStepsWithDivision(lines: string[]) {
      let currentStep: number = this.getLastStep() + 1;
      let line: string = this.getStatement() + this.getResult().toString();
      if (this.getResultRest()) {
        line += this.getRestString() + this.getResultRest().toString();
      }
      this.setLinesForStep(currentStep, this.getShiftedRightLines([line]));
  }

  private getStatement(): string {
    return this.getOperand(0) + this.getDivisionOperator()
      + this.getOperand(1) + this.getEqualityOperator();
  }

  private getFirstStepLines(): string[] {
    return [this.getStatement()];
  }

  private addLastStepByZero(): void {
    const currentStep = this.getLastStep();
    const lines: string[] = [this.getStatement() + this.getInfinityString()];
    this.setLinesForStep(currentStep, this.getShiftedRightLines(lines));
  }

  private addLastStepZero(): void {
    const currentStep = this.getLastStep();
    const lines: string[] = [this.getStatement() + this.getResult().toString()];
    this.setLinesForStep(currentStep, this.getShiftedRightLines(lines));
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

  private getRestString(): string {
    return " rest ";
  }

  private getResult(): number {
    return Math.floor(this.getOperand(0) / this.getOperand(1));
  }

  private getResultRest(): number {
    return this.getOperand(0)  % this.getOperand(1);
  }
}