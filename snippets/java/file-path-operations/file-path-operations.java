Path path = Paths.get("dir", "subdir", "file.txt");

// Check
boolean exists = Files.exists(path);
boolean isDirectory = Files.isDirectory(path);
boolean isRegularFile = Files.isRegularFile(path);

// Attributes
long size = Files.size(path);
FileTime lastModified = Files.getLastModifiedTime(path);
PosixFilePermissions perms = Files.getPosixFilePermissions(path); // Unix

// Create / Delete
Files.createDirectories(path.getParent());
Files.createFile(path);
Files.delete(path);
Files.deleteIfExists(path);

// Copy / Move
Files.copy(source, target, StandardCopyOption.REPLACE_EXISTING);
Files.move(source, target, StandardCopyOption.ATOMIC_MOVE);

// List directory
try (Stream<Path> entries = Files.list(Paths.get("."))) {
    entries.forEach(System.out::println);
}

// Walk directory tree
try (Stream<Path> walk = Files.walk(Paths.get("src"))) {
    walk.filter(Files::isRegularFile).forEach(System.out::println);
}
