@FunctionalInterface
public interface Transformer<T, R> {
    R transform(T input);
}

// Usage (lambda)
Transformer<String, Integer> length = s -> s.length();
Transformer<String, String> upper = String::toUpperCase;

// Method reference
Transformer<String, Integer> ref = String::length;
