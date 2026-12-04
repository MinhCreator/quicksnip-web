public record Point(int x, int y) {}

// Usage
Point p = new Point(3, 4);
int x = p.x();                   // accessor (not getX())
int y = p.y();
String s = p.toString();         // "Point[x=3, y=4]"
boolean eq = p.equals(new Point(3, 4));  // true
int hash = p.hashCode();
