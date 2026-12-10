const {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  calculate,
} = require('../calculator');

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

describe('modulo', () => {
  test.each([
    [10, 3, 1],
    [12, 4, 0],
    [-10, 3, -1],
    [7.5, 2, 1.5],
  ])('returns the remainder of %p divided by %p', (first, second, result) => {
    expect(modulo(first, second)).toBe(result);
  });

  test.each([0, -0])('throws when the divisor is %p', (divisor) => {
    expect(() => modulo(10, divisor)).toThrow(
      new RangeError('Cannot modulo by zero.'),
    );
  });
});

describe('power', () => {
  test.each([
    [2, 3, 8],
    [5, 0, 1],
    [-2, 3, -8],
    [9, 0.5, 3],
    [2, -3, 0.125],
    [4, -0.5, 0.5],
  ])('raises %p to the power of %p', (base, exponent, result) => {
    expect(power(base, exponent)).toBe(result);
  });
});

describe('square root', () => {
  test.each([
    [0, 0],
    [9, 3],
    [2, Math.SQRT2],
  ])('calculates the square root of %p', (number, result) => {
    expect(squareRoot(number)).toBe(result);
  });

  test('throws when the number is negative', () => {
    expect(() => squareRoot(-1)).toThrow(
      new RangeError('Cannot calculate the square root of a negative number.'),
    );
  });

  test('rejects non-finite numbers', () => {
    expect(() => squareRoot(Infinity)).toThrow(
      new TypeError('The operand must be a finite number.'),
    );
  });
});

describe('operand validation', () => {
  test.each([
    ['addition', add],
    ['subtraction', subtract],
    ['multiplication', multiply],
    ['division', divide],
    ['modulo', modulo],
    ['power', power],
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
    [10, '%', 3, 1],
    [2, '^', 3, 8],
  ])('calculates %p %p %p to get %p', (first, operator, second, result) => {
    expect(calculate(first, operator, second)).toBe(result);
  });

  test('calculates a square root', () => {
    expect(calculate(9, 'sqrt')).toBe(3);
  });

  test('throws when the operator is unsupported', () => {
    expect(() => calculate(2, 'x', 3)).toThrow(
      new Error('Unsupported operation. Use +, -, *, /, %, ^, or sqrt.'),
    );
  });

  test('propagates division-by-zero errors', () => {
    expect(() => calculate(10, '/', 0)).toThrow(
      new RangeError('Cannot divide by zero.'),
    );
  });
});
