public enum EnumSingleton {
    INSTANCE;

    private final Database database = new Database();

    public Database getDatabase() {
        return database;
    }

    public void doSomething() {
        System.out.println("Singleton action");
    }
}

// Usage
EnumSingleton.INSTANCE.doSomething();
Database db = EnumSingleton.INSTANCE.getDatabase();
