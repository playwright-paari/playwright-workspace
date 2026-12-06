// A file that has  import  or  export  is a "module" (its names stay inside the file).

// 1) NAMED import: use { } and the exact names written with  export  in Calculator.ts
//    "square as squareOf" gives square a new name in THIS file.
import { Calculator, TAX_RATE, square as squareOf } from "./modules/Calculator";

// 2) import EVERYTHING from a file under one name
import * as CalcModule from "./modules/Calculator";

// 3) DEFAULT import: no { }, and you can pick ANY name you like
import BankAccount from "./modules/BankAccount";

function section(title: string): void {
  console.log(`\n--- ${title} ---`);
}

/**
 * DAY 3 - CLASS 8: EXPORT AND IMPORT (sharing code between files)
 *
 * One big file gets messy. So we split the code into small files and share what is needed.
 *
 *   export  = "other files may use this"       (written in the file that OWNS the code)
 *   import  = "I want to use that"             (written in the file that NEEDS the code)
 *
 *   modules/Calculator.ts                          08_ExportImport.ts (this file)
 *   +------------------------------------+         +--------------------------------------------------+
 *   | export const TAX_RATE              |         | import { Calculator, TAX_RATE, square }          |
 *   | export function square             | ------> |        from "./modules/Calculator";              |
 *   | export class Calculator            |         |                                                  |
 *   | const hiddenDiscount  (no export)  |   X     | hiddenDiscount cannot be imported                |
 *   +------------------------------------+         +--------------------------------------------------+
 *
 *   modules/BankAccount.ts
 *   +------------------------------------+         +--------------------------------------------------+
 *   | export default class BankAccount   | ------> | import BankAccount from "./modules/BankAccount"; |
 *   +------------------------------------+         +--------------------------------------------------+
 *
 * "./" means "start from the folder this file is in".
 *
 * Run this file: npx tsx trainingDay2/08_ExportImport.ts
 * (it needs the folder trainingDay2/modules with Calculator.ts and BankAccount.ts)
 */
class ExportImportDemo {
  /** Named import: bring in one class from another file, then use it as normal. */
  namedImport(): void {
    section("namedImport");
    const calc = new Calculator();
    console.log(calc.add(2, 3)); // => 5
    console.log(calc.subtract(10, 4)); // => 6
  }

  /** You can import values and functions too, not only classes. Several names in one line. */
  importValueAndFunction(): void {
    section("importValueAndFunction");
    console.log(TAX_RATE); // => 10
    console.log(squareOf(4)); // => 16
  }

  /** Rename on import:  square as squareOf. Useful when two files use the same name. */
  renameImport(): void {
    section("renameImport");
    console.log(squareOf(5)); // => 25
    // ERROR-DEMO: console.log(square(5)); // @ERR  the name square was renamed to squareOf here
  }

  /** Default import: no { } and any name works. (BankAccount could be called Account, Bank ...) */
  defaultImport(): void {
    section("defaultImport");
    const account = new BankAccount();
    account.deposit(5000);
    account.withdraw(1200);
    console.log(account.balance); // => 3800
  }

  /** import * as Name: everything from the file, reached with a dot. */
  importEverything(): void {
    section("importEverything");
    console.log(CalcModule.TAX_RATE); // => 10
    console.log(CalcModule.square(3)); // => 9
    console.log(new CalcModule.Calculator().add(1, 1)); // => 2
  }

  /** Not exported = private to its file. The class can use it, other files cannot. */
  notExportedIsHidden(): void {
    section("notExportedIsHidden");
    const calc = new Calculator();
    console.log(calc.priceAfterDiscount(100)); // => 95   (the class used hiddenDiscount inside its own file)
    // ERROR-DEMO: console.log(CalcModule.hiddenDiscount); // @ERR  hiddenDiscount was not exported
  }

  /** Two classes from two different files working together. */
  twoClassesTogether(): void {
    section("twoClassesTogether");
    const calc = new Calculator();
    const account = new BankAccount();

    const price = calc.priceWithTax(200); // 200 + 10 percent
    account.deposit(500);
    account.withdraw(price);
    console.log(price); // => 220
    console.log(account.balance); // => 280
  }

  /** Cheat sheet. */
  cheatSheet(): void {
    section("cheatSheet");
    console.log("export class A {}            ->  import { A } from './A'");
    console.log("export default class B {}    ->  import B from './B'");
    console.log("import { A as Other }        ->  rename");
    console.log("import * as All              ->  everything, use All.A");
    // => import * as All              ->  everything, use All.A
  }

  runAll(): void {
    this.namedImport();
    this.importValueAndFunction();
    this.renameImport();
    this.defaultImport();
    this.importEverything();
    this.notExportedIsHidden();
    this.twoClassesTogether();
    this.cheatSheet();
  }
}

// ---------------------------------------------------------------
// HOW TO RUN
//   All scenarios      : new ExportImportDemo().runAll();
//   One scenario only  : new ExportImportDemo().defaultImport();
// ---------------------------------------------------------------
new ExportImportDemo().runAll();