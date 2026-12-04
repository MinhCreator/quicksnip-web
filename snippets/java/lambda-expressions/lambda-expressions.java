// No parameters
Runnable runner = () -> System.out.println("Running");

// Single parameter
Consumer<String> printer = s -> System.out.println(s);
Consumer<String> printerMR = System.out::println;  // method reference

// Multiple parameters
Comparator<String> byLength = (a, b) -> Integer.compare(a.length(), b.length());

// Block body
Function<String, String> process = s -> {
    String trimmed = s.trim();
    return trimmed.toUpperCase();
};

// Effectively final
String prefix = "User: ";
Function<String, String> addPrefix = name -> prefix + name; // prefix is effectively final
