// Supports basic arithmetic, modulo (%), exponentiation (^), and square roots.
function validateOperands(first, second) {
  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    throw new TypeError('Both operands must be finite numbers.');
  }
}

function add(first, second) {
  validateOperands(first, second);
  return first + second;
}

function subtract(first, second) {
  validateOperands(first, second);
  return first - second;
}

function multiply(first, second) {
  validateOperands(first, second);
  return first * second;
}

function divide(first, second) {
  validateOperands(first, second);

  if (second === 0) {
    throw new RangeError('Cannot divide by zero.');
  }

  return first / second;
}

function modulo(first, second) {
  validateOperands(first, second);

  if (second === 0) {
    throw new RangeError('Cannot modulo by zero.');
  }

  return first % second;
}

function power(base, exponent) {
  validateOperands(base, exponent);
  return base ** exponent;
}

function squareRoot(number) {
  if (!Number.isFinite(number)) {
    throw new TypeError('The operand must be a finite number.');
  }

  if (number < 0) {
    throw new RangeError('Cannot calculate the square root of a negative number.');
  }

  return Math.sqrt(number);
}

function calculate(first, operator, second) {
  switch (operator) {
    case '+':
      return add(first, second);
    case '-':
      return subtract(first, second);
    case '*':
      return multiply(first, second);
    case '/':
      return divide(first, second);
    case '%':
      return modulo(first, second);
    case '^':
      return power(first, second);
    case 'sqrt':
      return squareRoot(first);
    default:
      throw new Error('Unsupported operation. Use +, -, *, /, %, ^, or sqrt.');
  }
}

function main(args) {
  if (
    args.length === 2 &&
    args[0] === 'sqrt' &&
    args[1].trim() !== ''
  ) {
    const number = Number(args[1]);

    if (!Number.isFinite(number)) {
      throw new TypeError('The operand must be a valid finite number.');
    }

    console.log(squareRoot(number));
    return;
  }

  if (args.length !== 3 || args.some((argument) => argument.trim() === '')) {
    throw new Error(
      'Usage: node src/calculator.js <number> <+|-|*|/|%|^> <number> | sqrt <number>',
    );
  }

  const first = Number(args[0]);
  const second = Number(args[2]);

  if (!Number.isFinite(first) || !Number.isFinite(second)) {
    throw new TypeError('Both operands must be valid finite numbers.');
  }

  console.log(calculate(first, args[1], second));
}

if (require.main === module) {
  try {
    main(process.argv.slice(2));
  } catch (error) {
    console.error(error.message);
    process.exitCode = 1;
  }
}

module.exports = {
  add,
  subtract,
  multiply,
  divide,
  modulo,
  power,
  squareRoot,
  calculate,
};
