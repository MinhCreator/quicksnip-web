public record Pair<T, U>(T first, U second) {
    public static <T, U> Pair<T, U> of(T first, U second) {
        return new Pair<>(first, second);
    }

    public Pair<U, T> swap() {
        return new Pair<>(second, first);
    }
}

Pair<String, Integer> pair = Pair.of("age", 30);
String first = pair.first();       // "age"
