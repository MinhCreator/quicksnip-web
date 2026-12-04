public String classify(Shape shape) {
    return switch (shape) {
        case Circle c -> "Circle: r=" + c.radius();
        case Rectangle r -> "Rectangle: " + r.width() + "x" + r.height();
        case Triangle t -> {
            if (t.base() == t.height()) {
                yield "Right triangle";
            }
            yield "Triangle";
        }
        // null handling (Java 17+)
        case null -> "Unknown shape";
    };
}
