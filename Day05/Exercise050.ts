// Validation Function

// Write a function:

// Takes a string (password)
// Returns:
// "Valid" if:
// length ≥ 8
// contains a number
// "Invalid" otherwise

function validation(password:string):string{
    if(password.length>=8 && password.includes("1")){
        return "Valid";
    }
    else{
        return "Invalid";
    }
}

console.log(validation("password123"));
export { validation };