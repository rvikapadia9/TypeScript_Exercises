// Count number of digits in
let num = 230;

// Handle negative numbers by taking absolute value
let temp = Math.abs(num);

// Edge case: 0 has 1 digit
if (temp === 0) {
  console.log(1);
} else {
  let count = 0;

  // Use a for loop without the typical increment; update temp in the update section
  for (; temp > 0; temp = Math.floor(temp / 10)) {
    count++;
  }

  console.log(count); // 2 for 30
}

export {};