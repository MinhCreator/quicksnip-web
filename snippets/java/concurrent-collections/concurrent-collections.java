// Thread-safe collections
Map<String, String> concurrentMap = new ConcurrentHashMap<>();
List<String> copyOnWriteList = new CopyOnWriteArrayList<>();
Set<String> concurrentSet = ConcurrentHashMap.newKeySet();
Queue<String> concurrentQueue = new ConcurrentLinkedQueue<>();
Deque<String> concurrentDeque = new ConcurrentLinkedDeque<>();

// Blocking queues (for producer-consumer)
BlockingQueue<String> queue = new ArrayBlockingQueue<>(100);
BlockingDeque<String> deque = new LinkedBlockingDeque<>();
TransferQueue<String> transfer = new LinkedTransferQueue<>();
SynchronousQueue<String> sync = new SynchronousQueue<>();

// Producer
queue.put(item);      // blocks if full
queue.offer(item, 1, TimeUnit.SECONDS);  // timeout

// Consumer
String item = queue.take();           // blocks if empty
String item = queue.poll(1, TimeUnit.SECONDS);  // timeout
