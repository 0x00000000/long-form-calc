import { CalcMethodBase } from "@/models/calcMethodBase";
import { CalcMethodSubtraction } from "@/models/calcMethodSubtraction";

function collectSteps(method: CalcMethodBase): string[][] {
  method.resetStep();
  const steps = [method.getLines()];
  while (!method.isLastStep()) {
    method.nextStep();
    steps.push(method.getLines());
  }
  return steps;
}

describe("CalcMethodSubtraction", () => {
  it("reveals the difference one digit per step, right to left", () => {
    const method = new CalcMethodSubtraction(["50", "8"]);
    expect(collectSteps(method)).toEqual([
      ["50", "-8", "--", "  "],
      ["50", "-8", "--", " 2"],
      ["50", "-8", "--", "42"],
    ]);
  });

  it("shows the minus sign as the final step of a negative result", () => {
    const method = new CalcMethodSubtraction(["3", "8"]);
    expect(collectSteps(method)).toEqual([
      [" 3", "-8", "--", "  "],
      [" 3", "-8", "--", " 5"],
      [" 3", "-8", "--", "-5"],
    ]);
  });

  it("widens the layout for a negative result longer than the operands", () => {
    const method = new CalcMethodSubtraction(["1", "99"]);
    method.lastStep();
    expect(method.getLines()).toEqual(["  1", "-99", "---", "-98"]);
  });

  it("handles a zero result", () => {
    const method = new CalcMethodSubtraction(["25", "25"]);
    expect(collectSteps(method)).toEqual([
      [" 25", "-25", "---", "   "],
      [" 25", "-25", "---", "  0"],
    ]);
  });

  it("subtracts every following operand from the first", () => {
    const method = new CalcMethodSubtraction(["20", "5", "3"]);
    method.lastStep();
    expect(method.getLines()).toEqual(["20", "-5", "-3", "--", "12"]);
  });

  it("uses absolute values of negative inputs", () => {
    const method = new CalcMethodSubtraction(["-10", "-4"]);
    method.lastStep();
    expect(method.getLines()).toEqual(["10", "-4", "--", " 6"]);
  });

  it("produces no steps with fewer than two operands", () => {
    const method = new CalcMethodSubtraction(["5"]);
    expect(method.getLines()).toEqual([]);
    expect(method.isLastStep()).toBe(true);
  });
});
