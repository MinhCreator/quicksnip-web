public interface Drawable {
    // Abstract method (implicitly public abstract)
    void draw();

    // Default method (Java 8+)
    default void print() {
        System.out.println("Drawing: " + getClass().getSimpleName());
    }

    // Static method (Java 8+)
    static Drawable createCircle(double radius) {
        return new Circle(radius);
    }

    // Private method (Java 9+)
    private void log(String msg) {
        System.out.println("[Drawable] " + msg);
    }
}
