public class Dog extends Animal {
    private String breed;

    public Dog(String name, int age, String breed) {
        super(name, age);   // parent constructor
        this.breed = breed;
    }

    @Override
    public void speak() {
        System.out.println(name + " barks");
    }

    // Additional method
    public void fetch() {
        System.out.println(name + " fetches the ball");
    }
}

// Usage
Animal animal = new Dog("Rex", 3, "Labrador");
animal.speak();          // "Rex barks" (polymorphism)
// animal.fetch();       // Compile error (Animal type doesn't have fetch)
