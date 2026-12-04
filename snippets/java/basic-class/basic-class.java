public class Animal {
    protected String name;
    protected int age;

    // Constructor
    public Animal(String name, int age) {
        this.name = name;
        this.age = age;
    }

    // Methods
    public void speak() {
        System.out.println(name + " makes a sound");
    }

    public String getName() {
        return name;
    }

    // Static method
    public static Animal createUnknown() {
        return new Animal("Unknown", 0);
    }
}
