//Public Property

// Create class with public property and access it outside.

class Person {
    public name: string;
    constructor(name: string) {
        this.name = name;
    }
}
const person = new Person("John");
console.log(person.name);
export {};
