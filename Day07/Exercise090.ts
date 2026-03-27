// Write a function isPalindrome(str: string): boolean that checks if a string reads the same forwards and backwards (ignore case and spaces).

// isPalindrome("Racecar")   // → true
// isPalindrome("A man a plan a canal Panama")  // → true
// isPalindrome("hello")     // → false

function isPalindrome(str: string): boolean {
    const cleanStr = str.replace(/\s/g, "").toLowerCase();
    const reversedStr = cleanStr.split("").reverse().join("");
    return cleanStr === reversedStr;
}
console.log(isPalindrome("Racecar"));
console.log(isPalindrome("A man a plan a canal Panama"));
console.log(isPalindrome("hello"));
export{isPalindrome}
//explanation:
// The replace() method replaces a specified value with another value in a string.
// The toLowerCase() method converts a string to lowercase.
// The split() method splits a string into an array of substrings.
// The reverse() method reverses an array.
// The join() method joins the elements of an array into a string.