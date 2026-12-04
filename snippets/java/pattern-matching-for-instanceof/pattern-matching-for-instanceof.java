public void process(Shape shape) {
    if (shape instanceof Circle c) {
        System.out.println("Circle area: " + c.area());
    } else if (shape instanceof Rectangle r) {
        System.out.println("Rectangle area: " + r.area());
    }

    // With AND condition
    if (shape instanceof Circle c && c.radius() > 5) {
        System.out.println("Large circle");
    }
}
