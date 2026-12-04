public sealed abstract class Vehicle permits Car, Truck, Motorcycle {
    public abstract String getType();
}

sealed class Car extends Vehicle permits Sedan, SUV {
    @Override public String getType() { return "Car"; }
}

// Non-sealed (open for extension)
non-sealed class Truck extends Vehicle {
    @Override public String getType() { return "Truck"; }
}

final class Sedan extends Car {
    @Override public String getType() { return "Sedan"; }
}

final class SUV extends Car {
    @Override public String getType() { return "SUV"; }
}
