import java.util.concurrent.atomic.*;

AtomicInteger counter = new AtomicInteger(0);
counter.incrementAndGet();
counter.addAndGet(5);
counter.getAndSet(10);
counter.compareAndSet(10, 20);

AtomicLong longCounter = new AtomicLong();
AtomicBoolean flag = new AtomicBoolean(true);
AtomicReference<String> ref = new AtomicReference<>("initial");

// Update with function
counter.updateAndGet(x -> x + 1);
counter.accumulateAndGet(5, Integer::sum);
