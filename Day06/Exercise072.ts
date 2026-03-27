// Advanced Methods Combo

// Given an array of numbers:

// Use:
// map() → square all numbers
// filter() → keep numbers > 10
// reduce() → find total sum
// some() → check if any number > 50
// every() → check if all numbers > 5
// indexOf() → find position of a number
// forEach() → print all values

let numbers:number[]=[1,2,3,4,5];
let squaredNumbers=numbers.map(x=>x*x);
console.log("squared numbers",squaredNumbers);
let filteredNumbers=numbers.filter(x=>x>10);
console.log("filtered numbers",filteredNumbers);
let sum=numbers.reduce((x,y)=>x+y);
console.log("sum",sum);
let some=numbers.some(x=>x>50);
console.log("some",some);
let every=numbers.every(x=>x>5);
console.log("every",every);
let indexOf=numbers.indexOf(4);
console.log("index of 4",indexOf);
numbers.forEach(function(x){
    console.log(x);
})
export{numbers,squaredNumbers,filteredNumbers,sum,some,every,indexOf}