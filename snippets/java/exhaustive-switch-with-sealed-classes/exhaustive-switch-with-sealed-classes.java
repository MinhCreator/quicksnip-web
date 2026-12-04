public String describeShape(Shape shape) {
    return switch (shape) {
        case Circle c -> "Circle with radius " + c.radius();  // record accessor
        case Rectangle r -> "Rectangle " + r.width() + "x" + r.height();
        case Triangle t -> "Triangle base=" + t.base() + " height=" + t.height();
        // No default needed! Compiler knows it's exhaustive
    };
}
