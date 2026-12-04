Queue<String> queue = new LinkedList<>();                 // FIFO
queue.offer("item");                                      // add (returns false if full)
queue.poll();                                             // remove + null if empty
queue.peek();                                             // inspect + null if empty

Deque<String> stack = new ArrayDeque<>();                 // LIFO
stack.push("item");
stack.pop();                                              // remove + throw if empty
stack.peek();

// Deque as double-ended queue
Deque<String> deque = new ArrayDeque<>();
deque.addFirst("front");
deque.addLast("back");
deque.removeFirst();
deque.removeLast();

// Priority queue
Queue<Task> pq = new PriorityQueue<>(Comparator.comparingInt(Task::priority));
