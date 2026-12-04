public abstract class Database {
    protected String connectionString;

    public Database(String connectionString) {
        this.connectionString = connectionString;
    }

    // Abstract methods
    public abstract void connect();
    public abstract void disconnect();

    // Concrete method
    public void executeQuery(String sql) {
        connect();
        System.out.println("Executing: " + sql);
        disconnect();
    }

    // Template method pattern
    public final <T> T transaction(Supplier<T> operation) {
        connect();
        try {
            beginTransaction();
            T result = operation.get();
            commit();
            return result;
        } catch (Exception e) {
            rollback();
            throw e;
        } finally {
            disconnect();
        }
    }

    protected abstract void beginTransaction();
    protected abstract void commit();
    protected abstract void rollback();
}
