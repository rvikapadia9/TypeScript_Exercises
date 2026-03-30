// Constructor Overloading (Simulation)
// 12. Multiple Constructor Logic

// Create class Person:

// Accept:
// only name
// name + age
// Handle using constructor logic.

class Person{
    name:string;
    age?:number;
    constructor(name:string,age?:number){
        this.name=name;
        this.age=age;
    }
    displayInfo():void{
        console.log(`Name: ${this.name}`);
        console.log(`Age: ${this.age}`);
    }
}
const person1 = new Person("Ravi");
person1.displayInfo();
const person2 = new Person("Ravi", 20);
person2.displayInfo();

//explanation:
//In this class we have two constructor one is for name and age and another is for name only
//we can also use optional parameters to achieve this
//constructor overloading is not directly supported in typescript
//but we can simulate it using optional parameters
//constructor overloading is a feature in typescript that allows us to create multiple constructors in a class
//each constructor can have different parameters
//the constructor that is called depends on the arguments that are passed to the constructor
export {};
