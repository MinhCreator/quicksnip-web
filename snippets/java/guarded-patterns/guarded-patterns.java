public String describe(Object obj) {
    return switch (obj) {
        case String s && s.length() > 5 -> "Long string: " + s;
        case String s && s.length() <= 5 -> "Short string: " + s;
        case Integer i && i > 0 -> "Positive: " + i;
        case Integer i -> "Non-positive: " + i;
        case null -> "null value";
        default -> "Unknown type: " + obj.getClass().getSimpleName();
    };
}
