import { CalcMethodDivision } from "@/models/calcMethodDivision";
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
  const method = new CalcMethodDivision(operands);
  method.lastStep();
  return method.getLines();
}

describe("CalcMethodDivision", () => {
  it("starts with the statement and an empty result", () => {
    const method = new CalcMethodDivision(["84", "4"]);
    expect(method.getLines()).toEqual([" 84 / 4 = "]);
    expect(method.isLastStep()).toBe(false);
  });

  it("reveals one result digit, its subtrahend and the difference per round", () => {
    expect(collectSteps(new CalcMethodDivision(["84", "4"]))).toEqual([
      [" 84 / 4 = "],
      // 8 / 4 = 2, 2 * 4 = 8, 8 - 8 = 0
      [" 84 / 4 = 2"],
      [" 84 / 4 = 2", "-8"],
      [" 84 / 4 = 2", "-8", " 0"],
      // Bring down the 4
      [" 84 / 4 = 2", "-8", "  4"],
      // 4 / 4 = 1, 1 * 4 = 4, 4 - 4 = 0
      [" 84 / 4 = 21", "-8", "  4"],
      [" 84 / 4 = 21", "-8", "  4", " -4"],
      [" 84 / 4 = 21", "-8", "  4", " -4", "  0"],
    ]);
  });

  it("shows the remainder in the last step", () => {
    expect(collectSteps(new CalcMethodDivision(["17", "5"]))).toEqual([
      [" 17 / 5 = "],
      [" 17 / 5 = 3"],
      [" 17 / 5 = 3", "-15"],
      [" 17 / 5 = 3", "-15", "  2"],
      [" 17 / 5 = 3 R 2", "-15", "  2"],
    ]);
  });

  it("brings down a digit next to a non-zero difference", () => {
    expect(finalLines(["1000", "7"])).toEqual([
      " 1000 / 7 = 142 R 6",
      " -7",
      "  30",
      " -28",
      "   20",
      "  -14",
      "    6",
    ]);
  });

  it.each([
    // A result digit of 0 at the end
    [["100", "10"], [" 100 / 10 = 10", "-10", "   0", "  -0", "   0"]],
    [["600", "5"], [" 600 / 5 = 120", "-5", " 10", "-10", "   0", "  -0", "   0"]],
    // The first minuend uses every digit of the dividend
    [["125", "25"], [" 125 / 25 = 5", "-125", "   0"]],
    [["9", "3"], [" 9 / 3 = 3", "-9", " 0"]],
    [["5", "5"], [" 5 / 5 = 1", "-5", " 0"]],
    [["7", "2"], [" 7 / 2 = 3 R 1", "-6", " 1"]],
  ])("divides %j", (operands, expected) => {
    expect(finalLines(operands)).toEqual(expected);
  });

  it("handles the longest allowed dividend", () => {
    const lines = finalLines(["9999999", "3"]);
    expect(lines[0]).toBe(" 9999999 / 3 = 3333333");
    expect(lines[lines.length - 1]).toBe("       0");
  });

  // Bug: when a brought-down digit is smaller than the divisor, the result
  // digit must be 0 and only that one digit is brought down. getMinuend keeps
  // bringing digits down instead, so the work lines go wrong (1005 / 5 ends
  // with 5 left over) and result digits get lost (1234 / 12 shows 10, not 102).
  // When this is fixed, these tests fail: change `it.failing` to `it`.
  it.failing.each([
    [["1005", "5"], " 1005 / 5 = 201", "    0"],
    [["1234", "12"], " 1234 / 12 = 102 R 10", "   10"],
  ])("puts a 0 in the result for a digit smaller than the divisor (%j)", (operands, topLine, lastLine) => {
    const lines = finalLines(operands);
    expect(lines[0]).toBe(topLine);
    expect(lines[lines.length - 1]).toBe(lastLine);
  });

  it.each([
    [["84", "4"]],
    [["17", "5"]],
    [["1000", "7"]],
    [["600", "5"]],
    [["9999999", "3"]],
  ])("changes the lines at every step (%j)", (operands) => {
    const steps = collectSteps(new CalcMethodDivision(operands));
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i]).not.toEqual(steps[i - 1]);
    }
  });

  // Same bug as above: 1005 / 5 repeats two steps without any change.
  it.failing("changes the lines at every step when the result has a 0 inside", () => {
    const steps = collectSteps(new CalcMethodDivision(["1005", "5"]));
    for (let i = 1; i < steps.length; i++) {
      expect(steps[i]).not.toEqual(steps[i - 1]);
    }
  });

  it.each([
    [["3", "8"], " 3 / 8 = 0 R 3"],
    [["0", "5"], " 0 / 5 = 0"],
  ])("shows the result in one step when the divisor is larger (%j)", (operands, line) => {
    expect(collectSteps(new CalcMethodDivision(operands))).toEqual([[line]]);
  });

  it.each([
    [["7", "0"], " 7 / 0 = Infinity"],
    [["0", "0"], " 0 / 0 = Infinity"],
  ])("shows Infinity in one step when dividing by zero (%j)", (operands, line) => {
    expect(collectSteps(new CalcMethodDivision(operands))).toEqual([[line]]);
  });

  it("uses absolute values and treats invalid input as 0", () => {
    expect(finalLines(["-84", "4"])[0]).toBe(" 84 / 4 = 21");
    expect(finalLines(["abc", "4"])).toEqual([" 0 / 4 = 0"]);
  });

  it("does not change earlier steps when moving forward", () => {
    const method = new CalcMethodDivision(["84", "4"]);
    method.lastStep();
    method.resetStep();
    expect(method.getLines()).toEqual([" 84 / 4 = "]);
  });

  it("produces no steps unless there are exactly two operands", () => {
    for (const operands of [["5"], ["8", "4", "2"]]) {
      const method = new CalcMethodDivision(operands);
      expect(method.getLines()).toEqual([]);
      expect(method.isLastStep()).toBe(true);
    }
  });
});
