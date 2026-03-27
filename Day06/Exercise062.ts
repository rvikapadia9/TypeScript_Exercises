// Write a function:

// Takes array of numbers
// Returns array without negative values

let numbers:number[]=[-1,-2,1,2,3,4,5];
function removeNegativeNumbers(arr:number[]):number[]{
    let positiveNumbers:number[]=[];
    for(let i=0;i<arr.length;i++){
        if(arr[i]>0){
            positiveNumbers.push(arr[i]);
        }
    }
    return positiveNumbers;
}
console.log(removeNegativeNumbers(numbers));
export{removeNegativeNumbers}