// Supports addition (+), subtraction (-), multiplication (*), and division (/).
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
    default:
      throw new Error('Unsupported operation. Use +, -, *, or /.');
  }
}

function main(args) {
  if (args.length !== 3 || args.some((argument) => argument.trim() === '')) {
    throw new Error('Usage: node src/calculator.js <number> <+|-|*|/> <number>');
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

module.exports = { add, subtract, multiply, divide, calculate };
