interface Playable{
    void play();
}
class guitar implements Playable
{
    public void play()
    {
        System.out.println("guitar makes sound");
    }
}
class piano implements Playable
{
    public void play()
    {
        System.out.println("piano makes sound");
    }
    public static void main(String[] args)
    {
        guitar g=new guitar();
        piano p=new piano();
        g.play();
        p.play();
    }
}
