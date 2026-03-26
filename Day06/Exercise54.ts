// Sum Using for Loop

// Write a function that:

// Takes an array of numbers
// Returns the sum using a for loop

let numbers:number[]=[1,2,3,4,5];
function sum(arr:number[]):number{
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    return sum;
}
console.log(sum(numbers));
export{sum}