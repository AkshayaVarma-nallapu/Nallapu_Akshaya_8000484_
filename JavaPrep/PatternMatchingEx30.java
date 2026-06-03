public class PatternMatchingEx30
{
    public static void main(String[] args)
    {
        Object obj = "Hello Java";

        if(obj instanceof String s)
        {
            System.out.println("String value: " + s);
        }
        else
        {
            System.out.println("Not a String");
        }
    }
}