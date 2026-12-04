public class Box<T> {
    private T value;

    public void set(T value) {
        this.value = value;
    }

    public T get() {
        return value;
    }

    public boolean isEmpty() {
        return value == null;
    }
}

Box<String> stringBox = new Box<>();
stringBox.set("Hello");
String val = stringBox.get();
