public class ComparatorExample {
    public static void main(String[] args) {
        List<String> names = Arrays.asList("Charlie", "Alice", "Bob");

        // Strategy as lambda
        names.sort(String::compareTo);                        // natural order
        names.sort((a, b) -> b.compareTo(a));                 // reverse order
        names.sort(Comparator.comparingInt(String::length));  // by length

        // Strategy as method reference
        names.sort(String::compareToIgnoreCase);
    }
}
