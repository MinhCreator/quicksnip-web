try {
    process();
} catch (IOException | IllegalArgumentException e) {
    // e is implicitly final
    throw new RuntimeException(e);
}
