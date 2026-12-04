// Static method reference
Function<String, Integer> parseInt = Integer::parseInt;
Supplier<Double> random = Math::random;

// Instance method reference on a specific object
String prefix = "Hello ";
Function<String, String> addHello = prefix::concat;

// Instance method reference on arbitrary object
Function<String, String> toUpper = String::toUpperCase;
BiPredicate<String, String> equals = String::equals;

// Constructor reference
Supplier<List<String>> listCreator = ArrayList::new;
Function<String, StringBuilder> sbCreator = StringBuilder::new;
