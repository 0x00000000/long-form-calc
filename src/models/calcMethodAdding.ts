import CalcMethodBase from "./calcMethodBase";

class CalcMethodAdding extends CalcMethodBase {
  private operands: number[] = [];

  constructor(operands: string[]) {
    super(operands);

    this.operands = operands.map((line) => parseInt(line) || 0);
  }

  getLines(): string[] {
    if (this.operands.length < 2)
      return [];

    const lines: string[] = [];

    lines[0] = Math.abs(this.operands[0]).toString();
    for (let i = 1; i < this.operands.length; i++) {
      lines[i] = '+' + Math.abs(this.operands[i]).toString();
    }
    
    const sum: number = this.operands.reduce(
      (prevVal: number, curVal: number) => prevVal + Math.abs(curVal),
      0
    );
    const maxLength: number = this.getMaxLength(lines);

    lines.push(this.getSymbolLine().repeat(maxLength));
    lines.push(sum.toString());
    
    return this.formatLines(lines);
  }
}

export default CalcMethodAdding;
