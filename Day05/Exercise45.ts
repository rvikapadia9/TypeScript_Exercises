// Callback Function

// Write a function:

// Takes a number and a callback function
// The callback should modify the number (e.g., double it)

function callback(num:number,callback:(num:number)=>number):number{
    return callback(num);
}

console.log(callback(10,(num:number)=>num*2));
export { callback };
