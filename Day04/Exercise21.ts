// 6. Write a program to check if a given number is a palindrome using a while loop. 
let num = 121;
let reversed = 0;
let n = num;

while (n > 0) {
  const digit = n % 10;     // ✅ capture current last digit first
  reversed = reversed * 10 + digit;
  n = Math.floor(n / 10);   // ✅ then drop the last digit
}

console.log(reversed);