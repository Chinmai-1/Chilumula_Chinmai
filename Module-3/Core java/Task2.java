import java.util.*;
public class Task2 {
    public static void main(String[] args){
    Scanner sc = new Scanner(System.in);
    System.out.println("Enter first number: ");
    int a = sc.nextInt();
    System.out.println("Enter second number: ");
    int b = sc.nextInt();
    System.out.println("Choose Operation");
    System.out.println("Addition");
    System.out.println("Subtraction");
    System.out.println("Multiplication");
    System.out.println("Division");
    System.out.print("Enter operator: ");
    char operator = sc.next().charAt(0);
    int res;
    switch(operator){
        case '+':
            res=a+b;
            System.out.println(res);
            break;

        case '-':
            res=a-b;
            System.out.println(res);
            break;

        case '*':
            res=a*b;
            System.out.println(res);
            break;
        
        case '/':
            res=a/b;
            System.out.println(res);
            break;

        default:
            System.out.println("Invalid");
    }
}
}
