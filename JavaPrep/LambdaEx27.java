
    interface Greeting
{
    void sayHello();
}

public class LambdaEx27
{
    public static void main(String[] args)
    {
        Greeting g = () -> System.out.println("Hello from Lambda");

        g.sayHello();
    }
}
    

