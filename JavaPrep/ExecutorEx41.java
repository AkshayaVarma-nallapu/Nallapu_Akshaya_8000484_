import java.util.concurrent.*;

public class ExecutorEx41 {

    public static void main(String[] args)
            throws Exception {

        ExecutorService ex =
            Executors.newFixedThreadPool(2);

        Future<Integer> result =
            ex.submit(() -> 100);

        System.out.println(result.get());

        ex.shutdown();
    }
}