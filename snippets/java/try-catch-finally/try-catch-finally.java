try {
    riskyOperation();
} catch (IOException e) {
    System.err.println("IO error: " + e.getMessage());
} catch (IllegalArgumentException e) {
    log.warn("Invalid argument", e);
} finally {
    cleanup();
}
