// The expression typed on the keypad: operand, operator, operand
// (e.g. "12+34"), each operand at most 7 digits.

// Returns the expression with the typed digit or operator appended, or the
// expression unchanged if the result would not be a valid (partial) expression.
// A lone "0" is replaced by the next digit.
export function getExpandedExpression(expression: string, digit: string): string {
  let newExpression: string;
  if (expression === "0" && /^\d$/.test(digit)) {
    // Zero as the first digit on the first number
    newExpression = digit;
  } else if (/\D$/.test(expression) && /^\D$/.test(digit)) {
    // Change the operator
    newExpression = expression.slice(0, -1) + digit;
  } else if (/\D0$/.test(expression) && /^\d$/.test(digit)) {
    // Zero as the first digit on the second number
    newExpression = expression.slice(0, -1) + digit;
  } else {
    newExpression = expression + digit;
  }
  
  const regex = /^\d{1,7}(\D\d{0,7})?$/;
  if (regex.test(newExpression)) {
    return newExpression;
  }

  return expression;
}

// Splits a complete expression into [operand1, operator, operand2], or returns
// ["", "", ""] if it is not complete.
export function splitExpression(expression: string): string[] {
  const regex = /^(\d{1,7})(\D)(\d{1,7})$/;
  const arr = regex.exec(expression) || [];
  if (arr.length === 4) {
    return [arr[1], arr[2], arr[3]];
  }

  return ["", "", ""];
}
