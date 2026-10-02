// Payment is swappable: build against the fake provider first.
export interface PaymentProvider {
  charge(amountCents: number): Promise<{ success: boolean; reference: string }>;
}

class FakePaymentProvider implements PaymentProvider {
  async charge(_amountCents: number) {
    return { success: true, reference: "fake-" + Date.now() };
  }
}

// TODO: SquarePaymentProvider, or "pay at counter" provider
export const paymentProvider: PaymentProvider = new FakePaymentProvider();
