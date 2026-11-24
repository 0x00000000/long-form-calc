import { CalcMethodAddition } from "@/models/calcMethodAddition";
import { CalcMethodBase } from "@/models/calcMethodBase";

function collectSteps(method: CalcMethodBase): string[][] {
  method.resetStep();
  const steps = [method.getLines()];
  while (!method.isLastStep()) {
    method.nextStep();
    steps.push(method.getLines());
  }
  return steps;
}

describe("CalcMethodAddition", () => {
  it("reveals the result one digit per step, right to left", () => {
    const method = new CalcMethodAddition(["12", "345"]);
    expect(collectSteps(method)).toEqual([
      ["  12", "+345", "----", "    "],
      ["  12", "+345", "----", "   7"],
      ["  12", "+345", "----", "  57"],
      ["  12", "+345", "----", " 357"],
    ]);
  });

  it("widens the layout when the result is longer than the operands", () => {
    const method = new CalcMethodAddition(["99", "1"]);
    expect(collectSteps(method)).toEqual([
      [" 99", " +1", "---", "   "],
      [" 99", " +1", "---", "  0"],
      [" 99", " +1", "---", " 00"],
      [" 99", " +1", "---", "100"],
    ]);
  });

  it("handles zero operands", () => {
    const method = new CalcMethodAddition(["0", "0"]);
    expect(collectSteps(method)).toEqual([
      [" 0", "+0", "--", "  "],
      [" 0", "+0", "--", " 0"],
    ]);
  });

  it("supports more than two operands", () => {
    const method = new CalcMethodAddition(["5", "6", "7"]);
    method.lastStep();
    expect(method.getLines()).toEqual([" 5", "+6", "+7", "--", "18"]);
  });

  it("uses absolute values and treats invalid input as 0", () => {
    const method = new CalcMethodAddition(["-4", "abc"]);
    method.lastStep();
    expect(method.getLines()).toEqual([" 4", "+0", "--", " 4"]);
  });

  it("keeps every line in a step the same width", () => {
    const method = new CalcMethodAddition(["7", "12345"]);
    for (const lines of collectSteps(method)) {
      const widths = new Set(lines.map((line) => line.length));
      expect(widths.size).toBe(1);
    }
  });

  it("does not change earlier steps when moving forward", () => {
    const method = new CalcMethodAddition(["12", "345"]);
    method.lastStep();
    method.resetStep();
    expect(method.getLines()).toEqual(["  12", "+345", "----", "    "]);
  });

  it("produces no steps with fewer than two operands", () => {
    const method = new CalcMethodAddition(["5"]);
    expect(method.getLines()).toEqual([]);
    expect(method.isLastStep()).toBe(true);
  });
});
