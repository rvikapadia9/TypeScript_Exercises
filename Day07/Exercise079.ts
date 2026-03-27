// Write a function countVowels(str: string): number that uses indexOf() inside a loop (or any approach) to count all vowels in a string.

// countVowels("TypeScript")  // → 2

function countVowels(str: string): number {
    let count = 0;
    const vowels = "aeiouAEIOU";
    for (let i = 0; i < str.length; i++) {
        if (vowels.indexOf(str[i]) !== -1) {
            count++;
        }
    }
    return count;
}
console.log(countVowels("TypeScript"));
export{countVowels}

//explanation:
// The indexOf() method returns the index of the first occurrence of the specified value.
// It returns -1 if the value is not found.