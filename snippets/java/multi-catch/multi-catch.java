try {
    parseAndWrite(input);
} catch (IOException | ParseException e) {
    log.error("Operation failed", e);
}
