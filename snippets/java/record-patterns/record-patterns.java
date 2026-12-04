public record Point(int x, int y) {}
public record Line(Point start, Point end) {}

// Destructure records in switch
public void process(Object obj) {
    switch (obj) {
        case Point(int x, int y) ->
            System.out.println("Point: " + x + "," + y);
        case Line(Point(int x1, int y1), Point(int x2, int y2)) ->
            System.out.println("Line from (" + x1 + "," + y1 + ") to (" + x2 + "," + y2 + ")");
        case null -> System.out.println("null");
        default -> System.out.println("Other");
    }
}

// Record patterns in instanceof
if (obj instanceof Point(int x, int y)) {
    System.out.println("Point: " + x + ", " + y);
}

// Nested record pattern
if (obj instanceof Line(Point start, Point end)) {
    System.out.println("Line from " + start + " to " + end);
}
