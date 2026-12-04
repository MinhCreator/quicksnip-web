import java.util.concurrent.CopyOnWriteArrayList;

// Event generic
public interface Observer<T> {
    void onChange(T data);
}

public class Observable<T> {
    private final List<Observer<T>> observers = new CopyOnWriteArrayList<>();
    private T value;

    public Observable(T initialValue) {
        this.value = initialValue;
    }

    public void subscribe(Observer<T> observer) {
        observers.add(observer);
    }

    public void unsubscribe(Observer<T> observer) {
        observers.remove(observer);
    }

    public void set(T newValue) {
        T oldValue = this.value;
        this.value = newValue;
        if (oldValue != newValue) {
            observers.forEach(o -> o.onChange(newValue));
        }
    }

    public T get() {
        return value;
    }
}

// Usage
Observable<String> nameObservable = new Observable<>("Initial");

nameObservable.subscribe(newValue ->
    System.out.println("Name changed to: " + newValue));

nameObservable.set("Alice");   // prints: Name changed to: Alice
nameObservable.set("Bob");     // prints: Name changed to: Bob
