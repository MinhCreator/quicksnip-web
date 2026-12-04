// Write bytes
Files.write(Paths.get("output.txt"), content.getBytes());

// Write lines (Java 8+)
Files.write(Paths.get("output.txt"), lines);

// Write string (Java 11+)
Files.writeString(Paths.get("output.txt"), content);

// Append
Files.write(Paths.get("output.txt"), lines, StandardOpenOption.APPEND);

// BufferedWriter
try (BufferedWriter writer = Files.newBufferedWriter(Paths.get("output.txt"))) {
    writer.write("Hello");
    writer.newLine();
    writer.write("World");
}
