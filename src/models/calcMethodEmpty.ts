import { CalcMethodBase } from "./calcMethodBase";

export class CalcMethodEmpty extends CalcMethodBase {
  constructor(operands: string[]) {
    super(operands);
  }
}
