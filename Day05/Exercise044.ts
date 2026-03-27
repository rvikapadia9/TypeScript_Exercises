// Array Sum

// Write a function:

// Takes an array of numbers
// Returns the sum of all elements

function arraySum(arr:number[]):number{
    let sum = 0;
    for(let i = 0; i < arr.length; i++){
        sum += arr[i];
    }
    return sum;
}

console.log(arraySum([1, 2, 3, 4, 5]));
export { arraySum };