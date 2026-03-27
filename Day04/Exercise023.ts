// 8. Write a program that performs basic arithmetic operations (addition, subtraction,
// multiplication, and division) using a do-while loop until the user chooses to exit. 
let num1 = 10;
let num2 = 20;
let operation = "+";
let result = 0;

do {
  switch (operation) {
    case "+":
      result = num1 + num2;
      console.log(`Result: ${result}`);
      break;
    case "-":
      result = num1 - num2;
      console.log(`Result: ${result}`);
      break;
    case "*":
      result = num1 * num2;
      console.log(`Result: ${result}`);
      break;
    case "/":
      if (num2 === 0) {
        console.error("Error: Division by zero");
      } else {
        result = num1 / num2;
        console.log(`Result: ${result}`);
      }
      break;
    case "exit":
      // do nothing; loop will end
      break;
    default:
      console.warn("Unknown operation. Use +, -, *, / or 'exit'.");
  }

  const input = prompt("Enter operation (+, -, *, /) or 'exit' to quit");
  operation = (input ?? "").trim().toLowerCase();
} while (operation !== "exit");

export {};