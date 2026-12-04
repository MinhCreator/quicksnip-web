public void process() throws IOException, SQLException {
    try {
        readFromDB();
    } catch (Exception e) {
        log.error("Error", e);
        throw e;  // compiler knows exact types
    }
}
