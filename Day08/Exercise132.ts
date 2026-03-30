// Private Property

// Create class:

// private balance
// Try accessing outside (should error)

class BankAccount{
    private balance:number;
    constructor(balance:number){
        this.balance=balance;
    }
    getBalance():number{
        return this.balance;
    }
}
const bankAccount = new BankAccount(1000);
console.log(bankAccount.getBalance());
// console.log(bankAccount.balance); // Error: Property 'balance' is private and only accessible within class 'BankAccount'.
export {};
