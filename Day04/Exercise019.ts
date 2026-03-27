// 4. Write a program to check if a given number is a prime number using a while loop. 

let num = 7;
let i = 2;
while (i < num) {
    if (num % i === 0) {
        console.log(num + " is not a prime number");
        break;
    }
    i++;
}
console.log(num + " is a prime number");

export {};
