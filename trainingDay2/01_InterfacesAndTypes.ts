export {}; // makes this file a "module", so names here never clash with other files

function section(title: string): void {
  console.log(`\n--- ${title} ---`);
}

// ---- Shapes used by the scenarios below ----------------------------------

// A TYPE gives a name to a list of allowed values. Only these three words are allowed.
type LoanType = "home" | "car" | "personal";

// An INTERFACE describes the shape of an object: which fields it must have, and their types.
interface Loan {
  readonly loanId: number; // readonly = set once, cannot be changed later
  customerName: string;
  amount: number;
  years: number;
  loanType: LoanType;
  note?: string; // "?" = optional, the field may be missing
}

// A child interface: everything in Loan, plus one more field.
interface HomeLoan extends Loan {
  propertyAddress: string;
}

/**
 * DAY 3 - CLASS 1: INTERFACES AND TYPES (simple loan example)
 *
 * An interface is a CHECKLIST for an object.
 * "Any object that says it is a Loan MUST have these fields, with these types."
 *
 *   interface Loan             an object that follows it
 *   +----------------------+   +-----------------------------------+
 *   | loanId: number       |   | { loanId: 1,                      |
 *   | customerName: string | <-| customerName: "Maya",             |
 *   | amount: number       |   | amount: 100000,                   |
 *   | years: number        |   | years: 5,                         |
 *   | loanType: LoanType   |   | loanType: "home" }                |
 *   | note?: string        |   +-----------------------------------+
 *   +----------------------+
 *
 * Interfaces and types are only for the compiler. They disappear when the code runs.
 *
 * Run this file: npx tsx trainingDay2/01_InterfacesAndTypes.ts
 */
class InterfacesAndTypes {
  /** An object that follows the interface: every required field, the right types. */
  basicInterface(): void {
    section("basicInterface");
    const loan1: Loan = { loanId: 1, customerName: "Maya", amount: 100000, years: 5, loanType: "home" };

    console.log(loan1.customerName); // => Maya
    console.log(loan1.amount); // => 100000
    console.log(loan1.loanType); // => home
  }

  /** TypeScript checks the object against the checklist. */
  mistakesAreCaught(): void {
    section("mistakesAreCaught");
    const loan1: Loan = { loanId: 1, customerName: "Maya", amount: 100000, years: 5, loanType: "home" };
    console.log(loan1.years); // => 5
    // ERROR-DEMO: const bad: Loan = { loanId: 2, customerName: "Ravi", amount: 5000, loanType: "car" }; // @ERR  the field years is missing
    // ERROR-DEMO: const bad: Loan = { loanId: 2, customerName: "Ravi", amount: "5000", years: 2, loanType: "car" }; // @ERR  amount must be a number, not text
    // ERROR-DEMO: console.log(loan1.interest); // @ERR  interest is not in the Loan interface
  }

  /** Optional field (?): the object may leave it out. Then its value is undefined. */
  optionalField(): void {
    section("optionalField");
    const withNote: Loan = { loanId: 3, customerName: "Anu", amount: 20000, years: 2, loanType: "personal", note: "Urgent" };
    const withoutNote: Loan = { loanId: 4, customerName: "Dev", amount: 30000, years: 3, loanType: "car" };

    console.log(withNote.note); // => Urgent
    console.log(withoutNote.note); // => undefined
    console.log(withoutNote.note ?? "no note"); // => no note
  }

  /** readonly: you can read the field, but you cannot change it. Other fields can change. */
  readonlyField(): void {
    section("readonlyField");
    const loan1: Loan = { loanId: 1, customerName: "Maya", amount: 100000, years: 5, loanType: "home" };

    loan1.amount = 120000; // a normal field can change
    console.log(loan1.amount); // => 120000
    // ERROR-DEMO: loan1.loanId = 99; // @ERR  loanId is read-only
  }

  /** A child interface has everything in the parent, plus its own fields. */
  interfaceExtends(): void {
    section("interfaceExtends");
    const homeLoan: HomeLoan = {
      loanId: 5,
      customerName: "Maya",
      amount: 500000,
      years: 20,
      loanType: "home",
      propertyAddress: "12 Lake Street",
    };

    console.log(homeLoan.customerName); // => Maya
    console.log(homeLoan.propertyAddress); // => 12 Lake Street
    // ERROR-DEMO: const bad: HomeLoan = { loanId: 6, customerName: "Ravi", amount: 1, years: 1, loanType: "home" }; // @ERR  propertyAddress is missing
  }

  /** A type with a list of exact words: only "home", "car" or "personal" are allowed. */
  loanTypes(): void {
    section("loanTypes");
    const myType: LoanType = "car";

    console.log(myType); // => car
    // ERROR-DEMO: const wrong: LoanType = "gold"; // @ERR  "gold" is not one of the three allowed words
  }

  /** A list of loans. The same checklist applies to every item. */
  listOfLoans(): void {
    section("listOfLoans");
    const loans: Loan[] = [
      { loanId: 1, customerName: "Maya", amount: 100000, years: 5, loanType: "home" },
      { loanId: 2, customerName: "Ravi", amount: 20000, years: 2, loanType: "car" },
      { loanId: 3, customerName: "Anu", amount: 5000, years: 1, loanType: "personal" },
    ];

    console.log(loans.length); // => 3

    const names = loans.map((loan) => loan.customerName);
    console.log(names); // => [ 'Maya', 'Ravi', 'Anu' ]

    const bigLoans = loans.filter((loan) => loan.amount >= 20000);
    console.log(bigLoans.length); // => 2

    let total = 0;
    for (const loan of loans) {
      total += loan.amount;
    }
    console.log(total); // => 125000
  }

  /** A function that takes a Loan. Any object that matches the checklist can be passed in. */
  functionWithLoan(): void {
    section("functionWithLoan");
    const describe = (loan: Loan): string => `${loan.customerName} borrowed ${loan.amount} for ${loan.years} years`;
    const loan1: Loan = { loanId: 1, customerName: "Maya", amount: 100000, years: 5, loanType: "home" };

    console.log(describe(loan1)); // => Maya borrowed 100000 for 5 years
    // ERROR-DEMO: describe({ customerName: "Ravi" }); // @ERR  the object does not match Loan
  }

  /** Quick rule. */
  interfaceVsType(): void {
    section("interfaceVsType");
    console.log("interface : the shape of an object (fields)  ->  Loan");
    console.log("type      : a name for a list of allowed values  ->  LoanType");
    // => type      : a name for a list of allowed values  ->  LoanType
  }

  runAll(): void {
    this.basicInterface();
    this.mistakesAreCaught();
    this.optionalField();
    this.readonlyField();
    this.interfaceExtends();
    this.loanTypes();
    this.listOfLoans();
    this.functionWithLoan();
    this.interfaceVsType();
  }
}

// ---------------------------------------------------------------
// HOW TO RUN
//   All scenarios      : new InterfacesAndTypes().runAll();
//   One scenario only  : new InterfacesAndTypes().optionalField();
// ---------------------------------------------------------------
new InterfacesAndTypes().runAll();