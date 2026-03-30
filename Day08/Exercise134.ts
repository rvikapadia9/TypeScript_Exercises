// Real-world Class Design

// Create class BankAccount:

// readonly accountNumber
// private balance
// constructor
// method deposit()
// method withdraw()

class BankAccount {
    readonly accountNumber: string;
    private balance: number;

    constructor(accountNumber: string, initialBalance: number) {
        this.accountNumber = accountNumber;
        this.balance = initialBalance;
    }

    deposit(amount: number): void {
        if (amount > 0) {
            this.balance += amount;
            console.log(`Deposited: $${amount}. New balance: $${this.balance}`);
        } else {
            console.log("Deposit amount must be positive.");
        }
    }

    withdraw(amount: number): void {
        if (amount <= 0) {
            console.log("Withdrawal amount must be positive.");
        } else if (amount > this.balance) {
            console.log("Insufficient balance.");
        } else {
            this.balance -= amount;
            console.log(`Withdrawn: $${amount}. New balance: $${this.balance}`);
        }
    }

    getBalance(): number {
        return this.balance;
    }
}

// Usage
const account = new BankAccount("123456789", 1000);
account.deposit(500);
account.withdraw(200);
console.log(`Final Balance: $${account.getBalance()}`);
export {};
