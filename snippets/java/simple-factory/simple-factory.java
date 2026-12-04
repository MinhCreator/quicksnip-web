public class PaymentFactory {
    public static Payment create(String type) {
        return switch (type.toLowerCase()) {
            case "creditcard" -> new CreditCardPayment();
            case "paypal" -> new PayPalPayment();
            case "banktransfer" -> new BankTransferPayment();
            default -> throw new IllegalArgumentException("Unknown payment: " + type);
        };
    }
}

Payment payment = PaymentFactory.create("paypal");
payment.pay(100.0);
