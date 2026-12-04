// Upper bound
public static <T extends Comparable<T>> T max(T a, T b) {
    return a.compareTo(b) > 0 ? a : b;
}

// Multiple bounds
public static <T extends Comparable<T> & Serializable> void process(T item) {
    // item must implement both interfaces
}
