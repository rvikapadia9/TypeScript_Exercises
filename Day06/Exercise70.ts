// splice() vs slice()
// Remove 2 elements from middle using splice()
// Extract part of array using slice()

let numbers:number[]=[1,2,3,4,5];
numbers.splice(1,2);
console.log(numbers);
let numbers1:number[]=[1,2,3,4,5];
let numbers2:number[]=numbers1.slice(1,3);
console.log(numbers2);
export{numbers,numbers2}