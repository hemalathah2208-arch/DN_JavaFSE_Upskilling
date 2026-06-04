import java.util.concurrent.Executors;

public class VirtualThreadsExample {

    public static void main(String[] args) throws Exception {

        System.out.println("--- Virtual Threads using Thread.ofVirtual() ---");

        Thread vt = Thread.ofVirtual().start(() ->
            System.out.println(
                "Virtual Thread running: "
                + Thread.currentThread().isVirtual()
            )
        );

        vt.join();

        System.out.println("\n--- 1000 Virtual Threads using Executor ---");

        try (var executor = Executors.newVirtualThreadPerTaskExecutor()) {

            for (int i = 1; i <= 1000; i++) {

                int num = i;

                executor.submit(() ->
                    System.out.println(
                        "Task " + num
                        + " | Virtual: "
                        + Thread.currentThread().isVirtual()
                    )
                );
            }
        }

        System.out.println("All virtual threads completed.");
    }
}