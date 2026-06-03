record Student(String name, int age) {}

public class RecordEx29
{
    public static void main(String[] args)
    {
        Student s = new Student("Akshaya", 21);

        System.out.println("Name: " + s.name());
        System.out.println("Age: " + s.age());
    }
}