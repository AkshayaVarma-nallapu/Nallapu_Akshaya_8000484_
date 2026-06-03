import java.util.Scanner;
public class PalindromeChecker {
    public static void main(String[] args)
    {
        Scanner sc=new Scanner(System.in);
        String s1=sc.nextLine();
        s1=s1.toLowerCase();
        int n=s1.length();
        int left=0;
        boolean palindrome=true;
        int right=s1.length()-1;
        while(left<right)
        {
            if(s1.charAt(left)!=s1.charAt(right))
            {
                palindrome=false;
                break;

            }
            else{
                left++;
                right--;
            }
        }
            if(palindrome)
            {
                System.out.println("the given string is a palindrome");
            }
            else{
                System.out.println("the given dtring is not a palindrome");
            }
    
    }
}
