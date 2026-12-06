export {}; // makes this file a "module", so names here never clash with other files

function section(title: string): void {
  console.log(`\n--- ${title} ---`);
}

// ---- Bank classes used by the scenarios below ----------------------------

// PARENT class (also called base class or super class)
class BankAC {
  balance: number = 0;

  deposit(amount: number): void {
    this.balance += amount;
    console.log(`Deposited ${amount}. Balance is ${this.balance}`);
  }

  withdraw(amount: number): void {
    if (amount <= this.balance) {
      this.balance -= amount;
      console.log(`Withdrew ${amount}. Balance is ${this.balance}`);
    } else {
      console.log(`Not enough balance. Balance is ${this.balance}`);
    }
  }
}

// CHILD class (also called sub class). "extends" = gets everything BankAC has.
class SavingsAC extends BankAC {
  rateOfInterest: number = 4; // new attribute, only in SavingsAC

  interestAmount(): number {
    return (this.balance * this.rateOfInterest) / 100; // uses balance from the parent
  }
}

// CHILD of SavingsAC (so a grand-child of BankAC)
class GoldAC extends SavingsAC {
  rateOfInterest: number = 6; // replaces the parent's value 4

  giftOffer(): string {
    return "Free gold coin on account anniversary";
  }
}

// Two "services". An interface is only a list of what a class MUST have. It has no code inside.
interface LoanService {
  takeLoan(amount: number): void;
}

interface CardService {
  swipeCard(amount: number): void;
}

// One parent (extends) + two interfaces (implements) = how TypeScript does "multiple inheritance".
class PremiumAC extends BankAC implements LoanService, CardService {
  takeLoan(amount: number): void {
    this.balance += amount;
    console.log(`Loan ${amount} added. Balance is ${this.balance}`);
  }

  swipeCard(amount: number): void {
    this.withdraw(amount);
  }
}

/**
 * DAY 3 - CLASS 7: INHERITANCE (single, multilevel, multiple) - simple bank example
 *
 * Inheritance = a child class gets everything its parent has, and can add more of its own.
 *
 *   SINGLE LEVEL            MULTILEVEL                 MULTIPLE
 *
 *   BankAC                  BankAC                     BankAC      LoanService  CardService
 *     |                       |                           \             |          /
 *   SavingsAC               SavingsAC                      +---- PremiumAC ------+
 *                             |                       extends one class + implements interfaces
 *                           GoldAC
 *
 * Run this file: npx tsx trainingDay2/07_InheritanceBankExample.ts
 */
class InheritanceBankExample {
  /** The parent class on its own. Nothing is inherited yet. */
  parentClass(): void {
    section("parentClass");
    const account = new BankAC();
    account.deposit(5000); // => Deposited 5000. Balance is 5000
    account.withdraw(100); // => Withdrew 100. Balance is 4900
    account.withdraw(9000); // => Not enough balance. Balance is 4900
    // ERROR-DEMO: console.log(new BankAC().interestAmount()); // @ERR  a parent does not get its child's methods
  }

  /**
   * SINGLE LEVEL: one parent, one child.
   * SavingsAC never wrote deposit() or withdraw(), but it can use them because it extends BankAC.
   */
  singleLevel(): void {
    section("singleLevel");
    const savings = new SavingsAC();
    savings.deposit(5000); // => Deposited 5000. Balance is 5000   (inherited from BankAC)
    savings.withdraw(100); // => Withdrew 100. Balance is 4900   (inherited from BankAC)
    console.log(savings.rateOfInterest); // => 4
    console.log(savings.interestAmount()); // => 196
  }

  /**
   * MULTILEVEL: parent -> child -> grand-child. A chain.
   * GoldAC gets things from SavingsAC AND from BankAC.
   *
   *   BankAC     deposit(), withdraw(), balance
   *     |
   *   SavingsAC  + rateOfInterest, interestAmount()
   *     |
   *   GoldAC     + giftOffer()      (and a new rateOfInterest value)
   */
  multiLevel(): void {
    section("multiLevel");
    const gold = new GoldAC();
    gold.deposit(10000); // => Deposited 10000. Balance is 10000   (from BankAC, 2 levels up)
    console.log(gold.rateOfInterest); // => 6   (GoldAC's own value)
    console.log(gold.interestAmount()); // => 600   (method from SavingsAC, uses 6)
    console.log(gold.giftOffer()); // => Free gold coin on account anniversary
  }

  /** The child can change a value it got from the parent. Each object keeps its own value. */
  childChangesValue(): void {
    section("childChangesValue");
    const savings = new SavingsAC();
    const gold = new GoldAC();
    console.log(savings.rateOfInterest, gold.rateOfInterest); // => 4 6
  }

  /** A Gold account IS a Savings account, and IS a Bank account. instanceof checks this. */
  isAChecks(): void {
    section("isAChecks");
    const gold = new GoldAC();
    console.log(gold instanceof GoldAC); // => true
    console.log(gold instanceof SavingsAC); // => true
    console.log(gold instanceof BankAC); // => true
    console.log(new SavingsAC() instanceof GoldAC); // => false   (a parent is not its child)
  }

  /**
   * MULTIPLE inheritance: one class wanting features from MANY parents.
   * TypeScript does NOT allow  extends A, B.
   * Instead: extends ONE class, and implements as many interfaces as you like.
   *
   *   An interface only lists the methods. The class must write the code for each one.
   */
  multipleInheritance(): void {
    section("multipleInheritance");
    const premium = new PremiumAC();
    premium.deposit(1000); // => Deposited 1000. Balance is 1000   (from BankAC, extends)
    premium.takeLoan(500); // => Loan 500 added. Balance is 1500   (from LoanService, implements)
    premium.swipeCard(200); // => Withdrew 200. Balance is 1300   (from CardService, implements)
    // ERROR-DEMO: class Bad extends BankAC, SavingsAC {} // @ERR  a class can extend only ONE class
    // ERROR-DEMO: class Half implements LoanService {} // @ERR  the method takeLoan is missing
  }

  /** Why inheritance? Write the common code once in the parent. Every child reuses it. */
  whyInheritance(): void {
    section("whyInheritance");
    const accounts: BankAC[] = [new BankAC(), new SavingsAC(), new GoldAC(), new PremiumAC()];
    accounts.forEach((account) => account.deposit(100));
    // => Deposited 100. Balance is 100
    console.log(accounts.length); // => 4   (all four types can deposit; deposit() is written only once)
  }

  /** Cheat sheet. */
  cheatSheet(): void {
    section("cheatSheet");
    console.log("Single level : B extends A");
    console.log("Multilevel   : C extends B, B extends A");
    console.log("Multiple     : class extends ONE class + implements interfaces");
    // => Multiple     : class extends ONE class + implements interfaces
  }

  runAll(): void {
    this.parentClass();
    this.singleLevel();
    this.multiLevel();
    this.childChangesValue();
    this.isAChecks();
    this.multipleInheritance();
    this.whyInheritance();
    this.cheatSheet();
  }
}

// ---------------------------------------------------------------
// HOW TO RUN
//   All scenarios      : new InheritanceBankExample().runAll();
//   One scenario only  : new InheritanceBankExample().multiLevel();
// ---------------------------------------------------------------
new InheritanceBankExample().runAll();