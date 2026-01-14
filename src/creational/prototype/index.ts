/**
 * Prototype pattern: 
 * Create new objects by copying an existing object instead of constructing from scratch..
 * Entities: Base Prototype and the Concrete Prototype
 */

type PaymentProps = {
  userId: string;
  method: 'paypal' | 'stripe' | 'cod';
  amount: number;
  currency: string;
  referenceCode: string;
  note?: string;
};

/**
 * Generic Prototype interface
 * T = concrete type that will be cloned
 */
interface Prototype<T> {
  clone(overrides?: Partial<PaymentProps>): T;
}

// Concrete prototype
class PaymentDraft implements Prototype<PaymentDraft> {
  constructor(private readonly props: PaymentProps) { }

  clone(overrides: Partial<PaymentProps> = {}): PaymentDraft {
    return new PaymentDraft({
      ...this.props,
      ...overrides,
    });
  }

  describe() {
    const { userId, method, amount, currency, referenceCode, note } = this.props;

    console.log(
      `PaymentDraft => user=${userId}, method=${method}, ` +
      `amount=${amount} ${currency}, ref=${referenceCode}, note=${note ?? '-'}`
    );
  }
}


/**
 * This design Pattern still keep in the demo only 
 */

function prototypeDemo() {
  // Base prototype
  const baseDraft = new PaymentDraft({
    userId: 'user-001',
    method: 'paypal',
    amount: 49.99,
    currency: 'USD',
    referenceCode: 'REF-BASE',
    note: 'Initial draft',
  });

  // Clone and tweak amount + reference
  const upgradedDraft = baseDraft.clone({
    amount: 79.99,
    referenceCode: 'REF-UPGRADED',
  });

  // Clone and switch payment method
  const stripeDraft = baseDraft.clone({
    method: 'stripe',
    referenceCode: 'REF-STRIPE',
  });

  baseDraft.describe();
  upgradedDraft.describe();
  stripeDraft.describe();
}