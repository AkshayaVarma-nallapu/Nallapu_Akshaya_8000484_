import java.lang.reflect.Method;

public class ReflectionEx39 {

    public void display() {
        System.out.println("Hello Reflection");
    }

    public static void main(String[] args)
            throws Exception {

        Class<?> c =
            Class.forName("ReflectionEx39");

        Method[] methods =
            c.getDeclaredMethods();

        for(Method m : methods)
            System.out.println(m.getName());
    }
}