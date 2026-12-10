const { add, subtract, multiply, divide, calculate } = require('../calculator');

describe('addition', () => {
  test.each([
    [2, 3, 5],
    [0, 0, 0],
    [-4, 7, 3],
    [1.5, 2.25, 3.75],
  ])('adds %p and %p to get %p', (first, second, result) => {
    expect(add(first, second)).toBe(result);
  });
});

describe('subtraction', () => {
  test.each([
    [10, 4, 6],
    [0, 0, 0],
    [4, 7, -3],
    [5.5, 2.25, 3.25],
  ])('subtracts %p from %p to get %p', (first, second, result) => {
    expect(subtract(first, second)).toBe(result);
  });
});

describe('multiplication', () => {
  test.each([
    [45, 2, 90],
    [0, 5, 0],
    [-3, 4, -12],
    [1.5, 2, 3],
  ])('multiplies %p by %p to get %p', (first, second, result) => {
    expect(multiply(first, second)).toBe(result);
  });
});

describe('division', () => {
  test.each([
    [20, 5, 4],
    [0, 5, 0],
    [-12, 3, -4],
    [7.5, 2.5, 3],
  ])('divides %p by %p to get %p', (first, second, result) => {
    expect(divide(first, second)).toBe(result);
  });

  test.each([0, -0])('throws when dividing by %p', (divisor) => {
    expect(() => divide(10, divisor)).toThrow(
      new RangeError('Cannot divide by zero.'),
    );
  });
});

describe('operand validation', () => {
  test.each([
    ['addition', add],
    ['subtraction', subtract],
    ['multiplication', multiply],
    ['division', divide],
  ])('%s rejects non-finite operands', (_name, operation) => {
    expect(() => operation(Infinity, 1)).toThrow(
      new TypeError('Both operands must be finite numbers.'),
    );
    expect(() => operation(1, NaN)).toThrow(
      new TypeError('Both operands must be finite numbers.'),
    );
  });
});

describe('calculate', () => {
  test.each([
    [2, '+', 3, 5],
    [10, '-', 4, 6],
    [45, '*', 2, 90],
    [20, '/', 5, 4],
  ])('calculates %p %p %p to get %p', (first, operator, second, result) => {
    expect(calculate(first, operator, second)).toBe(result);
  });

  test('throws when the operator is unsupported', () => {
    expect(() => calculate(2, '^', 3)).toThrow(
      new Error('Unsupported operation. Use +, -, *, or /.'),
    );
  });

  test('propagates division-by-zero errors', () => {
    expect(() => calculate(10, '/', 0)).toThrow(
      new RangeError('Cannot divide by zero.'),
    );
  });
});
