

// Write a function toCamelCase(str: string): string that converts a space-separated string to camelCase.

// toCamelCase("hello world typescript")
// // → "helloWorldTypescript"


function toCamelCase(str: string): string {
    return str.split(" ").map((word, index) => {
        if (index === 0) {
            return word;
        }
        return word.charAt(0).toUpperCase() + word.slice(1);
    }).join("");
}
console.log(toCamelCase("hello world typescript"));
export{toCamelCase}