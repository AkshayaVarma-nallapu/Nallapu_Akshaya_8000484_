public class Animal {
    public void makeSound()
    {
       System.out.println("Animal makes sound") ;
    }

public static void main(String[] args)
{
    Dog d=new Dog();
    d.makeSound();
}
}
class Dog extends Animal
{
    public void makeSound()
    {
        System.out.println("Dog barks");
    }
}