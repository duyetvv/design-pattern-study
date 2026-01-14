/**
 * Step 1: Define the base Product(Object) interface for a payment method.
 * We name it PaymentMethod to avoid clashing with other Payment types in the project.
 */
interface PaymentMethod {
  pay(amount: number): void;
}

/**
 * Step 2: Implement Concrete Products(Objects) – the concrete payment methods.
 */
class PaypalPayment implements PaymentMethod {
  pay(amount: number): void {
    console.log(`Paid $${amount} using PayPal`);
  }
}

class StripePayment implements PaymentMethod {
  pay(amount: number): void {
    console.log(`Paid $${amount} using Stripe`);
  }
}

/**
 * STEP 1 + 2: WE JUST CREATE THE PAYMENT METHODS THAT
 * WE ABOUT TO IMPLEMENT AS NON-PATTERN CASE.
 */

/**
 * Now, we build the Factoty Method
 * After we have the Products(Object)
 * Payment Methods that defined above
 * We need to convert to the Factory Method for Checkout service
 */

/**
 * Step 3: Create the Abtract Creator(Service) (Factory Method)
 * Inside The Abtract we should have the instance of Product(Object)
 * Which was defined from prev step.
 * To avoid Redundant declaration for instantiation of Project
 * We use the Base
 */
abstract class PaymentFactory {
  /**
   * Factory Method: subclasses will return a concrete PaymentMethod.
   */
  abstract createPayment(): PaymentMethod;

  processPayment(amount: number): void {
    const payment = this.createPayment();
    payment.pay(amount);
  }
}

// Step 4: Concrete Factories – each decides which concrete PaymentMethod to create.
class PaypalFactory extends PaymentFactory {
  createPayment(): PaymentMethod {
    return new PaypalPayment();
  }
}

class StripeFactory extends PaymentFactory {
  createPayment(): PaymentMethod {
    return new StripePayment();
  }
}

// Step 5: Client Code
function checkout(factory: PaymentFactory) {
  factory.processPayment(100);
}

// Runtime decision
const paypal = new PaypalFactory();
checkout(paypal);

const stripe = new StripeFactory();
checkout(stripe);

/**
 * Why we have this pattern?
 * If we have the context inside the creation caller
 * And it not only one, So you better manage it inside each concrete.
 * Why It better?
 * Sometimes/Someones forgets to mapping correct context
 * If you pass them everytime you want to create the new instance of Concrete
 * EX: if context values: "DFGHJ", "DFGHJK", "RTYUI", ... SO you might lost
 */
