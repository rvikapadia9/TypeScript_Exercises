// Given a template string "Hello, {name}! You have {count} messages.", write a function that replaces both {name} and {count} with actual values passed as arguments.

// fillTemplate("Hello, {name}! You have {count} messages.", "Riya", 5)
// → "Hello, Riya! You have 5 messages."

function fillTemplate(template: string, name: string, count: number): string {
    return template.replace("{name}", name).replace("{count}", count.toString());
}
console.log(fillTemplate("Hello, {name}! You have {count} messages.", "Riya", 5));
export{fillTemplate}

//explanation:
// The replace() method replaces a specified value with another value in a string.
// The toString() method converts a value to a string.

