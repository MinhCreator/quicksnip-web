// Interface — contract, multiple inheritance of type
public interface Flyable {
    void fly();
    default void takeOff() { System.out.println("Taking off"); }
}

// Abstract class — common state + partial implementation
public abstract class Vehicle {
    protected String licensePlate;

    public Vehicle(String licensePlate) {
        this.licensePlate = licensePlate;
    }

    public abstract void start();
    public void stop() { System.out.println("Stopped"); }
}

// Concrete class can extend ONE abstract + implement MANY interfaces
public class FlyingCar extends Vehicle implements Flyable {
    public FlyingCar(String licensePlate) {
        super(licensePlate);
    }

    @Override
    public void start() { System.out.println("Engine started"); }

    @Override
    public void fly() { System.out.println("Flying"); }
}
