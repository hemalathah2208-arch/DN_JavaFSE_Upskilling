// Approach 1: Extending Thread class
class MyThread extends Thread {

    private String message;

    MyThread(String message) {
        this.message = message;
    }

    public void run() {

        for (int i = 1; i <= 5; i++) {
            System.out.println(message + " - Count: " + i);
        }
    }
}

// Approach 2: Implementing Runnable interface
class MyRunnable implements Runnable {

    private String message;

    MyRunnable(String message) {
        this.message = message;
    }

    public void run() {

        for (int i = 1; i <= 5; i++) {
            System.out.println(message + " - Count: " + i);
        }
    }
}

public class ThreadCreation {

    public static void main(String[] args) {

        System.out.println("--- Approach 1: extends Thread ---");

        MyThread t1 = new MyThread("Thread-1");
        MyThread t2 = new MyThread("Thread-2");

        t1.start();
        t2.start();

        try {
            t1.join();
            t2.join();
        } catch (InterruptedException e) {
            e.printStackTrace();
        }

        System.out.println("\n--- Approach 2: implements Runnable ---");

        Thread t3 = new Thread(new MyRunnable("Runnable-1"));
        Thread t4 = new Thread(new MyRunnable("Runnable-2"));

        t3.start();
        t4.start();
    }
}