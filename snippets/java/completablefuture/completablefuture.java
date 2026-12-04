import java.util.concurrent.CompletableFuture;

// Create
CompletableFuture<String> future = CompletableFuture.supplyAsync(() -> {
    sleep(1000);
    return "Hello";
}, executor);

// Chain
future
    .thenApply(String::toUpperCase)
    .thenAccept(System.out::println)
    .thenRun(() -> System.out.println("Done"))
    .exceptionally(ex -> {
        System.err.println("Error: " + ex.getMessage());
        return null;
    });

// Combine
CompletableFuture<String> f1 = CompletableFuture.supplyAsync(() -> "Hello");
CompletableFuture<String> f2 = CompletableFuture.supplyAsync(() -> "World");
CompletableFuture<String> combined = f1.thenCombine(f2, (a, b) -> a + " " + b);

// AllOf / AnyOf
CompletableFuture<Void> all = CompletableFuture.allOf(f1, f2, f3);
CompletableFuture<Object> any = CompletableFuture.anyOf(f1, f2, f3);

// ForkJoinPool common pool
CompletableFuture.supplyAsync(() -> compute());  // uses ForkJoinPool.commonPool()
