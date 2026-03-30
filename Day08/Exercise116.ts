// Basic Class

// Create a class User with:

// name (string)
// age (number)
// Create an object and print values.

class user{
    name:string;
    age:number;
    constructor(name:string,age:number){
        this.name=name;
        this.age=age;
    }
    displayInfo():void{
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
    }
}
const user1 = new user("John", 30);
user1.displayInfo();
export {};
