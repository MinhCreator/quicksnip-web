List<Shape> shapes = new ArrayList<>();
shapes.add(new Circle(5));
shapes.add(new Rectangle(3, 4));
shapes.add(new Triangle(6, 8));

// Process all shapes polymorphically
double totalArea = shapes.stream()
    .mapToDouble(Shape::area)
    .sum();
