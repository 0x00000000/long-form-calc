import { Calculator } from "@/models/calculator";

describe("Calculator", () => {
  // Calculator.init logs the selected method; keep test output clean.
  beforeEach(() => {
    jest.spyOn(console, "log").mockImplementation(() => {});
  });

  afterEach(() => {
    jest.restoreAllMocks();
  });

  it("returns no lines before init", () => {
    const calculator = new Calculator();
    expect(calculator.getLines()).toEqual([]);
    expect(calculator.isLastStep()).toBe(false);
    expect(() => {
      calculator.nextStep();
      calculator.lastStep();
      calculator.resetStep();
    }).not.toThrow();
  });

  it("uses addition for '+'", () => {
    const calculator = new Calculator();
    calculator.init("12", "345", "+");
    expect(calculator.getLines()).toEqual(["  12", "+345", "----", "    "]);
    calculator.lastStep();
    expect(calculator.getLines()).toEqual(["  12", "+345", "----", " 357"]);
  });

  it("uses subtraction for '-'", () => {
    const calculator = new Calculator();
    calculator.init("50", "8", "-");
    calculator.lastStep();
    expect(calculator.getLines()).toEqual(["50", "-8", "--", "42"]);
  });

  it("uses multiplication for '*'", () => {
    const calculator = new Calculator();
    calculator.init("6", "7", "*");
    expect(calculator.getLines()).toEqual(["  6", " *7", "---", "   "]);
    calculator.lastStep();
    expect(calculator.getLines()).toEqual(["  6", " *7", "---", " 42", "---", " 42"]);
  });

  it("returns no lines for an unknown operator", () => {
    const calculator = new Calculator();
    calculator.init("6", "7", "/");
    expect(calculator.getLines()).toEqual([]);
    expect(calculator.isLastStep()).toBe(true);
  });

  it("delegates step navigation to the selected method", () => {
    const calculator = new Calculator();
    calculator.init("12", "345", "+");
    expect(calculator.isLastStep()).toBe(false);

    calculator.nextStep();
    expect(calculator.getLines()[3]).toBe("   7");

    calculator.lastStep();
    expect(calculator.isLastStep()).toBe(true);

    calculator.resetStep();
    expect(calculator.getLines()[3]).toBe("    ");
    expect(calculator.isLastStep()).toBe(false);
  });

  it("starts from the first step after a new init", () => {
    const calculator = new Calculator();
    calculator.init("12", "345", "+");
    calculator.lastStep();

    calculator.init("9", "4", "-");
    expect(calculator.getLines()).toEqual([" 9", "-4", "--", "  "]);
  });
});
