import java.io.BufferReader;
import java.io.FileReader;
import java.io.IOException;
public class FileReaderEx23 {
    public static void main(String[] args)
    {
        try{
        FileReader fr=new FileReader("sample.txt");
        BufferedReader br =new BufferedReader(fr);
            String line;
            while((line=br.readLine())!=null)
            {
                System.out.println(line);
            }
            br.close();
        }
        catch(IOException e)
        {
            System.out.println(e);
        }
    }
    
}

    

