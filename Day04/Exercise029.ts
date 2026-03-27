// 14. Print Numbers Divisible by 3 and 5 from 1 to 100 

for (let i = 1; i <= 100; i++) {
    if (i % 3 === 0 || i % 5 === 0) {
        console.log(i + " is divisible by 3 or 5");
    }
}

export {};