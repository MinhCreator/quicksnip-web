// If-else
if (score >= 90) {
    grade = "A";
} else if (score >= 80) {
    grade = "B";
} else {
    grade = "F";
}

// Switch (Java 14+)
String result = switch (day) {
    case "MONDAY", "FRIDAY" -> "Work day";
    case "SATURDAY", "SUNDAY" -> "Weekend";
    default -> "Midweek";
};

// Switch with blocks
int numLetters = switch (day) {
    case "MONDAY", "FRIDAY", "SUNDAY" -> 6;
    case "TUESDAY" -> 7;
    default -> {
        System.out.println("Unknown: " + day);
        yield 0;
    }
};

// Ternary
String status = (age >= 18) ? "Adult" : "Minor";
