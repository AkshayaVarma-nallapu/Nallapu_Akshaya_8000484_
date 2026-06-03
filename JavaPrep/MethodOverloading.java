public class MethodOverloading {
    public static int add(int a,int b)
    {
        return a+b;
    }
    public static double add(double a,double b)
    {
        return a+b;
    }
    public static int add(int a,int b,int c)
    {
        return a+b+c;
    }
    public static void main(String[] args)
    {
        System.out.println(add(2,3));
        System.out.println(add(9.0000,4.5677));
        System.out.println(add(3,4,5));
    }

    
}
