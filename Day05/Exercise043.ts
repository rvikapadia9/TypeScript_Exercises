// Optional Parameter

// Write a function:

// Takes name and optional age
// If age exists → return "Name is X and age is Y"
// Else → "Name is X"

function optional(name:string,age?:number):string{
    if(age){
        return "Name is " + name + " and age is " + age;
    }
    else{
        return "Name is " + name;
    }
}

console.log(optional("Ravi", 20));
export { optional };
