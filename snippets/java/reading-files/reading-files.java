import java.nio.file.*;
import java.io.*;

// Read all lines (Java 8+)
List<String> lines = Files.readAllLines(Paths.get("file.txt"));

// Read entire file as string (Java 11+)
String content = Files.readString(Paths.get("file.txt"));

// Stream lines
try (Stream<String> stream = Files.lines(Paths.get("file.txt"))) {
    stream.filter(l -> !l.isEmpty()).forEach(System.out::println);
}

// BufferedReader
try (BufferedReader reader = Files.newBufferedReader(Paths.get("file.txt"))) {
    String line;
    while ((line = reader.readLine()) != null) {
        process(line);
    }
}

// Scanner
try (Scanner scanner = new Scanner(Paths.get("file.txt"))) {
    while (scanner.hasNextLine()) {
        String line = scanner.nextLine();
    }
}
