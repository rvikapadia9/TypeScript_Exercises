// Explain with a code example why the following code does NOT modify the original string. What concept does this demonstrate?

let greeting: string = "hello";
greeting.toUpperCase();
console.log(greeting); // What gets printed?

//explanation:
// The toUpperCase() method returns a new string with all characters converted to uppercase.
// It does not modify the original string.
// This demonstrates the concept of immutability.