// BankAccount.ts
// A second MODULE. This one uses  export default  (the "main thing" of the file).
// A file can have only ONE default export.

export default class BankAccount {
  balance: number = 0;

  deposit(amount: number): void {
    this.balance += amount;
  }

  withdraw(amount: number): void {
    if (amount <= this.balance) {
      this.balance -= amount;
    }
  }
}