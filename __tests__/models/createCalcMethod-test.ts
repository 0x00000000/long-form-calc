import { OPERATORS, createCalcMethod } from "@/models/createCalcMethod";
import { CalcMethodAddition } from "@/models/calcMethodAddition";
import { CalcMethodSubtraction } from "@/models/calcMethodSubtraction";
import { CalcMethodMultiplication } from "@/models/calcMethodMultiplication";
import { CalcMethodDivision } from "@/models/calcMethodDivision";
import { CalcMethodEmpty } from "@/models/calcMethodEmpty";

describe("OPERATORS", () => {
  it("lists the operators in button order", () => {
    expect(OPERATORS).toEqual(["+", "-", "*", "/"]);
  });
});

describe("createCalcMethod", () => {
  it.each([
    ["+", CalcMethodAddition],
    ["-", CalcMethodSubtraction],
    ["*", CalcMethodMultiplication],
    ["/", CalcMethodDivision],
  ])("creates the method for %j", (operator, expectedClass) => {
    expect(createCalcMethod(operator, ["6", "3"])).toBeInstanceOf(expectedClass);
  });

  it("passes the operands to the method", () => {
    const method = createCalcMethod("+", ["12", "345"]);
    expect(method.getLines()).toEqual(["  12", "+345", "----"]);
    method.lastStep();
    expect(method.getLines()).toEqual(["  12", "+345", "----", " 357"]);
  });

  it("returns a method at its first step", () => {
    const method = createCalcMethod("/", ["84", "4"]);
    expect(method.getProgressCurrentStep()).toBe(1);
    expect(method.getLines()).toEqual([" 84 / 4 = "]);
  });

  it("returns a new method on every call", () => {
    const first = createCalcMethod("+", ["12", "345"]);
    first.lastStep();
    const second = createCalcMethod("+", ["12", "345"]);
    expect(second).not.toBe(first);
    expect(second.getProgressCurrentStep()).toBe(1);
  });

  // "toString" and "constructor" exist on every object, so a plain lookup in
  // the operator map would find them.
  it.each(["#", "", "toString", "constructor"])(
    "returns a method without steps for the unknown operator %j",
    (operator) => {
      const method = createCalcMethod(operator, ["6", "7"]);
      expect(method).toBeInstanceOf(CalcMethodEmpty);
      expect(method.getLines()).toEqual([]);
      expect(method.isLastStep()).toBe(true);
      expect(() => {
        method.nextStep();
        method.lastStep();
        method.resetStep();
      }).not.toThrow();
    },
  );
});
