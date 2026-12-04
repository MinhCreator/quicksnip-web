public abstract class Payment {
    public abstract void pay(double amount);
}

public class CreditCardPayment extends Payment {
    @Override
    public void pay(double amount) {
        System.out.printf("Paid $%.2f with Credit Card%n", amount);
    }
}

public class PayPalPayment extends Payment {
    @Override
    public void pay(double amount) {
        System.out.printf("Paid $%.2f with PayPal%n", amount);
    }
}

// Polymorphic usage
List<Payment> payments = List.of(
    new CreditCardPayment(),
    new PayPalPayment()
);

for (Payment p : payments) {
    p.pay(100.0);  // each invokes its own implementation
}
