// Default Values in Constructor

// Create a class Account:

// name
// balance (default = 0)

class account{
  name :string;
  balance:number;
  constructor(name:string,balance:number=0){
    this.name=name;
    this.balance=balance;
  }
  displayInfo():void{
    console.log(`Name: ${this.name}`);
    console.log(`Balance: ${this.balance}`);
  }
}
const account1 = new account("Ravi", 30000);
account1.displayInfo();
export {};
