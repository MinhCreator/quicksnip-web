// Synchronized method
public synchronized void increment() {
    count++;
}

// Synchronized block
public void addItem(Item item) {
    synchronized (this) {
        items.add(item);
        notifyAll();
    }
}

// Explicit Lock
import java.util.concurrent.locks.*;

private final Lock lock = new ReentrantLock();
private final Condition notEmpty = lock.newCondition();

public void put(T item) {
    lock.lock();
    try {
        queue.add(item);
        notEmpty.signal();
    } finally {
        lock.unlock();
    }
}

public T take() throws InterruptedException {
    lock.lockInterruptibly();
    try {
        while (queue.isEmpty()) {
            notEmpty.await();
        }
        return queue.poll();
    } finally {
        lock.unlock();
    }
}

// ReadWriteLock
private final ReadWriteLock rwLock = new ReentrantReadWriteLock();

public T read() {
    rwLock.readLock().lock();
    try { return data; }
    finally { rwLock.readLock().unlock(); }
}

public void write(T value) {
    rwLock.writeLock().lock();
    try { this.data = value; }
    finally { rwLock.writeLock().unlock(); }
}
