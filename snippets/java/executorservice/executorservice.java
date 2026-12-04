import java.util.concurrent.*;

ExecutorService executor = Executors.newFixedThreadPool(4);
// Executors.newSingleThreadExecutor();
// Executors.newCachedThreadPool();
// Executors.newScheduledThreadPool(2);

// Submit Runnable
executor.submit(() -> System.out.println("Task"));

// Submit Callable (returns result)
Future<Integer> future = executor.submit(() -> {
    Thread.sleep(1000);
    return 42;
});

Integer result = future.get();               // blocking
Integer resultWithTimeout = future.get(2, TimeUnit.SECONDS);

// InvokeAll
List<Callable<String>> tasks = List.of(
    () -> "Task 1",
    () -> "Task 2"
);
List<Future<String>> results = executor.invokeAll(tasks);

// InvokeAny (returns first completed)
String first = executor.invokeAny(tasks);

// Scheduled executor
ScheduledExecutorService scheduler = Executors.newScheduledThreadPool(2);
scheduler.schedule(() -> System.out.println("Delayed"), 1, TimeUnit.SECONDS);
scheduler.scheduleAtFixedRate(() -> System.out.println("Periodic"), 0, 5, TimeUnit.SECONDS);

// Shutdown
executor.shutdown();                    // no new tasks, wait for running
executor.shutdownNow();                 // interrupt running tasks
executor.awaitTermination(5, TimeUnit.SECONDS);
