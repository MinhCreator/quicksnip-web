// Instead of: Engine -> Car (inheritance)
// Use: Car has-an Engine (composition)

public class Engine {
    private String type;
    private int horsepower;

    public Engine(String type, int horsepower) {
        this.type = type;
        this.horsepower = horsepower;
    }

    public void start() { System.out.println(type + " engine started"); }
    public int getHorsepower() { return horsepower; }
}

public class Car {
    private final Engine engine;      // composition
    private final List<Wheel> wheels; // composition
    private String color;

    public Car(Engine engine, List<Wheel> wheels, String color) {
        this.engine = engine;
        this.wheels = wheels;
        this.color = color;
    }

    public void start() {
        engine.start();               // delegation
        System.out.println("Car is ready");
    }

    public void drive() {
        if (wheels.stream().allMatch(Wheel::isInflated)) {
            System.out.println("Driving...");
        }
    }
}
