abstract class CalcMethodBase {
  private symbolLine = "-";
  private symbolEmpty = " ";

  constructor(operands: string[]) {}

  abstract getLines(): string[];

  protected getSymbolLine(): string {
    return this.symbolLine;
  }

  protected getSymbolEmpty(): string {
    return this.symbolEmpty;
  }

  protected formatLines(lines: string[]): string[] {
    const maxLength: number = this.getMaxLength(lines);
    return lines.map(
      (line: string) => {
        const prefixLength = maxLength - line.length;
        return this.getSymbolEmpty().repeat(prefixLength) + line;
      }
    );    
  }

  protected getMaxLength(lines: string[]): number {
    return lines.reduce(
      (prevVal: number, curVal: string) => curVal.length > prevVal ? curVal.length : prevVal,
      0
    );
  }
}

export default CalcMethodBase;