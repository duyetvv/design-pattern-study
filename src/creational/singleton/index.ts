/**
 * Singleton Pattern – Payment Processor example
 *
 * Situation:
 * - You want exactly ONE place in the app that knows:
 *   - Which payment gateway to use (paypal/stripe/...)
 *   - Shared configuration like API keys, retry count, currency
 * - All parts of the app should reuse the same configured instance.
 */

type PaymentGateway = 'paypal' | 'stripe';

type PaymentConfig = {
  gateway: PaymentGateway;
  currency: string;
  maxRetries: number;
};

/**
 * This is the Singleton.
 * - private constructor: cannot `new` from outside
 * - static `getInstance()`: always returns the same object
 */
class PaymentProcessor {
  private static instance: PaymentProcessor | null = null;

  private config: PaymentConfig;

  // 1. private constructor => no one can `new PaymentProcessor()` from outside
  private constructor(initialConfig: PaymentConfig) {
    this.config = initialConfig;
  }

  // 2. global access point
  static getInstance(): PaymentProcessor {
    if (!PaymentProcessor.instance) {
      // default configuration on first use
      PaymentProcessor.instance = new PaymentProcessor({
        gateway: 'paypal',
        currency: 'USD',
        maxRetries: 3,
      });
    }

    return PaymentProcessor.instance;
  }

  // Example API: update global payment configuration
  updateConfig(partial: Partial<PaymentConfig>) {
    this.config = { ...this.config, ...partial };
  }

  // Example API: process a payment using the shared config
  process(amount: number): void {
    const { gateway, currency, maxRetries } = this.config;
    console.log(
      `[PaymentProcessor] Processing ${amount} ${currency} via ${gateway.toUpperCase()} (maxRetries=${maxRetries})`,
    );
    // Here you would call the real SDK / gateway client
  }

  // For demo / debugging
  describe() {
    console.log('[PaymentProcessor] Current config:', this.config);
  }
}

// --- Usage examples (demo) ---

function singletonDemo() {
  // First place in the app that touches the singleton
  const processorA = PaymentProcessor.getInstance();
  processorA.describe();
  processorA.process(100);

  // Somewhere else in the app (another module, another file)
  const processorB = PaymentProcessor.getInstance();

  // Update config through B (same underlying instance)
  processorB.updateConfig({ gateway: 'stripe', currency: 'EUR' });

  // A and B see the same config because they are the same singleton instance
  processorA.describe();
  processorB.process(200);
}

// Uncomment to run the demo:
// singletonDemo();
