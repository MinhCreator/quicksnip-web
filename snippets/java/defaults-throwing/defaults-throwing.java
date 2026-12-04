String result = optional.orElse("default");
String computed = optional.orElseGet(() -> computeExpensiveDefault());
String fromThrow = optional.orElseThrow(() -> new NoSuchElementException());

// Java 10+
String orElseThrow = optional.orElseThrow(); // throws NoSuchElementException
