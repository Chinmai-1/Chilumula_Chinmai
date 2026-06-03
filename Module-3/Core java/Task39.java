import java.lang.reflect.Method;

class Sample {
    public void greet() {
        System.out.println("Hello Reflection");
    }
}

public class Task39 {
    public static void main(String[] args)
            throws Exception {
        Class<?> cls = Class.forName("day8.Sample");
        Object obj = cls.getDeclaredConstructor().newInstance();

        Method[] methods = cls.getDeclaredMethods();

        for (Method method : methods) {
            System.out.println("Method: " + method.getName());
        }

        Method greet =cls.getDeclaredMethod("greet");
        greet.invoke(obj);
    }
}