// Add Prefix

// Write a function:

// Takes array of strings
// Returns new array with "Mr. " added before each name

let names:string[]=["Ravi","jaimin","Dev"];
function addPrefix(arr:string[]):string[]{
    let prefixedArray:string[]=[];
    for(let i=0;i<arr.length;i++){
        prefixedArray.push("Mr. "+arr[i]);
    }
    return prefixedArray;
}
console.log(addPrefix(names));
export{addPrefix}