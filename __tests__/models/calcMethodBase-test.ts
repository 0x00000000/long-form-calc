import { CalcMethodBase } from "@/models/calcMethodBase";

// Exposes the protected helpers and lets each test supply its own steps.
class TestCalcMethod extends CalcMethodBase {
  constructor(operands: string[], steps: string[][] = []) {
    super(operands);
    steps.forEach((lines, step) => this.setLinesForStep(step, lines));
  }

  operand(index: number) {
    return this.getOperand(index);
  }
  operandsCount() {
    return this.getOperandsCount();
  }
  shiftedRightLine(line: string, length: number) {
    return this.getShiftedRightLine(line, length);
  }
  shiftedRightLines(lines: string[]) {
    return this.getShiftedRightLines(lines);
  }
  maxLength(lines: string[]) {
    return this.getMaxLength(lines);
  }
  separateLine(length: number) {
    return this.getSeparateLine(length);
  }
  digitsCount(num: number) {
    return this.getDigitsCount(num);
  }
  digit(num: number, position: number) {
    return this.getDigit(num, position);
  }
  digitWith0(num: number, position: number) {
    return this.getDigitWith0(num, position);
  }
  reset() {
    this.resetLinesForStep();
  }
}

describe("CalcMethodBase", () => {
  describe("operand parsing", () => {
    it("parses numeric strings", () => {
      const method = new TestCalcMethod(["12", "345"]);
      expect(method.operandsCount()).toBe(2);
      expect(method.operand(0)).toBe(12);
      expect(method.operand(1)).toBe(345);
    });

    it("converts negative numbers to their absolute value", () => {
      expect(new TestCalcMethod(["-7"]).operand(0)).toBe(7);
    });

    it("treats empty and non-numeric strings as 0", () => {
      const method = new TestCalcMethod(["", "abc"]);
      expect(method.operand(0)).toBe(0);
      expect(method.operand(1)).toBe(0);
    });

    it("keeps the leading integer part of mixed strings", () => {
      expect(new TestCalcMethod(["12abc"]).operand(0)).toBe(12);
      expect(new TestCalcMethod(["3.9"]).operand(0)).toBe(3);
    });

    it("returns 0 for an out-of-range operand index", () => {
      expect(new TestCalcMethod(["5"]).operand(3)).toBe(0);
    });
  });

  describe("step navigation", () => {
    const steps = [["a"], ["b"], ["c"]];

    it("starts at the first step", () => {
      const method = new TestCalcMethod([], steps);
      expect(method.getLines()).toEqual(["a"]);
      expect(method.isLastStep()).toBe(false);
    });

    it("advances with nextStep and stops at the last step", () => {
      const method = new TestCalcMethod([], steps);
      method.nextStep();
      expect(method.getLines()).toEqual(["b"]);
      method.nextStep();
      expect(method.getLines()).toEqual(["c"]);
      expect(method.isLastStep()).toBe(true);
      method.nextStep();
      expect(method.getLines()).toEqual(["c"]);
      expect(method.isLastStep()).toBe(true);
    });

    it("jumps with lastStep and returns with resetStep", () => {
      const method = new TestCalcMethod([], steps);
      method.lastStep();
      expect(method.getLines()).toEqual(["c"]);
      method.resetStep();
      expect(method.getLines()).toEqual(["a"]);
    });

    it("returns no lines and counts as the last step when there are no steps", () => {
      const method = new TestCalcMethod([]);
      expect(method.getLines()).toEqual([]);
      expect(method.isLastStep()).toBe(true);
      method.nextStep();
      expect(method.getLines()).toEqual([]);
    });

    it("clears steps with resetLinesForStep", () => {
      const method = new TestCalcMethod([], steps);
      method.reset();
      expect(method.getLines()).toEqual([]);
    });
  });

  describe("progress", () => {
    const steps = [["a"], ["b"], ["c"]];

    it("reports the step count as the last step", () => {
      expect(new TestCalcMethod([], steps).getProgressLastStep()).toBe(3);
      expect(new TestCalcMethod([], [["a"]]).getProgressLastStep()).toBe(1);
    });

    it("counts the current step from 1", () => {
      const method = new TestCalcMethod([], steps);
      expect(method.getProgressCurrentStep()).toBe(1);
      method.nextStep();
      expect(method.getProgressCurrentStep()).toBe(2);
      method.nextStep();
      expect(method.getProgressCurrentStep()).toBe(3);
    });

    it("does not go past the last step", () => {
      const method = new TestCalcMethod([], steps);
      method.nextStep();
      method.nextStep();
      method.nextStep();
      expect(method.getProgressCurrentStep()).toBe(method.getProgressLastStep());
    });

    it("follows lastStep and resetStep", () => {
      const method = new TestCalcMethod([], steps);
      method.lastStep();
      expect(method.getProgressCurrentStep()).toBe(3);
      method.resetStep();
      expect(method.getProgressCurrentStep()).toBe(1);
    });

    it("keeps the last step unchanged while navigating", () => {
      const method = new TestCalcMethod([], steps);
      method.nextStep();
      method.lastStep();
      method.resetStep();
      expect(method.getProgressLastStep()).toBe(3);
    });

    it("reports 0 steps when there are none", () => {
      const method = new TestCalcMethod([]);
      expect(method.getProgressLastStep()).toBe(0);
    });

    it("reports 0 steps after resetLinesForStep", () => {
      const method = new TestCalcMethod([], steps);
      method.reset();
      expect(method.getProgressLastStep()).toBe(0);
    });
  });

  describe("formatting helpers", () => {
    const method = new TestCalcMethod([]);

    it("pads a line on the left to the given length", () => {
      expect(method.shiftedRightLine("ab", 4)).toBe("  ab");
      expect(method.shiftedRightLine("ab", 2)).toBe("ab");
      expect(method.shiftedRightLine("", 3)).toBe("   ");
    });

    it("right-aligns all lines to the longest one", () => {
      expect(method.shiftedRightLines(["1", "+234", ""])).toEqual([
        "   1",
        "+234",
        "    ",
      ]);
    });

    it("does not mutate the input array", () => {
      const input = ["1", "22"];
      method.shiftedRightLines(input);
      expect(input).toEqual(["1", "22"]);
    });

    it("finds the maximum line length", () => {
      expect(method.maxLength(["a", "abc", "ab"])).toBe(3);
      expect(method.maxLength([])).toBe(0);
    });

    it("builds a separator line", () => {
      expect(method.separateLine(3)).toBe("---");
      expect(method.separateLine(0)).toBe("");
    });

    it.each([
      [0, 1],
      [7, 1],
      [9, 1],
      [10, 2],
      [99, 2],
      [100, 3],
      [999, 3],
      [1000, 4],
      [-5, 2],
      [-100, 4],
    ])("counts characters of %i as %i", (num, expected) => {
      expect(method.digitsCount(num)).toBe(expected);
    });
  });

  describe("digit helpers", () => {
    const method = new TestCalcMethod([]);

    it.each([
      [2345, 0, 5],
      [2345, 1, 4],
      [2345, 2, 3],
      [2345, 3, 2],
      [7, 0, 7],
      [0, 0, 0],
      [1005, 1, 0],
      [1005, 2, 0],
    ])("getDigit(%i, %i) is %i", (num, position, expected) => {
      expect(method.digit(num, position)).toBe(expected);
    });

    it("returns 0 for positions past the last digit", () => {
      expect(method.digit(2345, 4)).toBe(0);
      expect(method.digit(7, 10)).toBe(0);
    });

    it("ignores the sign of negative numbers", () => {
      expect(method.digit(-2345, 0)).toBe(5);
      expect(method.digit(-2345, 3)).toBe(2);
      expect(method.digit(-2345, 4)).toBe(0);
    });

    it.each([
      [2345, 0, 5],
      [2345, 1, 40],
      [2345, 2, 300],
      [2345, 3, 2000],
      [34, 0, 4],
      [34, 1, 30],
      [1005, 1, 0],
      [0, 0, 0],
      [2345, 4, 0],
      [-2345, 2, 300],
    ])("getDigitWith0(%i, %i) is %i", (num, position, expected) => {
      expect(method.digitWith0(num, position)).toBe(expected);
    });

    it("splits a number into place values that sum back to it", () => {
      const num = 908172;
      let sum = 0;
      for (let position = 0; position < 6; position++) {
        sum += method.digitWith0(num, position);
      }
      expect(sum).toBe(num);
    });
  });
});
