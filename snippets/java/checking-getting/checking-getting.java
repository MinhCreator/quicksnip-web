if (optional.isPresent()) {
    String value = optional.get();
}

// Java 11+
if (optional.isEmpty()) {
    // handle absent
}

// Preferred: ifPresent
optional.ifPresent(value -> process(value));

// Java 9+
optional.ifPresentOrElse(
    value -> process(value),
    () -> System.out.println("Value absent")
);
