// Unbounded
public static void printList(List<?> list) {
    for (Object obj : list) System.out.println(obj);
}

// Upper bounded (producer extends)
public static double sumOfList(List<? extends Number> list) {
    return list.stream().mapToDouble(Number::doubleValue).sum();
}

// Lower bounded (consumer super)
public static void addNumbers(List<? super Integer> list) {
    for (int i = 1; i <= 10; i++) list.add(i);
}

// PECS (Producer extends, Consumer super)
public static <T> void copy(List<? extends T> src, List<? super T> dest) {
    dest.addAll(src);
}
