//Find Largest Number

//Write a function:

//Takes an array
//Returns the largest number

let numbers:number[]=[1,2,3,4,5];
function findLargest(arr:number[]):number{
    let largest=arr[0];
    for(let i=1;i<arr.length;i++){
        if(arr[i]>largest){
            largest=arr[i];
        }
    }
    return largest;
}
console.log(findLargest(numbers));
export{findLargest}