public enum TaxStrategy {
    VAT_20 {
        @Override public double calculate(double price) { return price * 0.20; }
    },
    VAT_10 {
        @Override public double calculate(double price) { return price * 0.10; }
    },
    NO_TAX {
        @Override public double calculate(double price) { return 0; }
    };

    public abstract double calculate(double price);
}

double tax = TaxStrategy.VAT_20.calculate(100.0);
