// Write a function maskCard(cardNumber: string): string that replaces all but the last 4 digits with "*".

// maskCard("1234567890123456")
// // → "************3456"

function maskCard(cardNumber: string): string {
    return cardNumber.replace(/.(?=.{4})/g, "*");
}
console.log(maskCard("1234567890123456"));
export{maskCard}

//explanation:
// The replace() method replaces a specified value with another value in a string.
// The regex /.(?=.{4})/g matches any character that is followed by 4 characters.

let cardNumber:string = "1234567890123456";
console.log(maskCard(cardNumber));
export{cardNumber}

//explanation:
// The replace() method replaces a specified value with another value in a string.
// The regex /.(?=.{4})/g matches any character that is followed by 4 characters.
