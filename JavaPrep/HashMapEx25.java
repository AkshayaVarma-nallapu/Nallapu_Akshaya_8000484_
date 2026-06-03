import java.util.HashMap;
public class HashMapEx25{
    public static void main(String[] args)
    {
        HashMap<String,Integer> map=new HashMap<>();
        map.put("akshaya",10);
        map.put("mani",20);
    
    for(int i=0;i<map.size();i++)
    {
        System.out.println(map.get(i));
    }
    }
    
}
