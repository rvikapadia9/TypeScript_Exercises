// ======================
// 1. Student Class
// ======================

class Student {
  readonly studentId: number;
  name: string;
  email?: string;

  static schoolName: string = "Adani Institute of Information Technology";

  constructor(studentId: number, name: string, email?: string) {
    this.studentId = studentId;
    this.name = name;
    this.email = email;
  }

  displayInfo(): void {
    console.log(`Student ID: ${this.studentId}`);
    console.log(`Student Name: ${this.name}`);
    console.log(`School Name: ${Student.schoolName}`);

    if (this.email !== undefined) {
      console.log(`Email: ${this.email}`);
    } else {
      console.log("Email is not available");
    }
  }

  static changeSchoolName(schoolName: string): string {
    Student.schoolName = schoolName;
    return Student.schoolName;
  }
}

// Usage
const student1 = new Student(1, "Ravi", "rvkapadia@gmail.com");
const student2 = new Student(2, "Jane");

student1.displayInfo();
student2.displayInfo();

student1.name = "Ravi Kumar";
// student1.studentId = 11; ❌ Not allowed (readonly)

console.log(Student.schoolName);
Student.changeSchoolName("New Adani School");
console.log(Student.schoolName);

export { Student };


// ======================
// 2. Constructor & Method Overloading
// ======================

class Calculator {

  constructor(a: number, b: number);
  constructor(a: number, b: number, c: number);
  constructor(a?: number, b?: number, c?: number) {
    if (a !== undefined && b !== undefined && c !== undefined) {
      console.log(a + b + c);
    } else if (a !== undefined && b !== undefined) {
      console.log(a + b);
    } else if (a !== undefined) {
      console.log(a);
    }
  }

  add(a: number, b: number): number;
  add(a: number, b: number, c: number): number;
  add(a?: number, b?: number, c?: number): number {
    if (a !== undefined && b !== undefined && c !== undefined) {
      return a + b + c;
    } else if (a !== undefined && b !== undefined) {
      return a + b;
    } else if (a !== undefined) {
      return a;
    }
    return 0;
  }
}

const calc1 = new Calculator(1, 2);
const calc2 = new Calculator(1, 2, 3);

console.log(calc1.add(1, 2));
console.log(calc2.add(1, 2, 3));


// ======================
// 3. Inheritance & Polymorphism
// ======================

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
  makeSound(): void {
    console.log(`${this.name} barks: Woof!`);
  }
}

class Cat extends Animal {
  makeSound(): void {
    console.log(`${this.name} meows: Meow!`);
  }
}

const animals: Animal[] = [
  new Dog("Rex"),
  new Cat("Whiskers"),
  new Animal("Unknown")
];

animals.forEach(animal => animal.makeSound());


// ======================
// 4. super Keyword Example
// ======================

class Vehicle {
  brand: string;
  model: string;

  constructor(brand: string, model: string) {
    this.brand = brand;
    this.model = model;
  }

  describe(): string {
    return `${this.brand} ${this.model}`;
  }

  start(): void {
    console.log(`${this.describe()} is starting...`);
  }
}

class Car extends Vehicle {
  doors: number;

  constructor(brand: string, model: string, doors: number) {
    super(brand, model);
    this.doors = doors;
  }

  describe(): string {
    return `${super.describe()} with ${this.doors} doors`;
  }

  start(): void {
    super.start();
    console.log("Car engine roared to life!");
  }
}

const car = new Car("Tesla", "Model S", 4);
console.log(car.describe());
car.start();


// ======================
// 5. Access Modifiers
// ======================

class BankAccount {
  public accountNumber: string;
  protected balance: number;
  private pin: number;

  constructor(accountNumber: string, balance: number, pin: number) {
    this.accountNumber = accountNumber;
    this.balance = balance;
    this.pin = pin;
  }

  getAccountNumber(): string {
    return this.accountNumber;
  }

  protected getBalance(): number {
    return this.balance;
  }

  private verifyPin(pin: number): boolean {
    return this.pin === pin;
  }
}

class SavingsAccount extends BankAccount {
  interestRate: number;

  constructor(accountNumber: string, balance: number, pin: number, interestRate: number) {
    super(accountNumber, balance, pin);
    this.interestRate = interestRate;
  }

  applyInterest(): void {
    const currentBalance = this.getBalance();
    const newBalance = currentBalance + (currentBalance * this.interestRate) / 100;
    console.log(`New balance with interest: ${newBalance}`);
  }
}

const savings = new SavingsAccount("123456", 5000, 1234, 5);
console.log(savings.getAccountNumber());
savings.applyInterest();
export {};
