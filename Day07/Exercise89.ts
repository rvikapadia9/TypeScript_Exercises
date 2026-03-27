// Write a function buildGreeting(firstName: string, lastName: string, title: string): string that uses concat() to return a full greeting.

// buildGreeting("Priya", "Shah", "Dr.")
// // → "Welcome, Dr. Priya Shah!"

function buildGreeting(firstName: string, lastName: string, title: string): string {
    return "Welcome, ".concat(title, " ", firstName, " ", lastName, "!");
}
console.log(buildGreeting("Priya", "Shah", "Dr."));
export{buildGreeting}
