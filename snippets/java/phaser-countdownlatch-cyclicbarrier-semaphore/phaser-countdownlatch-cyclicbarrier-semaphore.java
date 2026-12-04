// CountDownLatch (one-time)
CountDownLatch latch = new CountDownLatch(3);
// In threads: latch.countDown();
// In waiter:  latch.await();

// CyclicBarrier (reusable)
CyclicBarrier barrier = new CyclicBarrier(3, () ->
    System.out.println("All threads reached barrier"));
// In threads: barrier.await();

// Semaphore
Semaphore semaphore = new Semaphore(3); // 3 permits
semaphore.acquire();     // block until permit
semaphore.release();     // return permit

// Phaser (flexible barrier)
Phaser phaser = new Phaser(1); // register self
phaser.register();       // add party
phaser.arriveAndAwaitAdvance();  // synchronize
phaser.arriveAndDeregister();    // leave
