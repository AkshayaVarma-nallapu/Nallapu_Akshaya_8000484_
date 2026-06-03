import java.util.Scanner;
public class ArraySumAndAvg {
    public static void main(String[] args)

    {
        Scanner sc=new Scanner(System.in);
        System.out.println("Enter the size of the array");
        int n=sc.nextInt();
        int[] arr=new int[n];
        int sum=0;
        System.out.println("enter the elements of the array:");
        for(int i=0;i<n;i++)
        {
            arr[i]=sc.nextInt();
        }
        for(int i=0;i<arr.length;i++)
        {
            sum=sum+arr[i];
        }
        System.out.println("the sum of the array is :"+sum);
        float avg=sum/n;
        System.out.println("The avg of the array is:"+avg);
    }
    
}
