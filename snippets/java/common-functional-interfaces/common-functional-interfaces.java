// java.util.function package

// Predicate<T> — boolean test
Predicate<String> isEmpty = String::isEmpty;
Predicate<Integer> isPositive = n -> n > 0;

// Function<T, R> — transform
Function<String, Integer> toLength = String::length;
Function<Integer, String> toString = Object::toString;

// Consumer<T> — consume (void)
Consumer<String> log = System.out::println;
Consumer<List<String>> addHello = list -> list.add("Hello");

// Supplier<T> — produce
Supplier<Double> random = Math::random;
Supplier<LocalDate> today = LocalDate::now;

// UnaryOperator<T> — T -> T
UnaryOperator<String> upperCase = String::toUpperCase;

// BinaryOperator<T> — (T, T) -> T
BinaryOperator<Integer> sum = Integer::sum;

// BiFunction<T, U, R>
BiFunction<String, String, String> concat = (a, b) -> a + b;

// BiConsumer<T, U>
BiConsumer<String, Integer> printEntry = (k, v) -> System.out.println(k + "=" + v);
