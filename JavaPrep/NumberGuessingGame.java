import java.util.Scanner;
import java.util.Random;
public class NumberGuessingGame {
    public static void main(String[] args)
    {
        Scanner sc=new Scanner(System.in);
        Random rand=new Random();
        int number=rand.nextInt(100)+1;
        int guess=sc.nextInt();
        if(guess<number)
        {
            System.out.println("guessed number is low");
        }
        else if (guess>number)
        {
            System.out.println("guessed number is greater");
        }
        else if(guess==number){
            System.out.println("you guessed correct number");
        }
        else{
            System.out.println("invalid guess");
        }


    }
    
}
