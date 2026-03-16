// 5. Write a program to find the largest digit in a given number using a while loop. 
let num = 12345;
let largest = 0;
let n = Math.abs(num); // handle negatives if needed
while (n > 0) {
  const digit = n % 10;
  if (digit > largest) largest = digit;
  n = Math.floor(n / 10); // ✅ drop the last digit
}
console.log("Largest digit is: " + largest); // 5

export {};