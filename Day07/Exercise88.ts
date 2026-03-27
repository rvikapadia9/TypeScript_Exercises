// Given const raw = " TypeScript ", demonstrate the difference in 
// output between trim(), trimStart(), and trimEnd() by logging each result with visible delimiters like |.

// // Expected format:
// // |TypeScript|
// // |TypeScript   |
// // |   TypeScript|

let raw:string = " TypeScript ";
console.log("||" + raw.trim() + "||||");
console.log("||" + raw.trimStart() + "||||");
console.log("||" + raw.trimEnd() + "||||");
export{raw}