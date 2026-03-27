// Create a BankAccount class with owner, balance (private), and methods deposit(amount), withdraw(amount), and getBalance(). Prevent withdrawal if balance would go below zero.


class BankAccount{
    owner:string;
    private balance:number;

    constructor(owner:string,balance:number){
        this.owner=owner;
        this.balance=balance;
    }

    deposit(amount:number){
        this.balance+=amount;
    }

    withdraw(amount:number){
        if(this.balance>=amount){
            this.balance-=amount;
        }
    }

    getBalance():number{
        return this.balance;
    }
}

const bankAccount=new BankAccount("Ravi",1000);
console.log(bankAccount.getBalance());
bankAccount.deposit(100);
console.log(bankAccount.getBalance());
bankAccount.withdraw(100);
console.log(bankAccount.getBalance());
export{bankAccount}

//explanation:
// The BankAccount class is declared with three properties: owner, balance, and withdraw.
// The owner property is a string.
// The balance property is a private number.
// The withdraw property is a function that takes an amount as an argument and returns the new balance.