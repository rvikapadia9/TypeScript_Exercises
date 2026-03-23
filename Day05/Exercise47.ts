// Generic Function

// Write a function:

// Accepts any type
// Returns the same value

function generic<T>(value:T):T{
    return value;
}

console.log(generic(10));
export { generic };