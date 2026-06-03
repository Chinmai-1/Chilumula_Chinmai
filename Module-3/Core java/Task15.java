import java.util.Scanner;
public class Task15 {
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        System.out.print("Enter a string: ");
        String text = sc.nextLine();
        StringBuilder reversed = new StringBuilder(text);
        reversed.reverse();
        System.out.println("Reversed String: "+reversed);
    }
}