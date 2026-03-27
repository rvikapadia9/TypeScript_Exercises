// Declare a variable fullName of type string with value "Ada Lovelace". Then try to change the character at index 0 directly (e.g. fullName[0] = "a"). 

let fullName:string="Ada Lovelace";
console.log("fullName",fullName);
fullName[1]=a; //Strings in TypeScript/JavaScript are immutable — individual characters cannot be reassigned. You must create a new string instead.
console.log("fullName",fullName);
export{fullName}
