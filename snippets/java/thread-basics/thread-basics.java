// Extend Thread
class Worker extends Thread {
    @Override
    public void run() {
        System.out.println("Working in " + Thread.currentThread().getName());
    }
}
new Worker().start();

// Implement Runnable
Runnable task = () -> {
    System.out.println("Task in " + Thread.currentThread().getName());
};
new Thread(task).start();
new Thread(task, "worker-1").start();
