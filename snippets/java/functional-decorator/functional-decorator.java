public interface FunctionDecorator {
    static <T, R> Function<T, R> decorate(
            Function<T, R> fn,
            Consumer<T> before,
            Consumer<R> after) {
        return input -> {
            before.accept(input);
            R result = fn.apply(input);
            after.accept(result);
            return result;
        };
    }
}

// Usage
Function<String, String> toUpper = String::toUpperCase;
Function<String, String> logged = FunctionDecorator.decorate(
    toUpper,
    input -> System.out.println("Input: " + input),
    result -> System.out.println("Result: " + result)
);
logged.apply("hello");
