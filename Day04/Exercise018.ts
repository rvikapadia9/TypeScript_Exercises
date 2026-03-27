// 3. Write a program to reverse a given number using a while loop.

let num = 123;
let reversed = 0;

let n = Math.abs(num); // handle negatives if needed
while (n > 0) {
  const digit = n % 10;
  reversed = reversed * 10 + digit;
  n = Math.floor(n / 10); // ✅ drop the last digit
}

if (num < 0) reversed = -reversed;  // keep sign
console.log(reversed); // 321

export {};
