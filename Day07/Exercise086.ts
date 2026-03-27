

// Write a function wordCount(sentence: string): number that counts the number of words in a sentence using split().

// wordCount("TypeScript is fun to learn")  // → 5
// wordCount("  hello   world  ")           // → 2 (ignore extra spaces)

function wordCount(sentence: string): number {
    return sentence.split(" ").length;
}
console.log(wordCount("TypeScript is fun to learn"));
console.log(wordCount("  hello   world  "));
export{wordCount}