// Function Using Tuple

// Write a function:

// Takes a tuple [number, number]
// Returns their sum


let number:[number,number]=[1,2];
function sum(arr:number[]):number{
    let sum=0;
    for(let i=0;i<arr.length;i++){
        sum+=arr[i];
    }
    return sum;
}
console.log(sum(number));
export{sum}