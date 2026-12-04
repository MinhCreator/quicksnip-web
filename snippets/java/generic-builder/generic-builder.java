public class GenericBuilder<T> {
    private final Supplier<T> constructor;
    private final List<Consumer<T>> setters = new ArrayList<>();

    public GenericBuilder(Supplier<T> constructor) {
        this.constructor = constructor;
    }

    public GenericBuilder<T> with(Consumer<T> setter) {
        setters.add(setter);
        return this;
    }

    public T build() {
        T instance = constructor.get();
        setters.forEach(setter -> setter.accept(instance));
        return instance;
    }
}

// Usage
Person p = new GenericBuilder<>(Person::new)
    .with(person -> person.setName("Alice"))
    .with(person -> person.setAge(30))
    .build();
