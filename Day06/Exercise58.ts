// Double Values

// Write a function:

// Takes an array of numbers
// Returns a new array with each value doubled

let numbers:number[]=[1,2,3,4,5];
function doubleValues(arr:number[]):number[]{
    let doubledArray:number[]=[];
    for(let i=0;i<arr.length;i++){
        doubledArray.push(arr[i]*2);
    }
    return doubledArray;
}
console.log(doubleValues(numbers));
export{doubleValues}