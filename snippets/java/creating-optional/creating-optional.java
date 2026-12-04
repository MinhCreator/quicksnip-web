Optional<String> empty = Optional.empty();
Optional<String> ofNonNull = Optional.of("hello");       // throws NPE if null
Optional<String> nullable = Optional.ofNullable(value);  // safe for null
