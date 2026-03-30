//Method Overriding

// Override a method sound() in child class.

class Animal {
    makeSound(): void {
        console.log("Animal makes a sound");
    }
}
class Dog extends Animal {
    makeSound(): void {
        console.log("Dog barks: Woof!");
    }
}
const animal = new Animal();
const dog = new Dog();
animal.makeSound();
dog.makeSound();
export {};
