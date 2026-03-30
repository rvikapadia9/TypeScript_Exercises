//super Keyword

// Use super to call parent constructor.

class Animal {
    name: string;
    constructor(name: string) {
        this.name = name;
    }
    makeSound(): void {
        console.log(`${this.name} makes a sound`);
    }
}
class Dog extends Animal {
    constructor(name: string) {
        super(name);
    }
    makeSound(): void {
        console.log(`${this.name} barks: Woof!`);
    }
}
const animal = new Animal("Animal");
const dog = new Dog("Dog");
animal.makeSound();
dog.makeSound();
export {};
