/**
 * Domain model that the builder will assemble. Immutable once created.
 */
class Payment {
  constructor(
    readonly userId: string,
    readonly paymentMethod: string,
    readonly reciptId: string,
    readonly amount: number,
    readonly referenceCode: string,
    readonly discount?: number,
    readonly notes?: string,
  ) { }
}

/**
 * Builder that guides construction of a valid Payment in explicit steps.
 * Lets callers fill fields gradually and validate before creation.
 */
class Paymentbuilder {
  protected userId: string;
  protected reciptId: string;
  protected amount: number;
  protected paymentMethod: string;
  protected referenceCode: string;
  protected discount?: number;
  protected notes?: string;

  // Step: set the user who owns the payment
  setUser(currUserId: string) {
    this.userId = currUserId;
  }

  // Step: attach the receipt identifier
  setReciptId(currReciptId: string) {
    this.reciptId = currReciptId;
  }

  // Step: declare the amount to charge
  setAmount(currAmount: number) {
    this.amount = currAmount;
  }

  // Step: choose the payment channel/method
  setPaymentMethod(currPaymentMethod: string) {
    this.paymentMethod = currPaymentMethod;
  }

  // Step: set common reference code (required for all payments)
  setReferenceCode(code: string) {
    this.referenceCode = code;
  }

  // Optional step: apply a discount
  setDiscount(currDiscount: number) {
    this.discount = currDiscount;
  }

  // Optional step: add free-form notes
  setNotes(currNotes: string) {
    this.notes = currNotes;
  }

  // Final step: validate required fields and produce the immutable Payment
  build() {
    // 🔐 Invariants enforced here
    if (!this.userId) throw new Error('User required');
    if (!this.paymentMethod) throw new Error('Payment method required');
    if (!this.reciptId) throw new Error('Receipt ID required');
    if (!this.referenceCode) throw new Error('Reference code required');
    if (this.amount === undefined || this.amount === null || this.amount <= 0) {
      throw new Error('Amount must be greater than 0');
    }

    return new Payment(
      this.userId,
      this.paymentMethod,
      this.reciptId,
      this.amount,
      this.referenceCode,
      this.discount,
      this.notes,
    )
  }
}

/**
 * Concrete builder variant for PayPal payments.
 * Encapsulates defaults and any channel-specific rules.
 * Adds PayPal-specific field: email (required)
 */
class PaypalPaymentBuilder extends Paymentbuilder {
  private email: string;

  constructor() {
    super();
    this.setPaymentMethod('paypal');
  }

  /**
   * Set PayPal account email (PayPal-specific, required)
   */
  setPaypalEmail(email: string): this {
    this.email = email;
    return this;
  }

  /**
   * Override build to check if email is required
   */
  build() {
    // Check if email is required (not nullable)
    if (!this.email) {
      throw new Error('PayPal email is required');
    }

    return super.build();
  }
}

/**
 * Concrete builder variant for Stripe payments.
 * Encapsulates defaults and any channel-specific rules.
 * Adds Stripe-specific field: customerId (optional)
 */
class StripePaymentBuilder extends Paymentbuilder {
  private customerId?: string;

  constructor() {
    super();
    this.setPaymentMethod('stripe');
  }

  /**
   * Set Stripe customer ID (Stripe-specific, optional)
   */
  setCustomerId(customerId: string): this {
    this.customerId = customerId;
    return this;
  }

  /**
   * Override build to check if customerId is nullable (optional)
   */
  build() {
    // customerId is optional (nullable), no check needed
    // Just call super.build()
    return super.build();
  }
}

/**
 * Director orchestrates the construction steps in a fixed sequence.
 * It shields callers from the order/validation details while keeping builders swappable.
 */
class PaymentDirector {
  constructor(private readonly builder: Paymentbuilder) { }

  buildBasicPayment(params: {
    userId: string;
    reciptId: string;
    amount: number;
    referenceCode: string;
    notes?: string;
    discount?: number;
  }): Payment {
    this.builder.setUser(params.userId);
    this.builder.setReciptId(params.reciptId);
    this.builder.setAmount(params.amount);
    this.builder.setReferenceCode(params.referenceCode);
    this.builder.setNotes(params.notes ?? '');
    if (params.discount !== undefined) {
      this.builder.setDiscount(params.discount);
    }

    return this.builder.build();
  }
}

/**
 * Usage Examples:
 * 
 * Example 1: Using Director with PayPal Builder
 */
function examplePaypalPayment() {
  const paypalBuilder = new PaypalPaymentBuilder();
  const director = new PaymentDirector(paypalBuilder);

  const payment = director.buildBasicPayment({
    userId: 'user-123',
    reciptId: 'receipt-456',
    amount: 99.99,
    referenceCode: 'REF-123',
    notes: 'Monthly subscription',
    discount: 10
  });

  console.log('PayPal Payment:', payment);
  // Output: Payment with paymentMethod: 'paypal'
}

/**
 * Example 2: Using Director with Stripe Builder
 */
function exampleStripePayment() {
  const stripeBuilder = new StripePaymentBuilder();
  const director = new PaymentDirector(stripeBuilder);

  const payment = director.buildBasicPayment({
    userId: 'user-789',
    reciptId: 'receipt-012',
    amount: 149.50,
    referenceCode: 'REF-456',
    notes: 'One-time purchase'
  });

  console.log('Stripe Payment:', payment);
  // Output: Payment with paymentMethod: 'stripe'
}

/**
 * Example 5: Using PayPal Builder with Extra Field
 * Demonstrates PayPal-specific field: email
 */
function examplePaypalWithExtraFields() {
  const paypalBuilder = new PaypalPaymentBuilder();
  
  paypalBuilder.setUser('user-paypal');
  paypalBuilder.setReciptId('receipt-paypal-001');
  paypalBuilder.setReferenceCode('REF-PAYPAL-001');
  paypalBuilder.setAmount(199.99);
  
  // PayPal-specific field
  paypalBuilder.setPaypalEmail('user@example.com');
  
  const payment = paypalBuilder.build();
  console.log('PayPal Payment with Extra Field:', payment);
}

/**
 * Example 6: Using Stripe Builder with Extra Field
 * Demonstrates Stripe-specific field: customerId
 */
function exampleStripeWithExtraFields() {
  const stripeBuilder = new StripePaymentBuilder();
  
  stripeBuilder.setUser('user-stripe');
  stripeBuilder.setReciptId('receipt-stripe-001');
  stripeBuilder.setReferenceCode('REF-STRIPE-001');
  stripeBuilder.setAmount(299.50);
  
  // Stripe-specific field
  stripeBuilder.setCustomerId('cus_abc123xyz');
  
  const payment = stripeBuilder.build();
  console.log('Stripe Payment with Extra Field:', payment);
}

/**
 * Example 7: Director with Concrete Builder Extra Field
 * Shows how to use director pattern while still accessing concrete builder methods
 */
function exampleDirectorWithExtraFields() {
  const paypalBuilder = new PaypalPaymentBuilder();
  
  // Set PayPal-specific field before using director
  paypalBuilder.setPaypalEmail('merchant@example.com');
  
  const director = new PaymentDirector(paypalBuilder);
  
  const payment = director.buildBasicPayment({
    userId: 'user-director',
    reciptId: 'receipt-director-001',
    amount: 150.00,
    referenceCode: 'REF-DIRECTOR-001',
    notes: 'Director with PayPal extra'
  });
  
  console.log('Director Payment with PayPal Extra:', payment);
}

// Uncomment to run examples:
// examplePaypalPayment();
// exampleStripePayment();
// examplePaymentWithDiscount();
// exampleManualBuilder();
// examplePaypalWithExtraFields();
// exampleStripeWithExtraFields();
// exampleDirectorWithExtraFields();