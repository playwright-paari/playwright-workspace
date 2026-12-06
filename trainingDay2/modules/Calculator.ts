// Calculator.ts
// This file is a MODULE. Only the things written with the word  export  can be used in other files.
// Everything without  export  stays private to this file.

// exported value
export const TAX_RATE: number = 10;

// NOT exported: only code inside this file can see it
const hiddenDiscount: number = 5;

// exported function
export function square(n: number): number {
  return n * n;
}

// exported class (a "named" export: the other file must use the same name, inside { })
export class Calculator {
  add(a: number, b: number): number {
    return a + b;
  }

  subtract(a: number, b: number): number {
    return a - b;
  }

  priceWithTax(price: number): number {
    return price + (price * TAX_RATE) / 100;
  }

  priceAfterDiscount(price: number): number {
    return price - hiddenDiscount; // the class can use the private value
  }
}