// Basic Inheritance

// Create:

// class Animal
// class Dog extends Animal
// Add method bark()

class Animals{
    name:string;
    constructor(name:string){
        this.name=name;
    }
    makeSound():void{
        console.log(`${this.name} makes a sound`);
    }
}
class Dogs extends Animals{
    bark():void{
        console.log(`${this.name} barks: Woof!`);
    }
}
const animal = new Animals("Animal");
const dog = new Dogs("Dog");
animal.makeSound();
dog.makeSound();
dog.bark();

//explanation:
//in this class we have two class one is Animal and another is Dog
//Dog class is inherited from Animal class
//Dog class has all the properties and methods of Animal class
//Dog class has its own method bark()
//Animal class has its own method makeSound()
export {};
