String s = "Hello World";

// Length
int len = s.length();               // 11

// Character access
char ch = s.charAt(0);              // 'H'

// Substring
String sub = s.substring(0, 5);     // "Hello"
String rest = s.substring(6);       // "World"

// Search
int idx1 = s.indexOf("World");      // 6
int idx2 = s.indexOf('o');          // 4
int idx3 = s.lastIndexOf('o');      // 7
boolean has = s.contains("World");  // true

// Comparison
boolean eq = s.equals("Hello World");       // true
boolean eqIgnore = s.equalsIgnoreCase("hello world");

// startsWith / endsWith
boolean starts = s.startsWith("Hello");      // true

// Replace
String replaced = s.replace('o', '0');       // "Hell0 W0rld"
String replacedAll = s.replaceAll("\\s+", "-");  // "Hello-World"

// Split
String[] parts = s.split(" ");              // ["Hello", "World"]

// Join
String joined = String.join(", ", "a", "b", "c"); // "a, b, c"
String joinedList = String.join(", ", list);

// Case conversion
String upper = s.toUpperCase();              // "HELLO WORLD"
String lower = s.toLowerCase();              // "hello world"

// Trim / strip (Java 11+)
String trimmed = "  text  ".strip();         // "text"
String stripLeading = "  text  ".stripLeading();
String stripTrailing = "  text  ".stripTrailing();

// isBlank (Java 11+)
boolean blank = "   ".isBlank();             // true

// Repeat (Java 11+)
String repeated = "ha".repeat(3);            // "hahaha"

// Transform (Java 12+)
String transformed = "42".transform(Integer::parseInt);
