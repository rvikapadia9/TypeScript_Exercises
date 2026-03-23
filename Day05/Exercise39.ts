// Even or Odd

// Write a function that takes a number and returns:

// "Even" if number is even
// "Odd" if number is odd

function evenorodd(num:number):string{
    if(num%2===0){
        return "Even";
    }
    else{
        return "Odd";
    }
}

console.log(evenorodd(10));
export { evenorodd };