public class Task40 {

    public static void main(String[] args)
            throws Exception {

        for (int i = 1; i <= 100000; i++) {
            int task = i;
            Thread.startVirtualThread(() -> {
                System.out.println( "Virtual Thread " + task);
            });
        }
        Thread.sleep(3000);
    }
}