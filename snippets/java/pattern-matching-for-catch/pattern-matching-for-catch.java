try {
    process();
} catch (Exception e) {
    switch (e) {
        case IOException ioe -> log.error("IO", ioe);
        case IllegalArgumentException iae -> log.warn("Bad arg", iae);
        default -> log.error("Unknown", e);
    }
}
