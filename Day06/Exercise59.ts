// Convert Strings to Uppercase

// Write a function:

// Takes array of strings
// Returns new array with all values in uppercase

let fruits:string[]=["apple","banana","cherry","date","fig"];
function toUpperCase(arr:string[]):string[]{
    let upperCaseArray:string[]=[];
    for(let i=0;i<arr.length;i++){
        upperCaseArray.push(arr[i].toUpperCase());
    }
    return upperCaseArray;
}
console.log(toUpperCase(fruits));
export{toUpperCase}