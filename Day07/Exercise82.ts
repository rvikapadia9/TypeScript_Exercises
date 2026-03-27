// Given an array of file names, write a function that filters and returns only TypeScript files (ending in .ts) that also include the word "component".

// const files = ["header.component.ts", "app.ts", "footer.component.tsx", "utils.ts"]
// → ["header.component.ts"]

function filterTSFiles(files: string[]): string[] {
    return files.filter(file => file.endsWith(".ts") );
}
console.log(filterTSFiles(["header.component.ts", "app.ts", "footer.component.tsx", "utils.ts"]));
export{filterTSFiles}

//explanation:
// The filter() method creates a new array with all elements that pass the test implemented by the provided function.
// The endsWith() method determines whether a string ends with the characters of a specified string.
// The includes() method determines whether a string contains the characters of a specified string.

const files = ["header.component.ts", "app.ts", "footer.component.tsx", "utils.ts"]
console.log(filterTSFiles(files));
export{files}

//explanation:
// The filter() method creates a new array with all elements that pass the test implemented by the provided function.
// The endsWith() method determines whether a string ends with the characters of a specified string.
// The includes() method determines whether a string contains the characters of a specified string.