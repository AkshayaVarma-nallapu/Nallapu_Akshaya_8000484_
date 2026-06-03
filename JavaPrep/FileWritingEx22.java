import java.io.FileWriter;
import java.io.IOException;
public class FileWritingEx22 {
    public static void main(String[] args)
    {
        try{
        FileWriter fw=new FileWriter("sample.txt");
        fw.write("Hello this is akshaya");
        fw.close();
        }
        catch(IOException e)
        {
            System.out.println(e);
        }
    }
    
}
