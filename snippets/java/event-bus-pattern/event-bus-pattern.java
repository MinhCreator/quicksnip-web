public class EventBus {
    private static final Map<Class<?>, List<Consumer<?>>> handlers = new ConcurrentHashMap<>();

    public static <T> void register(Class<T> eventType, Consumer<T> handler) {
        handlers.computeIfAbsent(eventType, k -> new CopyOnWriteArrayList<>())
                .add(handler);
    }

    @SuppressWarnings("unchecked")
    public static <T> void post(T event) {
        List<Consumer<?>> consumers = handlers.get(event.getClass());
        if (consumers != null) {
            consumers.forEach(c -> ((Consumer<T>) c).accept(event));
        }
    }
}

// Event classes
public record UserLoggedIn(String userId, String name) {}
public record UserLoggedOut(String userId) {}
public record ErrorEvent(String message, Throwable cause) {}

// Usage
EventBus.register(UserLoggedIn.class, event ->
    System.out.println("Welcome " + event.name()));

EventBus.register(ErrorEvent.class, event ->
    System.err.println("Error: " + event.message()));

EventBus.post(new UserLoggedIn("u1", "Alice"));
