// Rest Parameters

// Write a function:

// Accepts multiple numbers using rest (...)
// Returns the maximum number

let max = (...num:number[]):number=>{
    return Math.max(...num);
}

console.log(max(1, 2, 3, 4, 5));
export { max };