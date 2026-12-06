export {}; // makes this file a "module", so names here never clash with other files

function section(title: string): void {
  console.log(`\n--- ${title} ---`);
}

// ---- Bank classes used by the scenarios below ----------------------------

// PARENT: a basic account. It has a method called interestAmount().
class BankAC {
  balance: number = 0;

  deposit(amount: number): void {
    this.balance += amount;
  }

  interestAmount(): number {
    return 0; // a basic account earns no interest
  }
}

// CHILD: same method name, its OWN version of the work.
class SavingsAC extends BankAC {
  interestAmount(): number {
    return (this.balance * 4) / 100; // 4 percent
  }
}

// CHILD: same method name again, another version.
class GoldAC extends BankAC {
  interestAmount(): number {
    return (this.balance * 6) / 100; // 6 percent
  }

  giftOffer(): string {
    return "Free gold coin";
  }
}

// A function that accepts ANY bank account (the parent type).
function printInterest(account: BankAC): void {
  console.log(`${account.constructor.name} interest: ${account.interestAmount()}`);
}

// Different classes that are NOT related by extends, but all promise the same method.
interface Payment {
  pay(amount: number): void;
}

class UpiPayment implements Payment {
  pay(amount: number): void {
    console.log(`Paid ${amount} using UPI`);
  }
}

class CardPayment implements Payment {
  pay(amount: number): void {
    console.log(`Paid ${amount} using Card`);
  }
}

class CashPayment implements Payment {
  pay(amount: number): void {
    console.log(`Paid ${amount} in Cash`);
  }
}

/**
 * DAY 3 - CLASS 8: POLYMORPHISM - simple bank example
 *
 * Polymorphism = "many forms".
 * The SAME method name does a DIFFERENT job, depending on which object calls it.
 *
 *                   BankAC            interestAmount() -> 0
 *                   /     \
 *            SavingsAC    GoldAC      interestAmount() -> 4%        interestAmount() -> 6%
 *
 *   account.interestAmount()
 *        |
 *        +--> the object decides which version runs
 *
 * Run this file: npx tsx trainingDay2/08_PolymorphismBankExample.ts
 */
class PolymorphismBankExample {
  /** Same method name, three objects, three different answers. Each account has 10000. */
  sameMethodDifferentResult(): void {
    section("sameMethodDifferentResult");
    const basic = new BankAC();
    const savings = new SavingsAC();
    const gold = new GoldAC();
    basic.deposit(10000);
    savings.deposit(10000);
    gold.deposit(10000);

    console.log(basic.interestAmount()); // => 0
    console.log(savings.interestAmount()); // => 400
    console.log(gold.interestAmount()); // => 600
  }

  /**
   * The big benefit: ONE loop works for every type of account.
   * The loop only knows "BankAC". Each object runs its own version of interestAmount().
   */
  oneLoopManyAccounts(): void {
    section("oneLoopManyAccounts");
    const accounts: BankAC[] = [new BankAC(), new SavingsAC(), new GoldAC()];

    for (const account of accounts) {
      account.deposit(10000);
      console.log(account.interestAmount()); // => 0 ~~ 400 ~~ 600
    }
  }

  /** A function that takes the parent type accepts every child too. */
  functionAcceptsParent(): void {
    section("functionAcceptsParent");
    const savings = new SavingsAC();
    const gold = new GoldAC();
    savings.deposit(5000);
    gold.deposit(5000);

    printInterest(savings); // => SavingsAC interest: 200
    printInterest(gold); // => GoldAC interest: 300
  }

  /**
   * A parent label can hold a child object. The CHILD's version still runs.
   * But the label only lets you use what the PARENT has.
   */
  parentLabelChildObject(): void {
    section("parentLabelChildObject");
    const account: BankAC = new GoldAC();
    account.deposit(10000);

    console.log(account.interestAmount()); // => 600   (the Gold version ran, not the parent's 0)
    // ERROR-DEMO: console.log(account.giftOffer()); // @ERR  the label BankAC does not know giftOffer
  }

  /**
   * Polymorphism also works with an interface.
   * UPI, Card and Cash are different classes, but all of them have pay().
   * The loop does not care which one it is.
   */
  differentClassesSameMethod(): void {
    section("differentClassesSameMethod");
    const payments: Payment[] = [new UpiPayment(), new CardPayment(), new CashPayment()];

    for (const payment of payments) {
      payment.pay(500); // => Paid 500 using UPI ~~ Paid 500 using Card ~~ Paid 500 in Cash
    }
    // ERROR-DEMO: const broken: Payment[] = [new BankAC()]; // @ERR  BankAC has no pay() method
  }

  /** Cheat sheet. */
  cheatSheet(): void {
    section("cheatSheet");
    console.log("Same method name + different class = different behaviour");
    console.log("Child writes its own version of a parent method");
    console.log("One loop or function works for all types");
    // => One loop or function works for all types
  }

  runAll(): void {
    this.sameMethodDifferentResult();
    this.oneLoopManyAccounts();
    this.functionAcceptsParent();
    this.parentLabelChildObject();
    this.differentClassesSameMethod();
    this.cheatSheet();
  }
}

// ---------------------------------------------------------------
// HOW TO RUN
//   All scenarios      : new PolymorphismBankExample().runAll();
//   One scenario only  : new PolymorphismBankExample().oneLoopManyAccounts();
// ---------------------------------------------------------------
new PolymorphismBankExample().runAll();