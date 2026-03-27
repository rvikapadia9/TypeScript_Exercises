
// Write a function slugify(title: string): string that converts a blog post title into a URL-friendly slug.

// slugify("  Hello World! TypeScript is Great  ")
// // → "hello-world-typescript-is-great"

function slugify(title: string): string {
    return title.trim().toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, "");
}
console.log(slugify("  Hello World! TypeScript is Great  "));
export{slugify}

//explanation:
// The trim() method removes whitespace from both ends of a string.
// The toLowerCase() method converts a string to lowercase.
// The replace() method replaces a specified value with another value in a string.
// The regex /\s+/g matches one or more whitespace characters.
// The regex /[^a-z0-9-]/g matches any character that is not a lowercase letter, number, or hyphen.