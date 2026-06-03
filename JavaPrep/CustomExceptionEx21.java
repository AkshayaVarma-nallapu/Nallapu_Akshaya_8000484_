import java.util.Scanner;
class InvalidAgeException extends Exception
{
    InvalidAgeException(String message)
    {
        super(message);
    }
}
public class CustomExceptionEx21 {
    public static void main(String[] args)
    {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the age");
        int age=sc.nextInt();
        try
        {
                if(age<18)
                {
                    throw new InvalidAgeException("Age must be 18+");
                }
                System.out.println("age is valid");
        }
        catch(InvalidAgeException e)
        {
            System.out.println(e.getMessage());
        }
    }
    
}
