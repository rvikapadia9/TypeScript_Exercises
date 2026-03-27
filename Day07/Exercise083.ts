// Write a function isValidPhone(phone: string): boolean that checks if a phone number starts with "+91" and has a total length of 13 characters.

// isValidPhone("+919876543210")  // → true
// isValidPhone("9876543210")    // → false

function isValidPhone(phone: string): boolean {
    return phone.startsWith("+91") && phone.length === 13;
}
console.log(isValidPhone("+919876543210"));
console.log(isValidPhone("9876543210"));
export{isValidPhone}

//explanation:
// The startsWith() method determines whether a string starts with the characters of a specified string.
// The length property returns the length of a string.