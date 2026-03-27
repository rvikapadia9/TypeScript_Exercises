// Filter Even Numbers

// Write a function:

// Takes array of numbers
// Returns only even numbers

let numbers:number[]=[1,2,3,4,5];
function filterEvenNumbers(arr:number[]):number[]{
    let evenNumbers:number[]=[];
    for(let i=0;i<arr.length;i++){
        if(arr[i]%2===0){
            evenNumbers.push(arr[i]);
        }
    }
    return evenNumbers;
}
console.log(filterEvenNumbers(numbers));
export{filterEvenNumbers}