// 16. Find Sum of Digits in a Number 

// 16. Find Sum of Digits in a Number using for loop

let num = 234;
let sum = 0;

for (let temp = num; temp > 0; temp = Math.floor(temp / 10)) {
    sum += temp % 10;
}

console.log(sum);

export {};