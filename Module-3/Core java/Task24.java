import java.util.ArrayList;
import java.util.Scanner;
public class Task24 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        ArrayList<String> students =new ArrayList<>();
        System.out.print("How many students? ");
        int count = sc.nextInt();
        sc.nextLine();
        for (int i = 1; i <= count; i++) {
            System.out.print("Enter name " + i + ": ");
            students.add(sc.nextLine());
        }
        System.out.println("\nStudent List:");
        for (String student : students) {
            System.out.println(student);
        }
    }
}