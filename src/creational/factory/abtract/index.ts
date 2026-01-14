/** 
 * What is Products(Object) in this pattern?  
 * Products(Object) declare interfaces for a set of distinct but related products which make up a product family.
 * Might be understand as the steps of the process of the payment gateway.
 */

//#region Products(Object)

/**
 * Step 1: Product Interfaces (Capabilities)
 */
// Payment behavior
export interface Payment {
  pay(amount: number): void;
}

// Receipt behavior
export interface Receipt {
  generate(amount: number): string;
}

// Fraud validation behavior
export interface FraudChecker {
  validate(amount: number): boolean;
}

//#endregion


/**
 * What is Concrete Products(Object) in this pattern?
 * Concrete Products(Object) are various implementations of abstract products, grouped by variants.
 * Might be understand as intance of the process of the payment gateway.
 * EX: we have 2 instances of the payment gateway: Paypal and Stripe.
 * So each instance has its own implementation of the products(objects).
 * EX: PaypalPayment, PaypalReceipt, PaypalFraudChecker
 * EX: StripePayment, StripeReceipt, StripeFraudChecker
 */

//#region Concrete Products(Object)
/**
 * Step 2: Concrete Products (Implementations)
 */

// PayPal Payment
export class PaypalPayment implements Payment {
  pay(amount: number): void {
    console.log(`PayPal: Paying $${amount}`);
  }
}

// PayPal Receipt
export class PaypalReceipt implements Receipt {
  generate(amount: number): string {
    return `PayPal receipt for $${amount}`;
  }
}

// PayPal Fraud Checker
export class PaypalFraudChecker implements FraudChecker {
  validate(amount: number): boolean {
    return amount < 5000; // example rule
  }
}

// Stripe Payment
export class StripePayment implements Payment {
  pay(amount: number): void {
    console.log(`Stripe: Paying $${amount}`);
  }
}

// Stripe Receipt
export class StripeReceipt implements Receipt {
  generate(amount: number): string {
    return `Stripe receipt for $${amount}`;
  }
}

// Stripe Fraud Checker
export class StripeFraudChecker implements FraudChecker {
  validate(amount: number): boolean {
    return amount < 3000; // stricter rule
  }
}

/**
 * What is Factory Interface (Abstract Factory) in this pattern?
 * Factory Interface (Abstract Factory) declares an interface for operations that create abstract product objects.
 * Might be understand as the interface that defined standard steps of the process of the payment gateway.
 */

//#endregion
/**
 * Step 3: Factory Interface (Abstract Factory)
 */

export interface PaymentGatewayFactory {
  createPayment(): Payment;
  createReceipt(): Receipt;
  createFraudChecker(): FraudChecker;
}

/**
 * Step 4: Stripe Product Family
 */


/**
 * What is Concrete Factories (Implementations) in this pattern?
 * Concrete Factories (Implementations) are various implementations of abstract factories, grouped by variants.
 * Might be understand as details of implementation of the intance of the process of the payment gateway.
 * EX: PaypalFactory, StripeFactory
 */

/**
 * Step 5: Concrete Factories (Implementations)
 *  Step 5: Concrete Factories (This Is the Pattern)
 */

// PayPal Factory
export class PaypalFactory implements PaymentGatewayFactory {
  createPayment(): Payment {
    return new PaypalPayment();
  }

  createReceipt(): Receipt {
    return new PaypalReceipt();
  }

  createFraudChecker(): FraudChecker {
    return new PaypalFraudChecker();
  }
}

// Stripe Factory
export class StripeFactory implements PaymentGatewayFactory {
  createPayment(): Payment {
    return new StripePayment();
  }

  createReceipt(): Receipt {
    return new StripeReceipt();
  }

  createFraudChecker(): FraudChecker {
    return new StripeFraudChecker();
  }
}

/**
 *  Step 6: Business Service (Creator / Workflow Owner)
 */

export class CheckoutService {
  constructor(private factory: PaymentGatewayFactory) { }

  checkout(amount: number): void {
    const fraudChecker = this.factory.createFraudChecker();

    if (!fraudChecker.validate(amount)) {
      throw new Error('Fraud detected');
    }

    const payment = this.factory.createPayment();
    payment.pay(amount);

    const receipt = this.factory.createReceipt();
    console.log(receipt.generate(amount));
  }
}