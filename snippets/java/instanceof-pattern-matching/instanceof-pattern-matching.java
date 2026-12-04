public void process(Animal animal) {
    // Traditional
    if (animal instanceof Dog) {
        Dog dog = (Dog) animal;
        dog.fetch();
    }

    // Pattern matching (Java 16+)
    if (animal instanceof Dog dog) {
        dog.fetch();
    }

    // With conditions
    if (animal instanceof Dog dog && dog.getName().length() > 3) {
        dog.fetch();
    }
}
