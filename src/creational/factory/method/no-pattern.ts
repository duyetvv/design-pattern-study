/**
 * We have 2 methods of payment.
 * One is via Paypal
 * One is via Stripe
 *
 * THIS STEP WE ARE DEFINED THE PAYMENT METHODS THAT WE HAVE.
 * WE NEED ONE MORE STEP: CREATE(INIT) PAYMENT METHOD WE USED
 */

class NoPatternPaypalPayment {
  pay(amount: number) {
    console.log(`Paid $${amount} via PayPal`);
  }
}

class NoPatternStripePayment {
  pay(amount: number) {
    console.log(`Paid $${amount} via Stripe`);
  }
}

/**
 * We have the checkout service will able to pay by many methods
 * We should detect which method has been used to pay
 * So Inside this service we will handle logic
 * that which method has been selected to do payment
 *
 * IN THAT STEP WE ALSO CREATED THE PAYMENT METHOD INSTANCE
 */
class CheckoutService {
  checkout(type: "paypal" | "stripe", amount: number) {
    let payment;

    if (type === "paypal") {
      payment = new NoPatternPaypalPayment();
    } else if (type === "stripe") {
      payment = new NoPatternStripePayment();
    } else {
      throw new Error("Unsupported payment method");
    }

    payment.pay(amount);
  }
}

/**
 * Once we call Checkout Service we have to let it know which method we chosen
 */
const checkoutService = new CheckoutService();
checkoutService.checkout("paypal", 100);

/**
 * But we also able to enhance the code here to nearly with pattern
 * using Dependency Injection
 */

interface DIPayment {
  pay(amount: number): void;
}

class DIPaypalPayment implements DIPayment {
  pay(amount: number) {
    console.log(`Paid $${amount} via PayPal`);
  }
}

class DIStripePayment implements DIPayment {
  pay(amount: number) {
    console.log(`Paid $${amount} via Stripe`);
  }
}

class DICheckoutService {
  private payment!: DIPayment;
  /**
   * We both able to use the constructor to init the instance
   */
  // constructor(private payment!: DIPayment){}

  /**
   * Or We also able to use the public method to set instance
   * @param payment
   */
  setPayment(payment: DIPayment) {
    this.payment = payment;
  }

  checkout(amount: number) {
    this.payment.pay(amount);
  }
}

const dicheckout = new DICheckoutService();
dicheckout.setPayment(new DIPaypalPayment());
dicheckout.checkout(100);

/**
 * It 90 percent that closely to Factory Method Pattern
 * But The Difference is Who own the creation of intance.
 * By DI(this file) We manage the instance creation at the base service level
 * So if the initialize required multible params(context) -- N
 * and we also have multible instance -- M
 * So the total cases that you need to manage become bigger N*M cases
 */
