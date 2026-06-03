import java.util.List;
record Person(String name, int age) {
}

public class Task29 {
    public static void main(String[] args) {
        Person p1 = new Person("Rahul", 22);
        Person p2 =new Person("Anjali", 17);
        Person p3 = new Person("Kiran", 25);

        List<Person> people = List.of(p1, p2, p3);
        System.out.println("All People:");
        people.forEach(System.out::println);
        System.out.println("\nAdults:");
        people.stream().filter(person -> person.age() >= 18) .forEach(System.out::println);
    }
}