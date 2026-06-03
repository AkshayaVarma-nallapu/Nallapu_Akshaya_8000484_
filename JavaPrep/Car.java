public class Car {
    String make;
  String model;
   int year;
   
   public void displayDetails()
   {
   System.out.println(make);
   System.out.println(year);
   System.out.println(model);
   }

   
   public static void main(String[] args)
   {
    Car c=new Car();
    c.make="Akshaya";
    c.model="toyota";
    c.year=2026;
c.displayDetails();
   }


    
}
