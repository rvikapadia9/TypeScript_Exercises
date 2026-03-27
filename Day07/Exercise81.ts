// Write a function truncate(text: string, maxLen: number): string that shortens a string to maxLen characters and appends "..." if truncated.

// truncate("Hello, World!", 5)  // → "Hello..."
// truncate("Hi", 10)           // → "Hi"

function truncate(text: string, maxLen: number): string {
    if (text.length > maxLen) {
        return text.substring(0, maxLen) + "...";
    }
    return text;
}
console.log(truncate("Hello, World!", 5));
console.log(truncate("Hi", 10));
export{truncate}

//explanation:
// The substring() method extracts characters from a string between two specified indices.
// The indexOf() method returns the index of the first occurrence of the specified value.

let word:string = "hello world";
console.log(word.substring(0, 5) + "...");
console.log(word.substring(0, 10) + "...");
export{word}

//explanation:
// The substring() method extracts characters from a string between two specified indices.
// The indexOf() method returns the index of the first occurrence of the specified value.