import { getExpandedExpression, splitExpression } from "@/models/expression";

describe("getExpandedExpression", () => {
  it.each([
    ["", "1", "1"],
    ["12", "3", "123"],
    ["12", "+", "12+"],
    ["12+", "3", "12+3"],
    ["12+3", "4", "12+34"],
    ["123456", "7", "1234567"],
    ["1+123456", "7", "1+1234567"],
  ])("appends to %j the input %j", (expression, input, expected) => {
    expect(getExpandedExpression(expression, input)).toBe(expected);
  });

  it.each(["-", "*", "/"])("accepts the operator %j", (operator) => {
    expect(getExpandedExpression("6", operator)).toBe(`6${operator}`);
  });

  it("replaces a lone 0 with the next digit", () => {
    expect(getExpandedExpression("0", "5")).toBe("5");
    expect(getExpandedExpression("0", "0")).toBe("0");
  });

  it("keeps a lone 0 as the first operand when an operator follows", () => {
    expect(getExpandedExpression("0", "+")).toBe("0+");
    expect(getExpandedExpression("0+", "5")).toBe("0+5");
  });

  it("replaces a lone 0 in the second operand with the next digit", () => {
    expect(getExpandedExpression("5+0", "3")).toBe("5+3");
    expect(getExpandedExpression("5+0", "0")).toBe("5+0");
  });

  it("keeps a 0 that follows other digits", () => {
    expect(getExpandedExpression("10", "5")).toBe("105");
    expect(getExpandedExpression("5+10", "3")).toBe("5+103");
  });

  it.each([
    ["12+", "-", "12-"],
    ["12-", "/", "12/"],
    ["0+", "*", "0*"],
  ])("replaces the operator in %j with %j", (expression, operator, expected) => {
    expect(getExpandedExpression(expression, operator)).toBe(expected);
  });

  it.each([
    ["", "+", "an operator before the first digit"],
    ["1234567", "8", "an 8th digit in the first operand"],
    ["1+1234567", "8", "an 8th digit in the second operand"],
    ["12+3", "-", "a second operator after the second operand"],
    ["5+0", "+", "a second operator after a 0 second operand"],
  ])("keeps %j unchanged on %j (%s)", (expression, input) => {
    expect(getExpandedExpression(expression, input)).toBe(expression);
  });
});

describe("splitExpression", () => {
  it.each([
    ["12+34", ["12", "+", "34"]],
    ["7-3", ["7", "-", "3"]],
    ["1234567*7654321", ["1234567", "*", "7654321"]],
    ["84/4", ["84", "/", "4"]],
  ])("splits %j", (expression, expected) => {
    expect(splitExpression(expression)).toEqual(expected);
  });

  it.each(["", "12", "12+", "+34", "12345678+1", "1+12345678", "12+3-4"])(
    "returns empty parts for the incomplete or invalid %j",
    (expression) => {
      expect(splitExpression(expression)).toEqual(["", "", ""]);
    },
  );
});
