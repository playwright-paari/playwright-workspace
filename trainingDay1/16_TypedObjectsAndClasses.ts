export {}; // makes this file a "module", so names here never clash with other files

function section(title: string): void {
  console.log(`\n--- ${title} ---`);
}

// ---- Shapes and classes used by the scenarios below ----------------------

// A TYPE describes the shape of an object: which fields, and what type each field has.
// It is only a rule for the compiler. Nothing exists at runtime.
type ProductDetails = {
  name: string;
  price: number;
  model: string;
  available: boolean;
};

// A type can also describe METHODS. Here we write only the signature (no body).
type ProductWithMethods = {
  name: string;
  price: number;
  model: string;
  available: boolean;
  show(): void; // no input, returns nothing
  priceWithTax(taxPercent: number): number; // one number in, a number back
};

// A CLASS with attributes only (data, no behaviour).
class ProductInfo {
  name: string;
  price: number;
  model: string;
  available: boolean;

  constructor(name: string, price: number, model: string, available: boolean) {
    this.name = name;
    this.price = price;
    this.model = model;
    this.available = available;
  }
}

// A CLASS with attributes AND methods. The methods are written ONCE and every object can use them.
// ("public" in the constructor creates and fills the attribute in one go.)
class Product {
  constructor(
    public name: string,
    public price: number,
    public model: string,
    public available: boolean,
  ) {}

  show(): void {
    console.log(`${this.name} (${this.model}) costs ${this.price}`);
  }

  priceWithTax(taxPercent: number): number {
    return this.price + (this.price * taxPercent) / 100;
  }

  markSold(): void {
    this.available = false; // changes THIS product only
  }
}

/**
 * DAY 2 - CLASS 16: TYPED OBJECTS AND CLASSES (attributes, then methods)
 *
 *   attribute = a piece of data inside an object    (name, price)
 *   method    = an action the object can do         (show(), priceWithTax())
 *
 *   Step 1  type with attributes        ->  plain objects
 *   Step 2  type with methods           ->  plain objects (methods copied into every object)
 *   Step 3  class with attributes       ->  objects made with new
 *   Step 4  class with methods          ->  methods written once, shared by all objects
 *
 * Run this file: npx tsx trainingDay1/16_TypedObjectsAndClasses.ts
 */
class TypedObjectsAndClasses {
  /** STEP 1: a type with attributes, and two objects that follow it. */
  typeWithAttributes(): void {
    section("typeWithAttributes");
    const samsung: ProductDetails = { name: "Galaxy", price: 2000, model: "Galaxy Edge", available: true };
    const apple: ProductDetails = { name: "Iphone", price: 11000, model: "Iphone16", available: true };

    console.log(samsung.name, samsung.price); // => Galaxy 2000
    console.log(apple.name, apple.price); // => Iphone 11000
  }

  /** TypeScript checks every object against the type. Missing fields, wrong types and typos are caught. */
  wrongObjectsAreCaught(): void {
    section("wrongObjectsAreCaught");
    const samsung: ProductDetails = { name: "Galaxy", price: 2000, model: "Galaxy Edge", available: true };
    console.log(samsung.model); // => Galaxy Edge
    // ERROR-DEMO: const bad: ProductDetails = { name: "x", price: 1, model: "m" }; // @ERR  the field available is missing
    // ERROR-DEMO: const bad: ProductDetails = { name: "x", price: "1", model: "m", available: true }; // @ERR  price must be a number
    // ERROR-DEMO: console.log(samsung.color); // @ERR  color is not in the type
  }

  /**
   * The type "object" is too vague: it hides the fields.
   * Use your own type (ProductDetails), or let TypeScript work the type out.
   */
  objectTypeIsTooVague(): void {
    section("objectTypeIsTooVague");
    const vague: object = { name: "Galaxy" };
    const clear: ProductDetails = { name: "Galaxy", price: 2000, model: "Galaxy Edge", available: true };
    console.log(clear.name); // => Galaxy
    console.log(Object.keys(vague)); // => [ 'name' ]
    // ERROR-DEMO: console.log(vague.name); // @ERR  the type object has no fields
  }

  /** Printing an object: "text" + object gives [object Object]. Use a comma, a template, or JSON. */
  printingAnObject(): void {
    section("printingAnObject");
    const apple: ProductDetails = { name: "Iphone", price: 11000, model: "Iphone16", available: true };

    console.log("Apple: " + apple); // => Apple: [object Object]
    console.log("Apple:", apple); // => Apple: { name: 'Iphone', price: 11000, model: 'Iphone16', available: true }
    console.log(`Apple: ${apple.name}, ${apple.model}, ${apple.price}`); // => Apple: Iphone, Iphone16, 11000
    console.log(JSON.stringify(apple)); // => {"name":"Iphone","price":11000,"model":"Iphone16","available":true}
  }

  /**
   * STEP 2: a type with methods. Every object must supply the method bodies.
   * "this" means the object the method was called on.
   * Drawback: the same method code is copied into every object.
   */
  typeWithMethods(): void {
    section("typeWithMethods");
    const samsung: ProductWithMethods = {
      name: "Galaxy",
      price: 2000,
      model: "Galaxy Edge",
      available: true,
      show() {
        console.log(`${this.name} (${this.model}) costs ${this.price}`);
      },
      priceWithTax(taxPercent: number): number {
        return this.price + (this.price * taxPercent) / 100;
      },
    };

    samsung.show(); // => Galaxy (Galaxy Edge) costs 2000
    console.log(samsung.priceWithTax(10)); // => 2200
    // ERROR-DEMO: samsung.priceWithTax("10"); // @ERR  the tax must be a number
    // ERROR-DEMO: samsung.show(5); // @ERR  show takes no input
  }

  /** STEP 3: a class with attributes only. new builds the object. */
  classWithAttributes(): void {
    section("classWithAttributes");
    const samsung = new ProductInfo("Galaxy", 2000, "Galaxy Edge", true);
    const apple = new ProductInfo("Iphone", 11000, "Iphone16", true);

    console.log(samsung.name, samsung.price); // => Galaxy 2000
    console.log(apple.model, apple.available); // => Iphone16 true
    console.log(apple instanceof ProductInfo); // => true   (a real ProductInfo object)
    // ERROR-DEMO: new ProductInfo("Galaxy", 2000); // @ERR  the constructor needs 4 values
  }

  /**
   * STEP 4: a class with attributes AND methods.
   * The methods live in the class once. Every object made with new can use them.
   *
   *   class Product
   *   +--------------------------+
   *   | name, price, model, ...  |   <- attributes: each object has its OWN values
   *   | show()                   |   <- methods: written once, shared by all objects
   *   | priceWithTax()           |
   *   +--------------------------+
   *        |                |
   *   samsung --> [Galaxy,2000]   apple --> [Iphone,11000]
   */
  classWithMethods(): void {
    section("classWithMethods");
    const samsung = new Product("Galaxy", 2000, "Galaxy Edge", true);
    const apple = new Product("Iphone", 11000, "Iphone16", true);

    samsung.show(); // => Galaxy (Galaxy Edge) costs 2000
    apple.show(); // => Iphone (Iphone16) costs 11000
    console.log(samsung.priceWithTax(10)); // => 2200
    console.log(apple.priceWithTax(10)); // => 12100
  }

  /** A method can change the attributes of its own object only. */
  methodChangesAttribute(): void {
    section("methodChangesAttribute");
    const samsung = new Product("Galaxy", 2000, "Galaxy Edge", true);
    const apple = new Product("Iphone", 11000, "Iphone16", true);

    samsung.markSold();
    console.log(samsung.available, apple.available); // => false true
  }

  /** Many products: with a class you write the methods once and only change the values. */
  manyProducts(): void {
    section("manyProducts");
    const products: Product[] = [
      new Product("Galaxy", 2000, "Galaxy Edge", true),
      new Product("Iphone", 11000, "Iphone16", false),
      new Product("Pixel", 8000, "Pixel 9", true),
    ];

    products.forEach((product) => product.show());
    // => Galaxy (Galaxy Edge) costs 2000 ~~ Iphone (Iphone16) costs 11000 ~~ Pixel (Pixel 9) costs 8000

    const inStock = products.filter((product) => product.available);
    console.log(inStock.map((product) => product.name)); // => [ 'Galaxy', 'Pixel' ]
  }

  /**
   * Which one to use?
   *
   *   type, fields only        plain data (a record, an API answer)
   *   type with methods        one or two objects that need a method
   *   class                    many objects with the same methods
   */
  whichToUse(): void {
    section("whichToUse");
    console.log("Plain data              : type with attributes");
    console.log("One or two with methods : type with methods");
    console.log("Many objects, methods   : class");
    // => Many objects, methods   : class
  }

  runAll(): void {
    this.typeWithAttributes();
    this.wrongObjectsAreCaught();
    this.objectTypeIsTooVague();
    this.printingAnObject();
    this.typeWithMethods();
    this.classWithAttributes();
    this.classWithMethods();
    this.methodChangesAttribute();
    this.manyProducts();
    this.whichToUse();
  }
}

// ---------------------------------------------------------------
// HOW TO RUN
//   All scenarios      : new TypedObjectsAndClasses().runAll();
//   One scenario only  : new TypedObjectsAndClasses().classWithMethods();
// ---------------------------------------------------------------
new TypedObjectsAndClasses().runAll();