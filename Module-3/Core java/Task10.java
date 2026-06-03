import java.util.Random;
import java.util.Scanner;

public class Task10{
    public static void main(String[] args) {
        Scanner sc = new Scanner(System.in);
        Random random = new Random();
        int num = random.nextInt(100) + 1;
        int guess = 0;
        System.out.println("Guess a number between 1 and 100");
        while (guess != num) {
            System.out.print("Enter your guess: ");
            guess = sc.nextInt();
            if (guess > num) {
                System.out.println("Too High!");
            }
            else if (guess < num) {
                System.out.println("Too Low!");
            }
            else {
                System.out.println("Congratulations!");
                System.out.println("You guessed the correct number: " + num);
            }
        }
    }
}
