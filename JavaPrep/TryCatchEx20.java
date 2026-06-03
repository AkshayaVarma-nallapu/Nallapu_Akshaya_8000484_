import java.util.Scanner;
public class TryCatchEx20 {
    public static void main(String[] args)
    {
        Scanner sc=new Scanner(System.in);
        int x=sc.nextInt();
        int y=sc.nextInt();
        try{
            int z=x/y;
        }
        catch(ArithmeticException e)
        {
            System.out.println(e);
        }
    }
    
}
