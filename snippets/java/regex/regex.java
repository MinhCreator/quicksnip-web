import java.util.regex.Pattern;
import java.util.regex.Matcher;

Pattern pattern = Pattern.compile("\\b(\\w+)\\b");
Matcher matcher = pattern.matcher("Hello World");

while (matcher.find()) {
    System.out.println(matcher.group());       // Hello, World
    System.out.println(matcher.group(1));      // Hello, World
}

// Matching
boolean matches = Pattern.matches("\\d+", "12345");  // true

// Split with regex
String[] parts = "a,b;c".split("[;,]");              // ["a", "b", "c"]

// Replace with regex
String cleaned = "a1b2c3".replaceAll("\\d", "");     // "abc"
