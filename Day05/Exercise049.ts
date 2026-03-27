// Function Type

// Create a type for a function:

// Takes two numbers
// Returns a number
// Then implement:
// add
// multiply

type FunctionType = (num1: number, num2: number) => number;

let add: FunctionType = (num1: number, num2: number) => num1 + num2;
let multiply: FunctionType = (num1: number, num2: number) => num1 * num2;

console.log(add(1, 2));
console.log(multiply(10, 20));
export { add, multiply };