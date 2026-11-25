import { CalcMethodMultiplication } from "@/models/calcMethodMultiplication";
import { CalcMethod } from "@/models/calcMethod";

function collectSteps(method: CalcMethod): string[][] {
  method.resetStep();
  const steps = [method.getLines()];
  while (!method.isLastStep()) {
    method.nextStep();
    steps.push(method.getLines());
  }
  return steps;
}

function finalLines(operands: string[]): string[] {
  const method = new CalcMethodMultiplication(operands);
  method.lastStep();
  return method.getLines();
}

describe("CalcMethodMultiplication", () => {
  it("starts with the factors and an empty result line", () => {
    const method = new CalcMethodMultiplication(["12", "34"]);
    expect(method.getLines()).toEqual(["  12", " *34", "----", "    "]);
    expect(method.isLastStep()).toBe(false);
  });

  it("builds partial products from the rightmost digit, then adds them", () => {
    const method = new CalcMethodMultiplication(["12", "34"]);
    expect(collectSteps(method)).toEqual([
      ["  12", " *34", "----", "    "],
      // 12 * 4 = 48
      ["  12", " *34", "----", "   8"],
      ["  12", " *34", "----", "  48"],
      // 12 * 30 = 360
      ["  12", " *34", "----", "  48", "   0"],
      ["  12", " *34", "----", "  48", "  60"],
      ["  12", " *34", "----", "  48", " 360"],
      ["  12", " *34", "----", "  48", "+360"],
      // 48 + 360 = 408
      ["  12", " *34", "----", "  48", "+360", "----"],
      ["  12", " *34", "----", "  48", "+360", "----", "   8"],
      ["  12", " *34", "----", "  48", "+360", "----", "  08"],
      ["  12", " *34", "----", "  48", "+360", "----", " 408"],
    ]);
  });

  it.each([
    [["99", "99"], ["   99", "  *99", "-----", "  891", "+8910", "-----", " 9801"]],
    [["10", "10"], ["  10", " *10", "----", "   0", "+100", "----", " 100"]],
    [["21", "13"], ["  21", " *13", "----", "  63", "+210", "----", " 273"]],
  ])("multiplies %j", (operands, expected) => {
    expect(finalLines(operands)).toEqual(expected);
  });

  it("reveals a single-digit product digit by digit", () => {
    const method = new CalcMethodMultiplication(["123", "4"]);
    expect(collectSteps(method)).toEqual([
      [" 123", "  *4", "----", "    "],
      [" 123", "  *4", "----", "   2"],
      [" 123", "  *4", "----", "  92"],
      [" 123", "  *4", "----", " 492"],
      [" 123", "  *4", "----", " 492", "----"],
      [" 123", "  *4", "----", " 492", "----", "   2"],
      [" 123", "  *4", "----", " 492", "----", "  92"],
      [" 123", "  *4", "----", " 492", "----", " 492"],
    ]);
  });

  it.each([
    [["0", "5"], ["  0", " *5", "---", "   "]],
    [["25", "0"], [" 25", " *0", "---", "   "]],
  ])("shows the result in one step when a factor is zero (%j)", (operands, first) => {
    const method = new CalcMethodMultiplication(operands);
    const steps = collectSteps(method);
    expect(steps).toHaveLength(2);
    expect(steps[0]).toEqual(first);
    expect(steps[1][3].trim()).toBe("0");
  });

  it("uses absolute values and treats invalid input as 0", () => {
    expect(finalLines(["-12", "3"])).toEqual([" 12", " *3", "---", " 36", "---", " 36"]);
    expect(finalLines(["abc", "7"])).toEqual(["  0", " *7", "---", "  0"]);
  });

  it("keeps every line in a step the same width", () => {
    const method = new CalcMethodMultiplication(["987", "65"]);
    for (const lines of collectSteps(method)) {
      const widths = new Set(lines.map((line) => line.length));
      expect(widths.size).toBe(1);
    }
  });

  it("does not change earlier steps when moving forward", () => {
    const method = new CalcMethodMultiplication(["12", "34"]);
    method.lastStep();
    method.resetStep();
    expect(method.getLines()).toEqual(["  12", " *34", "----", "    "]);
  });

  it("produces no steps unless there are exactly two operands", () => {
    for (const operands of [["5"], ["2", "3", "4"]]) {
      const method = new CalcMethodMultiplication(operands);
      expect(method.getLines()).toEqual([]);
      expect(method.isLastStep()).toBe(true);
    }
  });
});
