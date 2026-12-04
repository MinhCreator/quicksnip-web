public static <T> T getLast(List<T> list) {
    return list.get(list.size() - 1);
}

public static <T, R> List<R> map(List<T> list, Function<T, R> mapper) {
    return list.stream().map(mapper).collect(Collectors.toList());
}

// Usage
String last = getLast(List.of("a", "b", "c"));
