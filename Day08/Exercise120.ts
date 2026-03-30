// Constructor Assignment

// Create a class Student:

// name, marks
// Use constructor to assign values.

class Student{
    name:string;
    marks:number;
    constructor(name:string,marks:number){
        this.name=name;
        this.marks=marks;
    }
    displayInfo():void{
        console.log(`Name: ${this.name}`);
        console.log(`Marks: ${this.marks}`);
    }
}
const student1 = new Student("Ravi", 90);
student1.displayInfo();

export {};
